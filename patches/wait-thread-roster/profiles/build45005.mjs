import path from 'node:path';
import {readRendererModule,writeRendererModule} from '../../../src/renderer-module.mjs';
export const waitOwners45005=root=>[{file:path.join(root,'webview/assets/async/990214.960c89d45a.js'),id:'GGXQ',parameters:['e','t','n']}];
export const waitProfiles45005=[{loader:'n',namespace:'i.P',genericRender:'P',icon:'z',jsx:'a',container:'c.F',classNames:'(0,r.A)',spinner:'p.N',iconFunction:'z',summaryWrapper:'C.o',normalize:'(0,y.uL)',hostBridge:'b.O',routeFlag:'(()=>false)',newRoute:'(0,y.cb)',oldRoute:'(0,y.cb)',sendTool:'I.v'}];
export function runBuild45005({root,command,buildHelper}){
 const owners=waitOwners45005(root),targets=[];let states=[];
 for(let index=0;index<owners.length;index++){
  const owner=owners[index],p=waitProfiles45005[index];let source=readRendererModule(owner);
  const entry=`{namespace:${p.namespace},render:${p.genericRender},renderAgentActivityIcon:${p.icon},tool:${p.sendTool}}`;
  const receiptEntry=`{namespace:${p.namespace},persistentInCollapsedConversation:!0,render:MTKrenderOutboundMessage,renderAgentActivityIcon:${p.icon},standaloneInConversation:!0,tool:${p.sendTool}}`;
  const sendEntry=source.includes(entry)?entry:receiptEntry;
  const added=`{namespace:${p.namespace},persistentInCollapsedConversation:!0,render:MTKrenderWaitThreads,renderAgentActivityIcon:${p.icon},standaloneInConversation:!0,tool:"wait_threads"}`;
  for(const fragment of [`${p.container.split('.')[0]}=${p.loader}("dqpP")`,`${p.sendTool.split('.')[0]}=${p.loader}("rHVd")`,`${p.hostBridge.split('.')[0]}=${p.loader}("TL6G")`,`${p.summaryWrapper.split('.')[0]}=${p.loader}("MFk9")`])requireOne(source,fragment);
  const helperProfile={jsx:'MTKwaitJsx',container:'MTKwaitContainer',classNames:'MTKwaitClasses',spinner:'MTKwaitSpinner',iconFunction:'MTKwaitIcon',summaryWrapper:'MTKwaitSummary',normalize:'MTKwaitNormalize',hostBridge:'MTKwaitBus',routeFlag:'MTKwaitRouteFlag',newRoute:'MTKwaitNewRoute',oldRoute:'MTKwaitOldRoute'};
  let helper=buildHelper(helperProfile,true);
  const before='let r=MTKwaitStoreHook(MTKwaitStoreScope),i=MTKwaitTargets(e.arguments);if(i==null)return null;let a=i.map(e=>{let t=e.hostId==="local"?MTKwaitLocalThreadKey(e.threadId):MTKwaitRemoteThreadKey(e.threadId);return MTKwaitResolvedTarget(e,r.get(MTKwaitTaskAtom,t),r.get(MTKwaitTitleAtom,{hostId:e.hostId,threadId:e.threadId}))})';
  const after='let r=MTKwaitStoreHook(MTKwaitStoreScope),i=MTKwaitTargets(e.arguments);if(i==null)return null;let a=i.map(e=>{let t=r.get(MTKwaitThreadAtom,{hostId:e.hostId,threadId:e.threadId}),n=t==null?null:{kind:"local",summary:t.summary};return MTKwaitResolvedTarget(e,n,r.get(MTKwaitTitleAtom,{hostId:e.hostId,threadId:e.threadId}))})';
  requireOne(helper,before);helper=helper.replace(before,()=>after);
  const colorBefore='let n=t.color==null?void 0:{color:"light-dark("+MTKwaitLabelColor(t.color,!1)+","+MTKwaitLabelColor(t.color,!0)+")"},r=';
  const colorAfter='let MTKwaitColor=t.color==null?null:"light-dark("+MTKwaitLabelColor(t.color,!1)+","+MTKwaitLabelColor(t.color,!0)+")",n=MTKwaitColor==null?void 0:{color:MTKwaitColor,WebkitTextFillColor:MTKwaitColor},r=';
  requireOne(helper,colorBefore);helper=helper.replace(colorBefore,colorAfter);
  const bindings=`const MTKwaitStoreHook=${p.loader}("fo2r").g,MTKwaitStoreScope=${p.loader}("OWtl").u,MTKwaitTitleAtom=${p.loader}("Biv6").QR,MTKwaitThreadAtom=${p.loader}("Biv6").hO,MTKwaitJsx=${p.jsx},MTKwaitContainer=${p.container},MTKwaitClasses=${p.classNames},MTKwaitSpinner=${p.spinner},MTKwaitIcon=${p.iconFunction},MTKwaitSummary=${p.summaryWrapper},MTKwaitNormalize=${p.normalize},MTKwaitBus=${p.hostBridge},MTKwaitRouteFlag=${p.routeFlag},MTKwaitNewRoute=${p.newRoute},MTKwaitOldRoute=${p.oldRoute};`;
  const persistence='function et(e){return ee(e)?.summaryOnlyInConversationGroup===!0}';
  const keep=persistence+';n.d(t,{MTKpersistentTool:()=>MTKpersistentTool});function MTKpersistentTool(e){return e?.kind==="standalone"&&e.item.item.type==="dynamic-tool-call"&&ee(e.item.item)?.persistentInCollapsedConversation===!0}';
  const applied=source.includes(keep)&&source.includes(helper)&&source.includes(bindings)&&source.includes(added) && (source.includes(entry) || source.includes(`{namespace:${p.namespace},persistentInCollapsedConversation:!0,render:MTKrenderOutboundMessage,renderAgentActivityIcon:${p.icon},standaloneInConversation:!0,tool:${p.sendTool}}`));
  if(!applied){if(source.includes('MTKrenderWaitThreads'))throw Error('Partial wait module patch');requireOne(source,sendEntry);requireOne(source,persistence);if(command==='apply'){source=source.replace(persistence,()=>keep).replace(sendEntry,()=>added+','+sendEntry)+bindings+helper;writeRendererModule(owner,source);}}
  states.push(applied);targets.push(path.relative(root,owner.file));
 }
 // The native turn now assigns a work/keep role after standalone classification.
 const turn={file:path.join(root,'webview/assets/async/142029.cf69fbecf6.js'),id:'VegF',parameters:['e','t','n']};
 let rows=readRendererModule(turn);
 const before='eL&&oI(s.key),lo&&er.C(s)',after='eL&&oI(s.key),MTKpersistentTool(s)||lo&&er.C(s)',binding=';const MTKpersistentTool=n("GGXQ").MTKpersistentTool;';
 const ready=rows.includes(after)&&rows.includes(binding);
 if(!ready){
  requireOne(rows,before);
  if(rows.includes('MTKpersistentTool'))throw Error('Partial wait role binding');
  if(command==='apply')writeRendererModule(turn,rows.replace(before,after)+binding);
 }
 targets.push(path.relative(root,turn.file));states.push(ready);
 if(states.some(Boolean)&&!states.every(Boolean))throw Error('Partial wait module variants');
 return{state:states.every(Boolean)||command==='apply'?'applied':'needs-apply',targets};
}
function requireOne(s,v){if(s.split(v).length!==2)throw Error('Upstream changed: wait module contract '+v)}
