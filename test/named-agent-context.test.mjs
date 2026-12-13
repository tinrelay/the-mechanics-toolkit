import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import fsSync from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {randomUUID} from 'node:crypto';
import {namedAgentContextParams} from '../patches/named-agent-context/runtime.mjs';

const home=await fs.mkdtemp(path.join(os.tmpdir(),'tmtk-named-context-test-'));
const directory=path.join(home,'overrides');
const named='22222222-2222-4222-8222-222222222222';
const anonymous='33333333-3333-4333-8333-333333333333';
const warnings=[];
const runtime={fs:fsSync,path,codexHome:home,randomUUID,warn:message=>warnings.push(message)};
try {
  await fs.mkdir(directory);
  const roster=path.join(home,'roster.json');
  await fs.writeFile(roster,JSON.stringify({version:1,agents:{ada:{name:'Ada',taskId:named}},tasks:{utility:{taskId:anonymous}}}));
  await fs.writeFile(path.join(directory,'named-agent-context.override.json'),JSON.stringify({version:1,rosters:[roster],contextWindows:{'test-astra':500000}}));
  const catalog={models:[
    {slug:'test-astra',context_window:272000,max_context_window:872000,effective_context_window_percent:95,model_messages:{instructions_template:'current vendor instructions'}},
    {slug:'test-other',context_window:272000,max_context_window:872000,model_messages:{instructions_template:'other vendor instructions'}}
  ]};
  const cache=path.join(home,'models_cache.json');
  await fs.writeFile(cache,JSON.stringify({...catalog,identity:{private:'not copied'}}));
  const request={threadId:named,model:'test-astra',config:{'features.example':true},effort:'high'};
  const configured=await namedAgentContextParams('thread/resume',request,'local',runtime);
  assert.notEqual(configured,request,'named cold resume receives a scoped catalog');
  assert.equal(configured.model,request.model);
  assert.equal(configured.effort,request.effort);
  assert.equal(configured.config['features.example'],true);
  const output=configured.config.model_catalog_json;
  const projected=JSON.parse(await fs.readFile(output,'utf8'));
  assert.deepEqual(projected,{models:[{...catalog.models[0],context_window:500000},catalog.models[1]]});
  assert.deepEqual(JSON.parse(await fs.readFile(cache,'utf8')).models,catalog.models,'upstream cache is never edited');
  const written=(await fs.stat(output)).mtimeNs??(await fs.stat(output)).mtimeMs;
  await namedAgentContextParams('thread/resume',request,'local',runtime);
  assert.equal((await fs.stat(output)).mtimeNs??(await fs.stat(output)).mtimeMs,written,'unchanged catalog is not rewritten');
  catalog.models[0].model_messages.instructions_template='new vendor instructions';
  await fs.writeFile(cache,JSON.stringify(catalog));
  await namedAgentContextParams('thread/resume',request,'local',runtime);
  assert.equal(JSON.parse(await fs.readFile(output,'utf8')).models[0].model_messages.instructions_template,'new vendor instructions');
  for(const [method,params,host]of[
    ['thread/start',request,'local'],['thread/fork',request,'local'],
    ['turn/start',request,'local'],['thread/resume',{...request,threadId:anonymous},'local'],
    ['thread/resume',request,'remote'],['thread/resume',{...request,config:{model_catalog_json:'/explicit/models.json'}},'local']
  ]) assert.equal(await namedAgentContextParams(method,params,host,runtime),params,'unselected requests retain their original config');
  const other=await namedAgentContextParams('thread/resume',{...request,model:'test-other'},'local',runtime);
  assert.deepEqual(JSON.parse(await fs.readFile(other.config.model_catalog_json,'utf8')).models[1],catalog.models[1],'switching models uses unchanged metadata');
  await fs.writeFile(cache,JSON.stringify({models:[{...catalog.models[0],max_context_window:400000}]}));
  assert.equal(await namedAgentContextParams('thread/resume',request,'local',runtime),request,'unsupported capacity does not break chat startup');
  assert.ok(warnings.length>0,'a rejected policy is observable');
  assert.equal((await fs.readdir(directory)).some(name=>name.includes('.tmp-')),false,'no atomic-write scratch remains');
  await fs.rm(path.join(directory,'named-agent-context.override.json'));
  assert.equal(await namedAgentContextParams('thread/resume',request,'local',runtime),request,'an unconfigured install keeps stock behavior');
  console.log('named-agent context policy probe passed');
} finally {
  await fs.rm(home,{recursive:true,force:true});
}
