import assert from 'node:assert/strict';
import {parse} from 'acorn';
import {transformNamedAgentContext,transportBefore,connectionBefore} from '../patches/named-agent-context/patch.mjs';
import {namedAgentContextParams} from '../patches/named-agent-context/runtime.mjs';

const fixture='class K{options;ioStatsTracker;send(e,t){if(this.readyState!==w.vj.Open)'+transportBefore+'(t??Buffer.byteLength(e,"utf8"))+1),this.proc.stdin.write(e)}};function create(r,i,e){return '+connectionBefore+'};const event="stdio_transport_spawned";';
const result=transformNamedAgentContext(fixture);
assert.equal(result.state,'needs-apply');
assert.ok(result.source.includes(namedAgentContextParams.toString()));
assert.doesNotThrow(()=>parse(result.source,{ecmaVersion:'latest'}));
assert.equal(transformNamedAgentContext(result.source).state,'applied');
assert.equal(transformNamedAgentContext(result.source).source,result.source);
assert.throws(()=>transformNamedAgentContext(fixture+fixture),/Upstream changed/);
const ast=parse(result.source,{ecmaVersion:'latest'}),method=ast.body[0].body.body.find(x=>x.key?.name==='send');
const sent=[],sizes=[],calls=[];
const send=Function('w','require','MTKnamedAgentContextParams','return ({'+result.source.slice(method.start,method.end)+'}).send')(
 {vj:{Open:'open'},l3:Error},name=>name==='node:fs'?{}:name==='node:path'?{join:(...x)=>x.join('/')}:name==='node:os'?{homedir:()=>'/home/example'}:{randomUUID:()=>''},
 (method,params,host,runtime)=>{calls.push({method,host,home:runtime.codexHome});return{...params,config:{model_catalog_json:'/scoped/models.json'}}});
const owner={options:{MTKlocalContext:true,env:{}},readyState:'open',proc:{stdin:{write:x=>sent.push(x)}},ioStatsTracker:{trackWritten:x=>sizes.push(x)}};
const request=JSON.stringify({id:1,method:'thread/resume',params:{threadId:'named'}});
send.call(owner,request,request.length);
assert.equal(calls.length,1);assert.equal(calls[0].home,'/home/example/.codex');
assert.equal(JSON.parse(sent[0]).params.config.model_catalog_json,'/scoped/models.json');
assert.equal(sizes[0],Buffer.byteLength(sent[0])+1,'modified payload accounting is recomputed');
owner.options.MTKlocalContext=false;send.call(owner,request,request.length);
assert.equal(calls.length,1,'remote and custom launchers bypass the local policy');
assert.equal(sent[1],request);
const creation=ast.body.find(node=>node.type==='FunctionDeclaration'&&node.id.name==='create');
const make=Function('K','return ('+result.source.slice(creation.start,creation.end)+')')(class{constructor(options){this.options=options}});
for(const [kind,spawnCommand,startupCommand,expected]of[
 ['local',undefined,undefined,true],['ssh',undefined,undefined,false],
 ['local','ssh',undefined,false],['local',undefined,['custom'],false]
]){
 const connection=make.call({options:{hostConfig:{kind},startupCommand}},{args:[],spawnCommand},undefined,undefined);
 assert.equal(connection.options.MTKlocalContext,expected,'the real connection builder identifies only direct local CLI launches');
}
console.log('named-agent context transform probe passed');
