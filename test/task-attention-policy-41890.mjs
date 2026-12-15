import assert from 'node:assert/strict';import{parse}from'acorn';import path from 'node:path';import{readRendererModule}from '../src/renderer-module.mjs';import{rosterOwner41890}from '../patches/agent-roster/profiles/build41890.mjs';import{attentionRow41890,attention41890 as p}from '../patches/task-attention-policy/profiles/build41890.mjs';
export function probeAttention41890(root){
 const app=readRendererModule(rosterOwner41890(root)),row=readRendererModule(attentionRow41890(root)),start=app.indexOf('const MTKattentionRosterBridge=1'),end=app.indexOf('function bH(){',start),helper=app.slice(start,end);let muted=true,subscriber;const diagnostics=[];
 const realm={__MTK_AGENT_ROSTER__:{matches:(title,id)=>id==='ada'?[{data:{muteCompletion:muted}}]:title==='Invalid'?[{data:{muteCompletion:'yes'}}]:[],diagnose:x=>diagnostics.push(x),subscribe:f=>(subscriber=f,()=>{})}};
 const decoderSource=readRendererModule({file:path.join(root,'webview/assets/async/829970.1c7f37542e.js'),id:'d6Ff',parameters:['e','t','n']}),nativeExports={};
 const load=id=>{assert.equal(id,'Y0tG');return {uO:()=>false,uL:x=>x.toLowerCase(),cb:x=>'/local/'+x,k8:x=>'/remote/'+x}};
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
 const api=Function('globalThis','R','U','p','MTKattentionDecode',helper+';return {ignored:MTKattentionIgnored41890,thread:MTKattentionIgnoredThread41890,bootstrap:MTKuseAttentionBootstrap41890};')(realm,{L:()=>atom,g:()=>scope},{u:scope},{useEffect:f=>f()},bindings.MTKattentionDecode);
 assert.equal(api.ignored(null,'ada'),true);assert.equal(api.ignored('Invalid','other'),false);assert.deepEqual(diagnostics,['invalid-mute-completion']);assert.equal(api.thread(()=>{},'local:ada'),true);assert.equal(api.thread(()=>{},'remote:ada'),true);assert.equal(api.thread(()=>{},'other'),false);
 api.bootstrap();subscriber();assert.deepEqual(updates,[1]);muted=false;assert.equal(api.ignored(null,'ada'),false);
 for(const x of[p.dockAfter,p.notificationAfter,p.atomAfter])assert.ok(app.includes(x));for(const x of[p.titleAfter,...p.patchedPrimary])assert.ok(row.includes(x));
 // Execute the real Dock atom: aliases may exist yet refer to an unrelated export.
 const tree=parse(app,{ecmaVersion:'latest',sourceType:'module'});let dock;
 const visit=node=>{if(!node||typeof node!=='object')return;if(node.type==='VariableDeclarator'&&node.id.name==='me')dock=node.init.arguments.at(-1).body.arguments[1];for(const v of Object.values(node))if(Array.isArray(v))v.forEach(visit);else if(v&&typeof v==='object')visit(v)};visit(tree);assert.ok(dock);
 const tokens=Object.fromEntries(['hosted','hostedCount','mode','hidden','automation','sidebar','orbit','orbitRoot','orbitKeys','unread','cloud','local','extras','localId'].map(k=>[k,Symbol(k)]));
 let mode='work',mute=false,projectCalls=0;
 const values=new Map([[tokens.hosted,false],[tokens.hostedCount,{data:99}],[tokens.hidden,new Set],[tokens.automation,{unreadAutomationThreadIds:new Set,unreadRunCount:2}],[tokens.sidebar,{allSidebarThreadKeys:['local:ada','local:ordinary']}],[tokens.orbit,false],[tokens.unread,['local:ada','local:ordinary']],[tokens.cloud,true],[tokens.local,'native-local-setting'],[tokens.extras,['native-extra']]]);
 const deps={t:key=>key===tokens.mode?mode:key===atom?0:values.get(key),MTKattentionPolicyAtom:atom,dm:{l:tokens.mode},f7:tokens.hidden,f4:{P:tokens.automation},f6:{b:tokens.sidebar},f2:{a:tokens.orbit,N:tokens.orbitRoot},fQ:{L:tokens.orbitKeys},fz:{Q:tokens.unread},f8:tokens.cloud,f9:tokens.extras,ts:{K:tokens.local},pd:{_:tokens.localId},px:{g:bindings.MTKattentionDecode},lE:{s:x=>{assert.equal(x,'native-local-setting');return 'local-allowed'},F:o=>{projectCalls++;assert.deepEqual(o,{cloudThreadsAllowed:true,localThreadsAllowed:'local-allowed',threadKeys:['local:ada','local:ordinary']});return o.threadKeys}},MTKattentionIgnoredThread41890:(_get,key)=>mute&&key==='local:ada'};
 const count=Function(...Object.keys(deps),'return ('+app.slice(dock.start,dock.end)+');')(...Object.values(deps));
 const get=key=>key===tokens.mode?mode:values.get(key);
 assert.equal(count({get}),5,'Dock preserves native automation, extra and ordinary task counts');mute=true;
 assert.equal(count({get}),4,'only the opted-out task is removed from the native badge');
 mode='chat';assert.equal(count({get}),4,'non-work mode keeps the native unread thread list');assert.equal(projectCalls,2,'native work projection only runs in work mode');
 const expression=p.patchedPrimary[0].slice(p.patchedPrimary[0].indexOf('=')+1),decide=Function('MTKattentionIgnoredForTask','nV','tL','nb',`return ${expression}`);assert.equal(decide(true,false,true,true),false);assert.equal(decide(false,false,true,true),true);assert.equal(decide(false,true,true,true),false);assert.equal(decide(false,false,false,true),false);assert.equal(decide(false,false,null,true),true);
 console.log('task attention 41890 behavior probe passed');
}
