import {parse} from 'acorn';
import {timelineHelpers} from '../timeline.mjs';
import fs from 'node:fs';import path from 'node:path';import{readRendererModule,writeRendererModule}from '../../../src/renderer-module.mjs';import{mainProcessAsset,mainLoggerOwner,mainMessageAnchor}from '../../../src/main-process-asset.mjs';import{waitOwners44273,waitProfiles44273}from '../../wait-thread-roster/profiles/build44273.mjs';import{attributionOwner44273}from '../../cross-task-attribution/profiles/build44273.mjs';import{reasoningOwners44273}from '../../reasoning-retention/profiles/build44273.mjs';
export function receiptOwners44273(root){return{send:waitOwners44273(root),conversation:attributionOwner44273(root),dynamic:{file:path.join(root,'webview/assets/async/16798.7086727938.js'),id:'FeeC',parameters:['e','t','n']},turn:reasoningOwners44273(root).turn,projection:{file:path.join(root,'webview/assets/async/749749.e60e3ca6cf.js'),id:'FkWE',parameters:['e','t','n']}}}
export function runBuild44273({root,command,buildHelper,conversationHelpers,mainHelpers,currentMainHandlers}){
 const o=receiptOwners44273(root),entries=[],add=(owner,pairs)=>entries.push({owner,source:readRendererModule(owner),pairs});
 const nativeActions=readRendererModule({file:o.conversation.file,id:'BvPt',parameters:['e','t','n']});
 one(readRendererModule(o.conversation),'eS=n("BvPt")');one(nativeActions,'m:()=>nE');
 for(const prop of ['copyText:E,getCopyText:O','onFork:K,sentAtMs:$,threadId:V','trailingActions:en,renderUsedSkillsDetails:ea,actionRowRef:el'])one(nativeActions,prop);
 const hover=readRendererModule({file:o.projection.file,id:'uU9h',parameters:['e','t','n']});
 for(const contract of ['n.d(t,{m:()=>C})','C.Root=b','C.Content=S','C.Trigger=O','disableHoverableContent:!n'])one(hover,contract);
 const projection=readRendererModule(o.projection);for(const s of['type:"dynamic-tool-call",callId:e.id,namespace:e.namespace,tool:e.tool,arguments:e.arguments,success:"failed"!==e.status&&e.success',"a.contentItems="])one(projection,s);
 for(const[index,target]of o.send.entries()){
  const p=waitProfiles44273[index],send={jsx:'MTKoutboundJsx',genericRender:'MTKoutboundGeneric',normalize:'MTKoutboundNormalize',hostBridge:'MTKoutboundBus',routeFlag:'MTKoutboundRouteFlag',newRoute:'MTKoutboundNewRoute',oldRoute:'MTKoutboundOldRoute'};
  let helper=buildHelper(send,true,false,undefined,true);
  const before='let r=n.hostId==null||n.hostId==="local"?MTKoutboundLocalThreadKey(n.threadId):MTKoutboundRemoteThreadKey(n.threadId),i=t.get(MTKoutboundTaskAtom,r),';
  one(helper,before);helper=helper.replace(before,()=> 'let r=MTKoutboundUseTitle(MTKoutboundThreadAtom,{hostId:n.hostId??"local",threadId:n.threadId}),i=r==null?null:{kind:"local",summary:r.summary},');
  const bindings=`;const MTKoutboundStoreHook=${p.loader}("fo2r").g,MTKoutboundStoreScope=${p.loader}("OWtl").u,MTKoutboundUseTitle=${p.loader}("fo2r")._,MTKoutboundTitleAtom=${p.loader}("Biv6").QR,MTKoutboundThreadAtom=${p.loader}("Biv6").hO,MTKoutboundJsx=${p.jsx},MTKoutboundGeneric=${p.genericRender},MTKoutboundNormalize=${p.normalize},MTKoutboundBus=${p.hostBridge},MTKoutboundRouteFlag=${p.routeFlag},MTKoutboundNewRoute=${p.newRoute},MTKoutboundOldRoute=${p.oldRoute},MTKoutboundTooltip=${p.loader}("uU9h").m,MTKoutboundReact=${p.loader}("PsLZ");function MTKoutboundFormattedText(e){return(0,MTKoutboundJsx.jsx)(${p.loader}("jHtb").J,e)}function MTKoutboundHover(e){const[open,setOpen]=MTKoutboundReact.useState(false);return(0,MTKoutboundJsx.jsxs)(MTKoutboundTooltip.Root,{open,onOpenChange:setOpen,delayDuration:e.delayDuration,interactive:e.interactive,children:[(0,MTKoutboundJsx.jsx)(MTKoutboundTooltip.Trigger,{children:e.children}),(0,MTKoutboundJsx.jsx)(MTKoutboundTooltip.Content,{align:e.align,side:e.side,sideOffset:e.sideOffset,maxWidth:"none",style:{padding:0},children:(0,MTKoutboundJsx.jsx)("div",{style:{maxWidth:e.tooltipMaxWidth},children:e.tooltipContent})})]})};${p.loader}.d(t,{MTKoutboundReceipt:()=>MTKOutboundMessageReceipt});`;
  add(target,[[`{namespace:${p.namespace},render:${p.genericRender},renderAgentActivityIcon:${p.icon},tool:${p.sendTool}}`,`{namespace:${p.namespace},persistentInCollapsedConversation:!0,render:MTKrenderOutboundMessage,renderAgentActivityIcon:${p.icon},standaloneInConversation:!0,tool:${p.sendTool}}`],[null,bindings+helper]]);
 }
 let helpers=conversationHelpers('MTKReceiptBus','MTKOutboundReceiptReact','MTKReceiptJsx','MTKReceiptActions');
 const capture='function MTKoutboundCaptureTurn(e,t,n){for(const i of n??[]){if(i.type!=="dynamic-tool-call"||(i.namespace!=null&&i.namespace!=="codex_app")||i.tool!=="send_message_to_thread"||i.completed!==!0||i.success!==!0)continue;const a=i.arguments;if(a==null||typeof a!=="object"||Array.isArray(a))continue;MTKoutboundRemember({callId:i.callId,contract:"outgoing-message-receipt-v1",prompt:a.prompt,recordedAtMs:Date.now(),sourceThreadId:e,sourceTurnId:t,targetHostId:a.hostId??"local",targetThreadId:a.threadId})}}';
 const view=parse(helpers,{ecmaVersion:'latest'}).body.find(node=>node.id?.name==='MTKOutboundTurnReceipts');
 if(!view)throw Error('Missing outgoing receipt view owner');
 helpers=helpers.slice(0,view.start)+helpers.slice(view.end)+capture+timelineHelpers();
 const sourceTurn='MTKoutboundSourceTurnId(ea,ev,e3)';
 const sourceTurnHelper='function MTKoutboundSourceTurnId(e,t,n){return typeof n==="string"&&n.startsWith(e+"\\0")&&n.length>e.length+1?n.slice(e.length+1):t}';
 const lifecycle=';const MTKoutboundReceipt=n("GGXQ").MTKoutboundReceipt,MTKOutboundReceiptReact=n("PsLZ"),MTKReceiptJsx=n("Kkz8"),MTKReceiptBus=n("TL6G").O,MTKReceiptActions=eS.m;'+helpers+sourceTurnHelper+'n.d(t,{MTKuseOutboundTimeline:()=>MTKuseOutboundTimeline,MTKmergeOutboundTimelineRows:()=>MTKmergeOutboundTimelineRows,MTKisOutboundTaskCall:()=>MTKisOutboundTaskCall});';
 add(o.conversation,[
  ['O=(0,l.c)(444),','O=(0,l.c)(445),'],
  ['O[427]!==G?(e=(0,a.jsx)(ty.w,','O[427]!==G||O[444]!=='+sourceTurn+'?(e=(0,a.jsx)(ty.w,'],
  ['agentActivityIcon:tz,conversationId:ea,item:G}', 'agentActivityIcon:tz,conversationId:ea,item:G,sourceTurnId:'+sourceTurn+',ReceiptLifecycle:MTKOutboundReceiptLifecycle}'],
  ['O[427]=G,O[428]=e','O[427]=G,O[444]='+sourceTurn+',O[428]=e'],[null,lifecycle]]);
 add(o.dynamic,[
  ['c=(0,l.c)(16),{conversationId:u,agentActivityIcon:m,isLeadingSummaryPart:p,item:f,variant:h}=e','c=(0,l.c)(19),{conversationId:u,agentActivityIcon:m,isLeadingSummaryPart:p,item:f,variant:h,sourceTurnId:MTKsourceTurnId,ReceiptLifecycle:MTKReceiptLifecycle}=e'],
  ['c[3]!==x){n=Symbol.for("react.early_return_sentinel");','c[3]!==x||c[16]!==MTKsourceTurnId||c[17]!==MTKReceiptLifecycle||c[18]!==u){n=Symbol.for("react.early_return_sentinel");'],
  ['t=e?.render?.(f,x,m,g)','t=e?.render?.(f,x,m,g,{conversationId:u,turnId:MTKsourceTurnId,ReceiptLifecycle:MTKReceiptLifecycle})'],
  ['c[3]=x,c[4]=t','c[3]=x,c[16]=MTKsourceTurnId,c[17]=MTKReceiptLifecycle,c[18]=u,c[4]=t']]);
 // The turn owns visible sends, independently of collapsible activity children. Native
 // message rows keep their source identity so the final merge uses transcript order.
 add(o.turn,[
  ['nI=void 0!==ta&&ta,nA=', 'nI=void 0!==ta&&ta,MTKoutboundTimeline=MTKuseOutboundTimeline({conversationId:tb,turnId:tO,hostId:t_,historyEntityKey:tE,items:tF.items}),nA='],
  ['let e=nZ?rs:rs.filter(su),n=', 'let e=(nZ?rs:rs.filter(su)).filter(e=>!MTKisOutboundTaskCall(e)),n='],
  ['let i={key:e,...o,...l,node:t', 'let i={key:e,...o,...l,MTKsource:s,node:t'],
  ['let oF=om.slice();', 'let MTKbodyLength=om.length,oF=MTKmergeOutboundTimelineRows(om.slice(),MTKoutboundTimeline);'],
  ['let oN=om.slice(oF.length),','let oN=om.slice(MTKbodyLength),'],
  [null,';const MTKuseOutboundTimeline=n("htbW").MTKuseOutboundTimeline,MTKmergeOutboundTimelineRows=n("htbW").MTKmergeOutboundTimelineRows,MTKisOutboundTaskCall=n("htbW").MTKisOutboundTaskCall;']
 ]);
 const native=mainProcessAsset(root),source=fs.readFileSync(native,'utf8'),logger=mainLoggerOwner(source)[0],anchor=mainMessageAnchor(source);entries.push({file:native,source,pairs:[[logger,mainHelpers('tR')+logger],[anchor,currentMainHandlers()+anchor]]});
 const vectors=entries.flatMap(e=>e.pairs.map(([b,a])=>({green:e.file ? (e.source.includes(mainHelpers('tR')) && e.source.includes(currentMainHandlers())) : count(e.source,a)===1,red:b===null?!e.source.includes(a):count(e.source,b)===1&&!e.source.includes(a)})));
 const applied=vectors.every(x=>x.green);if(!applied&&!vectors.every(x=>x.red)){const failed=entries.flatMap(e=>e.pairs.filter(([b,a])=>count(e.source,a)!==1&&(b===null?e.source.includes(a):count(e.source,b)!==1)).map(([b])=>(e.owner?.id??'native')+': '+b));throw Error('Unknown/partial outgoing module owners: '+failed.join('; '));}
 if(command==='apply'&&!applied)for(const e of entries){let s=e.source;for(const[b,a]of e.pairs)s=b===null?s+a:s.replace(b,()=>a);if(e.owner)writeRendererModule(e.owner,s);else fs.writeFileSync(e.file,s);}
 return{state:applied||command==='apply'?'applied':'needs-apply',targets:[...new Set(entries.map(e=>path.relative(root,e.file??e.owner.file)))]};
}
function count(s,v){return s.split(v).length-1}function one(s,v){if(count(s,v)!==1)throw Error('Upstream changed: outgoing module contract '+v)}
