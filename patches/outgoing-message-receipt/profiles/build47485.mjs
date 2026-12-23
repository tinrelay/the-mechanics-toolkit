import {parse} from 'acorn';
import {timelineHelpers} from '../timeline.mjs';
import fs from 'node:fs';import path from 'node:path';import{readRendererModule,writeRendererModule}from '../../../src/renderer-module.mjs';import{mainProcessAsset,mainLoggerOwner,mainMessageAnchor}from '../../../src/main-process-asset.mjs';import{waitOwners47485,waitProfiles47485}from '../../wait-thread-roster/profiles/build47485.mjs';import{attributionOwner47485}from '../../cross-task-attribution/profiles/build47485.mjs';import{reasoningOwners47485}from '../../reasoning-retention/profiles/build47485.mjs';
export function receiptOwners47485(root){return{send:waitOwners47485(root),conversation:attributionOwner47485(root),dynamic:{file:path.join(root,'webview/assets/async/509236.8d4d50043d.js'),id:'JWE2',parameters:['e','t','n']},turn:reasoningOwners47485(root).turn,projection:{file:path.join(root,'webview/assets/async/509236.8d4d50043d.js'),id:'hghR',parameters:['e','t','n']}}}
export function runBuild47485({root,command,buildHelper,conversationHelpers,mainHelpers,currentMainHandlers}){
 const o=receiptOwners47485(root),entries=[],add=(owner,pairs)=>entries.push({owner,source:readRendererModule(owner),pairs});
 // Keep the send's transcript slot when the host folds a completed turn.
 // This list controls display projection only. It never calls or enables a tool.
 const transcript={...o.turn,id:'Udxq'};
 const catalog='...g,{server:u.G,tool:d.F}]';
 add(transcript,[[catalog,'...g,{server:"codex_app",tool:"send_message_to_thread"},{server:u.G,tool:d.F}]']]);
 const selector=entries[0].source;
 one(selector,'P=r.Q(I.u,(e,t,{get:n})=>e.derived$(null,()=>[...n(k,t)?n(v.k,t)??[]:[],...g,');
 one(selector,'u=R?e.get(P,n):r(P,n);');
 one(selector,'mcpAppTools:u,supportsStringReferences:!0');
 const nativeActions=readRendererModule({file:o.conversation.file,id:'DHGv',parameters:['e','t','n']});
 one(readRendererModule(o.conversation),'eO=n("DHGv")');one(nativeActions,'m:()=>nB');
 for(const prop of ['copyText:L,getCopyText:U','onFork:K,sentAtMs:$,threadId:V','trailingActions:en,renderUsedSkillsDetails:er,actionRowRef:ei'])one(nativeActions,prop);
 const hover=readRendererModule({file:o.projection.file,id:'uU9h',parameters:['e','t','n']});
 for(const contract of ['n.d(t,{m:()=>T})','T.Root=w','T.Content=A','T.Trigger=O','disableHoverableContent:!n'])one(hover,contract);
 const projection=readRendererModule(o.projection);for(const s of['type:"dynamic-tool-call",callId:e.id,namespace:e.namespace,tool:e.tool,arguments:e.arguments,success:"failed"!==e.status&&e.success',"a.contentItems="])one(projection,s);
 for(const[index,target]of o.send.entries()){
  const p=waitProfiles47485[index],send={jsx:'MTKoutboundJsx',genericRender:'MTKoutboundGeneric',normalize:'MTKoutboundNormalize',hostBridge:'MTKoutboundBus',routeFlag:'MTKoutboundRouteFlag',newRoute:'MTKoutboundNewRoute',oldRoute:'MTKoutboundOldRoute'};
  let helper=buildHelper(send,true,false,undefined,true);
  const before='let r=n.hostId==null||n.hostId==="local"?MTKoutboundLocalThreadKey(n.threadId):MTKoutboundRemoteThreadKey(n.threadId),i=t.get(MTKoutboundTaskAtom,r),';
  one(helper,before);helper=helper.replace(before,()=> 'let r=MTKoutboundUseTitle(MTKoutboundThreadAtom,{hostId:n.hostId??"local",threadId:n.threadId}),i=r==null?null:{kind:"local",summary:r.summary},');
  const bindings=`;const MTKoutboundStoreHook=${p.loader}("KQsa").g,MTKoutboundStoreScope=${p.loader}("K9HU").u,MTKoutboundUseTitle=${p.loader}("KQsa")._,MTKoutboundTitleAtom=${p.loader}("qFGj").QR,MTKoutboundThreadAtom=${p.loader}("qFGj").hO,MTKoutboundJsx=${p.jsx},MTKoutboundGeneric=${p.genericRender},MTKoutboundNormalize=${p.normalize},MTKoutboundBus=${p.hostBridge},MTKoutboundRouteFlag=${p.routeFlag},MTKoutboundNewRoute=${p.newRoute},MTKoutboundOldRoute=${p.oldRoute},MTKoutboundTooltip=${p.loader}("uU9h").m,MTKoutboundReact=${p.loader}("PsLZ");function MTKoutboundFormattedText(e){return(0,MTKoutboundJsx.jsx)(${p.loader}("bRQf").J,e)}function MTKoutboundHover(e){const[open,setOpen]=MTKoutboundReact.useState(false);return(0,MTKoutboundJsx.jsxs)(MTKoutboundTooltip.Root,{open,onOpenChange:setOpen,delayDuration:e.delayDuration,interactive:e.interactive,children:[(0,MTKoutboundJsx.jsx)(MTKoutboundTooltip.Trigger,{children:e.children}),(0,MTKoutboundJsx.jsx)(MTKoutboundTooltip.Content,{align:e.align,side:e.side,sideOffset:e.sideOffset,maxWidth:"none",style:{padding:0},children:(0,MTKoutboundJsx.jsx)("div",{style:{maxWidth:e.tooltipMaxWidth},children:e.tooltipContent})})]})};${p.loader}.d(t,{MTKoutboundReceipt:()=>MTKOutboundMessageReceipt});`;
  add(target,[[`{namespace:${p.namespace},render:${p.genericRender},renderAgentActivityIcon:${p.icon},tool:${p.sendTool}}`,`{namespace:${p.namespace},persistentInCollapsedConversation:!0,render:MTKrenderOutboundMessage,renderAgentActivityIcon:${p.icon},standaloneInConversation:!0,tool:${p.sendTool}}`],[null,bindings+helper]]);
 }
 let helpers=conversationHelpers('MTKReceiptBus','MTKOutboundReceiptReact','MTKReceiptJsx','MTKReceiptActions');
 const capture='function MTKoutboundCaptureTurn(e,t,n){for(const i of n??[]){if(i.type!=="dynamic-tool-call"||(i.namespace!=null&&i.namespace!=="codex_app")||i.tool!=="send_message_to_thread"||i.completed!==!0||i.success!==!0)continue;const a=i.arguments;if(a==null||typeof a!=="object"||Array.isArray(a))continue;MTKoutboundRemember({callId:i.callId,contract:"outgoing-message-receipt-v1",prompt:a.prompt,recordedAtMs:Date.now(),sourceThreadId:e,sourceTurnId:t,targetHostId:a.hostId??"local",targetThreadId:a.threadId})}}';
 const view=parse(helpers,{ecmaVersion:'latest'}).body.find(node=>node.id?.name==='MTKOutboundTurnReceipts');
 if(!view)throw Error('Missing outgoing receipt view owner');
 helpers=helpers.slice(0,view.start)+helpers.slice(view.end)+capture+timelineHelpers();
 const sourceTurn='MTKoutboundSourceTurnId(ea,ey,eQ)';
 const sourceTurnHelper='function MTKoutboundSourceTurnId(e,t,n){return typeof n==="string"&&n.startsWith(e+"\\0")&&n.length>e.length+1?n.slice(e.length+1):t}';
 const lifecycle=';const MTKoutboundReceipt=n("elKr").MTKoutboundReceipt,MTKOutboundReceiptReact=n("PsLZ"),MTKReceiptJsx=n("Kkz8"),MTKReceiptBus=n("iQ1J").O,MTKReceiptActions=eO.m;'+helpers+sourceTurnHelper+'n.d(t,{MTKuseOutboundTimeline:()=>MTKuseOutboundTimeline,MTKmergeOutboundTimelineRows:()=>MTKmergeOutboundTimelineRows,MTKisOutboundTaskCall:()=>MTKisOutboundTaskCall});';
 add(o.conversation,[
  ['j=(0,i.c)(438),','j=(0,i.c)(439),'],
  ['j[422]!==B?(e=(0,r.jsx)(tb.w,','j[422]!==B||j[438]!=='+sourceTurn+'?(e=(0,r.jsx)(tb.w,'],
  ['agentActivityIcon:tM,conversationId:ea,item:B}', 'agentActivityIcon:tM,conversationId:ea,item:B,sourceTurnId:'+sourceTurn+',ReceiptLifecycle:MTKOutboundReceiptLifecycle}'],
  ['j[422]=B,j[423]=e','j[422]=B,j[438]='+sourceTurn+',j[423]=e'],[null,lifecycle]]);
 add(o.dynamic,[
  ['c=(0,i.c)(16),{conversationId:d,agentActivityIcon:p,isLeadingSummaryPart:h,item:f,variant:m}=e','c=(0,i.c)(19),{conversationId:d,agentActivityIcon:p,isLeadingSummaryPart:h,item:f,variant:m,sourceTurnId:MTKsourceTurnId,ReceiptLifecycle:MTKReceiptLifecycle}=e'],
  ['c[3]!==_){n=Symbol.for("react.early_return_sentinel");','c[3]!==_||c[16]!==MTKsourceTurnId||c[17]!==MTKReceiptLifecycle||c[18]!==d){n=Symbol.for("react.early_return_sentinel");'],
  ['t=e?.render?.(f,_,p,g)','t=e?.render?.(f,_,p,g,{conversationId:d,turnId:MTKsourceTurnId,ReceiptLifecycle:MTKReceiptLifecycle})'],
  ['c[3]=_,c[4]=t','c[3]=_,c[16]=MTKsourceTurnId,c[17]=MTKReceiptLifecycle,c[18]=d,c[4]=t']]);
 // The turn owns visible sends, independently of collapsible activity children. Native
 // message rows keep their source identity so the final merge uses transcript order.
 add(o.turn,[
  ['nE=void 0!==td&&td,nO=', 'nE=void 0!==td&&td,MTKoutboundTimeline=MTKuseOutboundTimeline({conversationId:tw,turnId:tL,hostId:tS,historyEntityKey:tM,items:tG.items}),nO='],
  ['let e=nW?ic:ic.filter(rf),n=', 'let e=(nW?ic:ic.filter(rf)).filter(e=>!MTKisOutboundTaskCall(e)),n='],
  ['let l={key:e,...o,...a,node:t', 'let l={key:e,...o,...a,MTKsource:r,node:t'],
  ['let oB=oC.slice();', 'let MTKbodyLength=oC.length,oB=MTKmergeOutboundTimelineRows(oC.slice(),MTKoutboundTimeline);'],
  ['let oK=oC.slice(oB.length),','let oK=oC.slice(MTKbodyLength),'],
  [null,';const MTKuseOutboundTimeline=n("b4Sa").MTKuseOutboundTimeline,MTKmergeOutboundTimelineRows=n("b4Sa").MTKmergeOutboundTimelineRows,MTKisOutboundTaskCall=n("b4Sa").MTKisOutboundTaskCall;']
 ]);
 const native=mainProcessAsset(root),source=fs.readFileSync(native,'utf8'),logger=mainLoggerOwner(source)[0],anchor=mainMessageAnchor(source);entries.push({file:native,source,pairs:[[logger,mainHelpers('tA')+logger],[anchor,currentMainHandlers()+anchor]]});
 const vectors=entries.flatMap(e=>e.pairs.map(([b,a])=>({green:e.file ? (e.source.includes(mainHelpers('tA')) && e.source.includes(currentMainHandlers())) : count(e.source,a)===1,red:b===null?!e.source.includes(a):count(e.source,b)===1&&!e.source.includes(a)})));
 const applied=vectors.every(x=>x.green);if(!applied&&!vectors.every(x=>x.red)){const failed=entries.flatMap(e=>e.pairs.filter(([b,a])=>count(e.source,a)!==1&&(b===null?e.source.includes(a):count(e.source,b)!==1)).map(([b])=>(e.owner?.id??'native')+': '+b));throw Error('Unknown/partial outgoing module owners: '+failed.join('; '));}
 if(command==='apply'&&!applied)for(const e of entries){let s=e.source;for(const[b,a]of e.pairs)s=b===null?s+a:s.replace(b,()=>a);if(e.owner)writeRendererModule(e.owner,s);else fs.writeFileSync(e.file,s);}
 return{state:applied||command==='apply'?'applied':'needs-apply',targets:[...new Set(entries.map(e=>path.relative(root,e.file??e.owner.file)))]};
}
function count(s,v){return s.split(v).length-1}function one(s,v){if(count(s,v)!==1)throw Error('Upstream changed: outgoing module contract '+v)}
