import fs from 'node:fs';import path from 'node:path';import{readRendererModule,writeRendererModule}from '../../../src/renderer-module.mjs';import{mainProcessAsset,mainLoggerOwner,mainMessageAnchor}from '../../../src/main-process-asset.mjs';import{waitOwners33981}from '../../wait-thread-roster/profiles/build33981.mjs';import{mainMessageBinding}from '../main-message-binding.mjs';import{attributionOwner33981}from '../../cross-task-attribution/profiles/build33981.mjs';import{reasoningOwners33981}from '../../reasoning-retention/profiles/build33981.mjs';
export function tinrelayOwners33981(root){return{renderer:attributionOwner33981(root),history:{file:attributionOwner33981(root).file,id:"fw8Z",parameters:["e","t","n"]},turn:reasoningOwners33981(root).turn,activity:{file:path.join(root,"webview/assets/async/407859.53f2d155f9.js"),id:"lAsD",parameters:["e","t","n"]},classifiers:waitOwners33981(root).map(o=>({...o,id:'NQNw'}))}}
export function runIncoming33981({root,command,rendererHelpers,patchMain,getConfig}){
 const target=attributionOwner33981(root),main=mainProcessAsset(root),source=readRendererModule(target),native=fs.readFileSync(main,'utf8');
 for(const contract of ['R=n("M2br")',"(0,a.jsx)(R.R,{alignment:y,accentColor:u,message:p,"])one(source,contract);
 const helper=';const MTKtinrelayReact=n("zd8w"),MTKtinrelayJsx=n("ABep"),MTKtinrelayBus=n("TL6G").O1,MTKtinrelayMessageComponent=R.R;'+rendererHelpers('MTKtinrelayBus',{helperJsx:'MTKtinrelayJsx',messageComponent:'MTKtinrelayMessageComponent'});
 const pairs=[["o=(0,l.c)(23),{label:c,alignment:d", "o=(0,l.c)(25),{label:c,alignment:d"], ["paletteSourceTitle:MTKsourceTitle,paletteSourceId:MTKsourceId}=e,y=", "paletteSourceTitle:MTKsourceTitle,paletteSourceId:MTKsourceId,messageNode:MTKmessageNode}=e,y="], ["o[4]!==c||o[5]!==v?(i=v?", "o[4]!==c||o[5]!==v||o[24]!==MTKmessageNode?(i=MTKmessageNode?null:v?"], ["o[4]=c,o[5]=v,o[6]=i", "o[4]=c,o[5]=v,o[24]=MTKmessageNode,o[6]=i"], ["o[15]!==b?(s=b?", "o[15]!==b||o[23]!==MTKmessageNode?(s=MTKmessageNode??(b?"], ["threadId:m}):null,o[7]=u,", "threadId:m}):null),o[7]=u,"], ["o[15]=b,o[16]=s", "o[15]=b,o[23]=MTKmessageNode,o[16]=s"], ["(ee,{conversationId:r,label:t,message:h,sentAtMs:f,", "(ee,{conversationId:r,label:t,message:h,messageNode:MTKtinrelayPointerNode(h,f),sentAtMs:f,"]];
 if(command==='check'&&!source.includes('MTKsourceTitle')){
  for(const fragment of ['function e5(e){let t,n,i,s=(0,l.c)(16),','function ee(e){let t,n,i,s,r,o=(0,l.c)(21),','compactActions:x,onLabelClick:v}=e,y='])one(source,fragment);
  mainMessageBinding(native);
  return{state:'needs-apply',client:null,localShip:null,shipResolution:null,targets:[target.file,main].map(f=>path.relative(root,f))};
 }
 const applied=source.includes(helper)&&pairs.every(([,a])=>count(source,a)===1)&&native.includes('function MTKtinrelayInspect(')&&native.includes('case`mtk-tinrelay-pointer-inspect`:');
 if(!applied){if(source.includes('MTKtinrelayPointerNode')||native.includes('function MTKtinrelayInspect('))throw Error('Partial Tinrelay incoming module patch');for(const[b]of pairs)one(source,b);if(command==='apply'){let patched=source;for(const[b,a]of pairs)patched=patched.replace(b,()=>a);const patchedNative=patchMain(native,getConfig());writeRendererModule(target,patched+helper);fs.writeFileSync(main,patchedNative);}}
 return{state:applied||command==='apply'?'applied':'needs-apply',client:null,localShip:null,shipResolution:'runtime-message-and-observer-config',targets:[target.file,main].map(f=>path.relative(root,f))};
}
export function runOutgoing33981({root,command,rendererHelpers,acceptanceParser,patchMain}){
 const o=tinrelayOwners33981(root),entries=[],add=(owner,pairs)=>entries.push({owner,source:readRendererModule(owner),pairs});
 if(command==='check'&&!readRendererModule(o.renderer).includes('function MTKtinrelayPointerNode(')){
  const source=readRendererModule(o.renderer),turn=readRendererModule(o.turn),activity=readRendererModule(o.activity);
  for(const fragment of [source.includes('function MTKOutboundTurnReceipts(')?'B=(0,l.c)(451),':'B=(0,l.c)(450),',"(0,a.jsx)(e4.a,{nestedInActivityGroup:tk,conversationId:es,isReadOnly:ec,item:G,",'hideRawCommand:tK,activityDisclosureScope:e2,toolActivityTurnKey:e1}'])one(source,fragment);
  const history=readRendererModule(o.history);for(const contract of ['n.d(t,{SY:()=>k,wZ:()=>N})','A=n("TFbU")','function k(e){var t;let n,i,r,o,c,d,u,m,p,h=(0,l.c)(38);','outputKey:x,output:n','aggregatedOutput:"",exitCode:k.exitCode'])one(history,contract);
  one(turn,"turnId:tI,clientUserMessageId:t_");one(activity,'(0,h.Gx)(a.item.item,u)');
  for(const[index,target]of o.classifiers.entries())one(readRendererModule(target),classifier33981(index));
  return{state:'needs-apply',localShip:null,shipResolution:null,targets:[o.renderer.file,o.turn.file,o.activity.file,...o.classifiers.map(x=>x.file),mainProcessAsset(root)].map(f=>path.relative(root,f))};
 }
 const transcript=readRendererModule({file:path.join(root,'webview/assets/async/710843.f4148803f3.js'),id:'vdpW',parameters:['e','t','n']});
 for(const fragment of ['bn:()=>eA','ez:()=>em','hm:()=>eh','function eA(e,t){','n.current?.setItemDetailsOpen?.(t,!0)','return i.map(n=>{'])one(transcript,fragment);
 let helpers=rendererHelpers('MTKtinrelayBus','MTKtinrelayJsx');
 const capture='function MTKtinrelayCaptureTurn(e,t,n,r){for(const i of n??[]){if(i?.type!=="exec")continue;const a=MTKtinrelayOutgoingAcceptance(i);if(a==null)continue;const s=e+"\\0"+t+"\\0"+a.transmission_id;if(r.has(s)||MTKtinrelayOutgoingAnchorState(e).records.has(a.transmission_id))continue;r.add(s);MTKtinrelayBus.dispatchMessage("mtk-tinrelay-outgoing-lookup",{requestId:crypto.randomUUID(),transmissionId:a.transmission_id,senderShip:a.sender_ship,recipientShip:a.recipient_ship,sourceThreadId:e,sourceTurnId:t})}}';
 for(const[before,after]of [
  ['function MTKtinrelayOutgoingTurnPresentations({conversationId:e,turnId:t,turnFinished:MTKturnFinished}){',capture+'function MTKtinrelayOutgoingTurnPresentations({conversationId:e,turnId:t,turnFinished:MTKturnFinished,items:MTKitems}){const MTKseen=MTKtinrelayReact.useRef(new Set);'],
  ['if(r==null)return;let n=e=>a(e.filter(e=>e.sourceTurnId===t));','if(r==null)return;MTKtinrelayCaptureTurn(e,t,MTKitems,MTKseen.current);let n=e=>a(e.filter(e=>e.sourceTurnId===t));'],
  ['},[e,t,r]),MTKtinrelayReact.useEffect','},[e,t,r,MTKitems]),MTKtinrelayReact.useEffect']
 ]){one(helpers,before);helpers=helpers.replace(before,()=>after)}
 const helper=';'+transcriptHelpers33981()+helpers+'n.d(t,{MTKtinrelayCaptureSourceTurn:()=>MTKtinrelayCaptureSourceTurn,MTKtinrelayOutgoingTurnPresentations:()=>MTKtinrelayOutgoingTurnPresentations,MTKtinrelayOutgoingExec:()=>MTKtinrelayOutgoingExec});';
 add(o.renderer,[[null,helper]]);
 const historyOwner='function k(e){var t;let n,i,r,o,c,d,u,m,p,h=(0,l.c)(38);';
 const historyWrapper='function k(e){return "exec"===e.item.type?(0,a.jsx)(A.MTKtinrelayOutgoingExec,{...e,Component:MTKtinrelayNativeHistoryItem,sourceThreadId:e.conversationId,sourceTurnId:typeof e.toolActivityTurnKey==="string"&&e.toolActivityTurnKey.startsWith(e.conversationId+"\\0")?e.toolActivityTurnKey.slice(e.conversationId.length+1):void 0}):(0,a.jsx)(MTKtinrelayNativeHistoryItem,e)}';
 add(o.history,[[historyOwner,historyOwner.replace('function k(', 'function MTKtinrelayNativeHistoryItem(')],[null,historyWrapper]]);
 for(const[index,target]of o.classifiers.entries()){
  const before=classifier33981(index),call=before.slice('case"exec":case"patch":return '.length),
    after='case"exec":return '+call.replace('"groupable"', 'MTKtinrelayOutgoingAcceptance(e)!=null?"standalone":"groupable"')+'case"patch":return '+call;
  add(target,[[before,after],[null,';'+acceptanceParser()]]);
 }
 add(o.activity,[["(0,h.Gx)(a.item.item,u)","MTKtinrelayOutgoingAcceptance(a.item.item)!=null||(0,h.Gx)(a.item.item,u)"],[null,';'+acceptanceParser()]]);
 const finished='!sC&&(tb.status==="cancelled"||lM?.phase==="final_answer")';
 const activityBoundary='let oM=ov.length;';
 const presentation='oL("mtk-tinrelay-outgoing-turn-presentations",(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(MTKtinrelayCaptureSourceTurn,{conversationId:ty,turnId:tI,hostId:tv,historyEntityKey:tC}),(0,s.jsx)(MTKtinrelayOutgoingTurnPresentations,{conversationId:ty,turnId:tI,turnFinished:'+finished+',items:tb.items})]}),{canOwnLatestTurnFollowContent:!1,isResponseContent:!1})';
 add(o.turn,[[activityBoundary,presentation+';'+activityBoundary],[null,';const MTKtinrelayOutgoingTurnPresentations=n("TFbU").MTKtinrelayOutgoingTurnPresentations,MTKtinrelayCaptureSourceTurn=n("TFbU").MTKtinrelayCaptureSourceTurn;']]);
 const main=mainProcessAsset(root),native=fs.readFileSync(main,'utf8');const applied=entries.every(e=>e.pairs.every(([,a])=>count(e.source,a)===1))&&native.includes('function MTKtinrelayStartOutgoingObserver(')&&native.includes('case`mtk-tinrelay-outgoing-lookup`:');
 if(!applied){for(const e of entries){if(e.source.includes('MTKtinrelayOutgoingAcceptance'))throw Error('Partial Tinrelay outgoing modules');for(const[b]of e.pairs)if(b!==null)one(e.source,b);}if(command==='apply'){for(const e of entries){let s=e.source;for(const[b,a]of e.pairs)s=b===null?s+a:s.replace(b,()=>a);writeRendererModule(e.owner,s);}fs.writeFileSync(main,patchMain(native));}}
 return{state:applied||command==='apply'?'applied':'needs-apply',localShip:null,shipResolution:'runtime-observer-config',targets:[...new Set([...entries.map(e=>e.owner.file),main])].map(f=>path.relative(root,f))};
}
function count(s,v){return s.split(v).length-1}function one(s,v){if(count(s,v)!==1)throw Error('Upstream changed: Tinrelay module contract '+v)}

