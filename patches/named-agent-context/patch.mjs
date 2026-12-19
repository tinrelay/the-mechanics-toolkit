#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {matchesBuild45005} from '../runtime-json-reload/profiles/build45005.mjs';
import {namedAgentContextParams} from './runtime.mjs';

export const transportBefore='throw new _.l("Codex app-server process is not available","transport-unavailable");this.ioStatsTracker.trackWritten(';
export const transportAfter=transportBefore.replace('this.ioStatsTracker',
  'if(this.options.MTKlocalContext&&e.includes(\'"thread/resume"\')){let r=JSON.parse(e),n=MTKnamedAgentContextParams(r.method,r.params,"local",{fs:require("node:fs"),path:require("node:path"),codexHome:this.options.env?.CODEX_HOME??require("node:path").join(require("node:os").homedir(),".codex"),randomUUID:require("node:crypto").randomUUID,warn:e=>console.warn("[TMTK named context] "+e)});n!==r.params&&(e=JSON.stringify({...r,params:n}),t=void 0)}this.ioStatsTracker');
export const connectionBefore='new q({...n,args:[...n.args,...o??[]]},this.ioStatsTracker,e)';
export const connectionAfter='new q({...n,MTKlocalContext:"local"===this.options.hostConfig.kind&&null==n.spawnCommand&&null==this.options.startupCommand,args:[...n.args,...o??[]]},this.ioStatsTracker,e)';
export const helper=';const MTKnamedAgentContextParams=('+namedAgentContextParams.toString()+');';

export function transformNamedAgentContext(source){
 const count=value=>source.split(value).length-1;
 for(const contract of ['class q{options;ioStatsTracker;', 'send(e,t){if(this.readyState!==_.v.Open', 'stdio_transport_spawned'])if(count(contract)!==1)throw Error('Upstream changed: named-agent context stdio owner');
 const red=count(transportBefore)===1&&count(connectionBefore)===1&&count(helper)===0;
 const green=count(transportAfter)===1&&count(connectionAfter)===1&&count(helper)===1;
 if(green)return{state:'applied',source};
 if(!red||source.includes('const MTKnamedAgentContextParams='))throw Error('Upstream changed: partial or duplicate named-agent context patch');
 return{state:'needs-apply',source:source.replace(transportBefore,()=>transportAfter).replace(connectionBefore,()=>connectionAfter)+helper};
}

if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const [command,argument]=process.argv.slice(2);
 if(!['check','apply'].includes(command)||!argument)throw Error('usage: named-agent-context/patch.mjs check|apply EXTRACTED_ASAR_ROOT');
 const root=path.resolve(argument);
 if(!matchesBuild45005(root))throw Error('Unsupported Desktop identity for named-agent-context');
 const file=path.join(root,'.vite/build/app-server-host.js'),original=fs.readFileSync(file,'utf8');
 let result=transformNamedAgentContext(original);
 if(command==='apply'&&result.state==='needs-apply'){
  const check=spawnSync(process.execPath,['--input-type=module','--check'],{input:result.source,encoding:'utf8',maxBuffer:32*1024*1024});
  if(check.status!==0)throw Error(check.stderr.match(/SyntaxError:[^\n]*/)?.[0]??'Named-agent context syntax failed');
  fs.writeFileSync(file,result.source);result=transformNamedAgentContext(result.source);
 }
 console.log(JSON.stringify({state:result.state,policy:'overrides/named-agent-context.override.json',targets:[path.relative(root,file)]}));
}
