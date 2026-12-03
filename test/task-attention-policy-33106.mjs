import assert from 'node:assert/strict';import{parse}from'acorn';import path from 'node:path';import{readRendererModule}from '../src/renderer-module.mjs';import{rosterOwner33106}from '../patches/agent-roster/profiles/build33106.mjs';import{attentionRow33106,attention33106 as p}from '../patches/task-attention-policy/profiles/build33106.mjs';
export function probeAttention33106(root){
 const app=readRendererModule(rosterOwner33106(root)),row=readRendererModule(attentionRow33106(root)),start=app.indexOf('const MTKattentionRosterBridge=1'),end=app.indexOf('function fU(){',start),helper=app.slice(start,end);let muted=true,subscriber;const diagnostics=[];
 const realm={__MTK_AGENT_ROSTER__:{matches:(title,id)=>id==='ada'?[{data:{muteCompletion:muted}}]:title==='Invalid'?[{data:{muteCompletion:'yes'}}]:[],diagnose:x=>diagnostics.push(x),subscribe:f=>(subscriber=f,()=>{})}};
 const decoderSource=readRendererModule({file:path.join(root,'webview/assets/async/992878.a005cf454b.js'),id:'d6Ff',parameters:['e','t','n']}),nativeExports={};
 const load=id=>{assert.equal(id,'DBCl');return {L$F:()=>false,JXB:x=>x.toLowerCase(),_RT:x=>'/local/'+x,FVI:x=>'/remote/'+x}};
 load.d=(target,getters,values)=>Object.assign(target,values);
 Function('n','t',decoderSource)(load,nativeExports);
 const resolve=id=>id==='d6Ff'?nativeExports:load(id);
 const bindings={};
 for(const name of ['MTKattentionDecode','MTKpaletteKeyDecode']){
  const expression=app.match(new RegExp('const '+name+'=([^;]+);'))?.[1];assert.ok(expression,'native decoder binding is present');
  bindings[name]=Function('n','return '+expression)(resolve);
  assert.equal(typeof bindings[name],'function',name+' must resolve a real packaged export');
  assert.deepEqual(bindings[name]('local:ADA'),{kind:'local',key:'local:ada',threadId:'ada'});
  assert.deepEqual(bindings[name]('remote:ada'),{kind:'remote',key:'remote:ada',taskId:'ada'});
  assert.equal(bindings[name]('unknown'),null);
 }
 const atom={},updates=[],scope={set:(a,f)=>{assert.equal(a,atom);updates.push(f(0))}};
 const api=Function('globalThis','A','O','h','MTKattentionDecode',helper+';return {ignored:MTKattentionIgnored33106,thread:MTKattentionIgnoredThread33106,bootstrap:MTKuseAttentionBootstrap33106};')(realm,{vP:()=>atom,gh:()=>scope},{u:scope},{useEffect:f=>f()},bindings.MTKattentionDecode);
 assert.equal(api.ignored(null,'ada'),true);assert.equal(api.ignored('Invalid','other'),false);assert.deepEqual(diagnostics,['invalid-mute-completion']);assert.equal(api.thread(()=>{},'local:ada'),true);assert.equal(api.thread(()=>{},'remote:ada'),true);assert.equal(api.thread(()=>{},'other'),false);
 api.bootstrap();subscriber();assert.deepEqual(updates,[1]);muted=false;assert.equal(api.ignored(null,'ada'),false);
 for(const x of[p.dockAfter,p.notificationAfter,p.atomAfter])assert.ok(app.includes(x));for(const x of[p.titleAfter,...p.patchedPrimary])assert.ok(row.includes(x));
 // Execute the real Dock atom: aliases may exist yet refer to an unrelated export.
 const tree=parse(app,{ecmaVersion:'latest',sourceType:'module'});let dock;
 const visit=node=>{if(!node||typeof node!=='object')return;if(node.type==='VariableDeclarator'&&node.id.name==='h6')dock=node.init.arguments.at(-1);for(const v of Object.values(node))if(Array.isArray(v))v.forEach(visit);else if(v&&typeof v==='object')visit(v)};visit(tree);assert.ok(dock);
 const tokens=Object.fromEntries(['hosted','hostedCount','mode','hidden','automation','sidebar','orbit','orbitRoot','orbitKeys','unread','cloud','local','extras','localId'].map(k=>[k,Symbol(k)]));
 let mode='work',mute=false,projectCalls=0;
 const values=new Map([[tokens.hosted,false],[tokens.hostedCount,{data:99}],[tokens.hidden,new Set],[tokens.automation,{unreadAutomationThreadIds:new Set,unreadRunCount:2}],[tokens.sidebar,{allSidebarThreadKeys:['local:ada','local:ordinary']}],[tokens.orbit,false],[tokens.unread,['local:ada','local:ordinary']],[tokens.cloud,true],[tokens.local,'native-local-setting'],[tokens.extras,['native-extra']]]);
 const deps={MTKattentionPolicyAtom:atom,hZ:{Sd:tokens.hosted},h0:{rJ:tokens.hostedCount},lG:{lP:tokens.mode},h3:tokens.hidden,h1:{P:tokens.automation},h2:{bd:tokens.sidebar},hJ:{aB:tokens.orbit,NW:tokens.orbitRoot},h$:{Lg:tokens.orbitKeys},hB:{Qh:tokens.unread},h5:tokens.cloud,h4:tokens.extras,eJ:{rQ:tokens.local},uG:{ic:tokens.localId},ub:{Pc:bindings.MTKattentionDecode,OC:()=>null},il:{sV:x=>{assert.equal(x,'native-local-setting');return 'local-allowed'},FT:o=>{projectCalls++;assert.deepEqual(o,{cloudThreadsAllowed:true,localThreadsAllowed:'local-allowed',threadKeys:['local:ada','local:ordinary']});return o.threadKeys}},MTKattentionIgnoredThread33106:(_get,key)=>mute&&key==='local:ada'};
 const count=Function(...Object.keys(deps),'return ('+app.slice(dock.start,dock.end)+');')(...Object.values(deps));
 const get=key=>key===tokens.mode?mode:values.get(key);
 assert.equal(count({get}),5,'Dock preserves native automation, extra and ordinary task counts');mute=true;
 assert.equal(count({get}),4,'only the opted-out task is removed from the native badge');
 mode='chat';assert.equal(count({get}),4,'non-work mode keeps the native unread thread list');assert.equal(projectCalls,2,'native work projection only runs in work mode');
 const expression=p.patchedPrimary[0].slice(p.patchedPrimary[0].indexOf('=')+1),decide=Function('MTKattentionIgnoredForTask','nV','t_','nb',`return ${expression}`);assert.equal(decide(true,false,true,true),false);assert.equal(decide(false,false,true,true),true);assert.equal(decide(false,true,true,true),false);assert.equal(decide(false,false,false,true),false);assert.equal(decide(false,false,null,true),true);
 console.log('task attention 33106 behavior probe passed');
}