function classifier33981(){return 'case"exec":case"patch":return c(u(e),"groupable");'}

function transcriptHelpers33981(){return String.raw`
const MTKtinrelayTranscript=n("vdpW"),MTKtinrelayTranscriptHooks=n("Q840"),MTKtinrelayTranscriptScope=n("OWtl").u;
function MTKtinrelayTranscriptCommand(e){if(e==null||e.type!=="commandExecution"||typeof e.command!=="string"||!/(?:^|[\s/"'])tinrelay(?:\s|$)/.test(e.command))return null;return{type:"exec",callId:e.id,executionStatus:e.status,output:{exitCode:e.exitCode,aggregatedOutput:e.aggregatedOutput}}}
const MTKtinrelayTranscriptCommands=MTKtinrelayTranscript.ez(e=>e==="commandExecution",MTKtinrelayTranscriptCommand);
function MTKtinrelayCaptureSourceTurn({conversationId:e,turnId:t,hostId:r="local",historyEntityKey:i}){
 const a=MTKtinrelayTranscriptHooks.gh(MTKtinrelayTranscriptScope),s=i==null?null:{hostId:r,threadId:e,entityKey:i},o=MTKtinrelayTranscriptHooks._U(MTKtinrelayTranscriptCommands,s),l=MTKtinrelayReact.useRef(new Set),c=(o??[]).filter(e=>e!=null&&e.executionStatus!=="inProgress").map(e=>e.callId),d=JSON.stringify(c);
 MTKtinrelayReact.useEffect(()=>{if(s==null)return;const e=c.map(e=>MTKtinrelayTranscript.bn(a,{...s,itemId:e}));return()=>{for(const t of e)t()}},[a,e,r,i,d]);
 MTKtinrelayReact.useEffect(()=>{MTKtinrelayCaptureTurn(e,t,o,l.current)},[e,t,o]);return null
}
`;}
