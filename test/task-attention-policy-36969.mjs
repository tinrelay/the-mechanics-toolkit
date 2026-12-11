import assert from 'node:assert/strict';import{parse}from'acorn';import path from 'node:path';import{readRendererModule}from '../src/renderer-module.mjs';import{rosterOwner36969}from '../patches/agent-roster/profiles/build36969.mjs';import{attentionRow36969,attention36969 as p}from '../patches/task-attention-policy/profiles/build36969.mjs';
export function probeAttention36969(root){
 const app=readRendererModule(rosterOwner36969(root)),row=readRendererModule(attentionRow36969(root)),start=app.indexOf('const MTKattentionRosterBridge=1'),end=app.indexOf('function yZ(){',start),helper=app.slice(start,end);let muted=true,subscriber;const diagnostics=[];
 const realm={__MTK_AGENT_ROSTER__:{matches:(title,id)=>id==='ada'?[{data:{muteCompletion:muted}}]:title==='Invalid'?[{data:{muteCompletion:'yes'}}]:[],diagnose:x=>diagnostics.push(x),subscribe:f=>(subscriber=f,()=>{})}};
 const decoderSource=readRendererModule({file:path.join(root,'webview/assets/async/620656.1298e6f5b8.js'),id:'d6Ff',parameters:['e','t','n']}),nativeExports={};
 const load=id=>{assert.equal(id,'HYmQ');return {L$F:()=>false,JXB:x=>x.toLowerCase(),_RT:x=>'/local/'+x,FVI:x=>'/remote/'+x}};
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
 const api=Function('globalThis','T','L','p','MTKattentionDecode',helper+';return {ignored:MTKattentionIgnored36969,thread:MTKattentionIgnoredThread36969,bootstrap:MTKuseAttentionBootstrap36969};')(realm,{vP:()=>atom,gh:()=>scope},{u:scope},{useEffect:f=>f()},bindings.MTKattentionDecode);
 assert.equal(api.ignored(null,'ada'),true);assert.equal(api.ignored('Invalid','other'),false);assert.deepEqual(diagnostics,['invalid-mute-completion']);assert.equal(api.thread(()=>{},'local:ada'),true);assert.equal(api.thread(()=>{},'remote:ada'),true);assert.equal(api.thread(()=>{},'other'),false);
 api.bootstrap();subscriber();assert.deepEqual(updates,[1]);muted=false;assert.equal(api.ignored(null,'ada'),false);
 for(const x of[p.dockAfter,p.notificationAfter,p.atomAfter])assert.ok(app.includes(x));for(const x of[p.titleAfter,...p.patchedPrimary])assert.ok(row.includes(x));
 // Execute the real Dock atom: aliases may exist yet refer to an unrelated export.
 const tree=parse(app,{ecmaVersion:'latest',sourceType:'module'});let dock;
 const visit=node=>{if(!node||typeof node!=='object')return;if(node.type==='VariableDeclarator'&&node.id.name==='fc')dock=node.init.arguments.at(-1);for(const v of Object.values(node))if(Array.isArray(v))v.forEach(visit);else if(v&&typeof v==='object')visit(v)};visit(tree);assert.ok(dock);
 const tokens=Object.fromEntries(['hosted','hostedCount','mode','hidden','automation','sidebar','orbit','orbitRoot','orbitKeys','unread','cloud','local','extras','localId'].map(k=>[k,Symbol(k)]));
 let mode='work',mute=false,projectCalls=0;
 const values=new Map([[tokens.hosted,false],[tokens.hostedCount,{data:99}],[tokens.hidden,new Set],[tokens.automation,{unreadAutomationThreadIds:new Set,unreadRunCount:2}],[tokens.sidebar,{allSidebarThreadKeys:['local:ada','local:ordinary']}],[tokens.orbit,false],[tokens.unread,['local:ada','local:ordinary']],[tokens.cloud,true],[tokens.local,'native-local-setting'],[tokens.extras,['native-extra']]]);
 const deps={MTKattentionPolicyAtom:atom,fn:{Sd:tokens.hosted},fa:{rJ:tokens.hostedCount},cG:{lP:tokens.mode},fl:tokens.hidden,fr:{P:tokens.automation},fi:{bd:tokens.sidebar},ft:{aB:tokens.orbit,NW:tokens.orbitRoot},p6:{Lg:tokens.orbitKeys},p1:{Qh:tokens.unread},fs:tokens.cloud,fo:tokens.extras,e3:{rQ:tokens.local},hj:{ic:tokens.localId},hU:{Pc:bindings.MTKattentionDecode},lh:{sV:x=>{assert.equal(x,'native-local-setting');return 'local-allowed'},FT:o=>{projectCalls++;assert.deepEqual(o,{cloudThreadsAllowed:true,localThreadsAllowed:'local-allowed',threadKeys:['local:ada','local:ordinary']});return o.threadKeys}},MTKattentionIgnoredThread36969:(_get,key)=>mute&&key==='local:ada'};
 const count=Function(...Object.keys(deps),'return ('+app.slice(dock.start,dock.end)+');')(...Object.values(deps));
 const get=key=>key===tokens.mode?mode:values.get(key);
 assert.equal(count({get}),5,'Dock preserves native automation, extra and ordinary task counts');mute=true;
 assert.equal(count({get}),4,'only the opted-out task is removed from the native badge');
 mode='chat';assert.equal(count({get}),4,'non-work mode keeps the native unread thread list');assert.equal(projectCalls,2,'native work projection only runs in work mode');
 const expression=p.patchedPrimary[0].slice(p.patchedPrimary[0].indexOf('=')+1),decide=Function('MTKattentionIgnoredForTask','n_','tM','nh',`return ${expression}`);assert.equal(decide(true,false,true,true),false);assert.equal(decide(false,false,true,true),true);assert.equal(decide(false,true,true,true),false);assert.equal(decide(false,false,false,true),false);assert.equal(decide(false,false,null,true),true);
 console.log('task attention 36969 behavior probe passed');
}
