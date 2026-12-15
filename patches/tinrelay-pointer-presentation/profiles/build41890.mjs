import fs from 'node:fs';import path from 'node:path';import{readRendererModule,writeRendererModule}from '../../../src/renderer-module.mjs';import{mainProcessAsset,mainLoggerOwner,mainMessageAnchor}from '../../../src/main-process-asset.mjs';import{waitOwners41890}from '../../wait-thread-roster/profiles/build41890.mjs';import{mainMessageBinding}from '../main-message-binding.mjs';import{attributionOwner41890}from '../../cross-task-attribution/profiles/build41890.mjs';import{reasoningOwners41890}from '../../reasoning-retention/profiles/build41890.mjs';
export function tinrelayOwners41890(root){return{renderer:attributionOwner41890(root),history:{file:attributionOwner41890(root).file,id:"fw8Z",parameters:["e","t","n"]},turn:reasoningOwners41890(root).turn,activity:{file:path.join(root,"webview/assets/async/984686.ea0aec3ee4.js"),id:"lAsD",parameters:["e","t","n"]},classifiers:waitOwners41890(root).map(o=>({...o,id:'NQNw'}))}}
export function runIncoming41890({root,command,rendererHelpers,patchMain,getConfig}){
 const target=attributionOwner41890(root),main=mainProcessAsset(root),source=readRendererModule(target),native=fs.readFileSync(main,'utf8');
 for(const contract of ['D=n("M2br")',"(0,a.jsx)(D.R,{isFromDot:w,message:f,"])one(source,contract);
 const helper=';const MTKtinrelayReact=n("AVZA"),MTKtinrelayJsx=n("YTz9"),MTKtinrelayBus=n("TL6G").O,MTKtinrelayMessageComponent=D.R;'+rendererHelpers('MTKtinrelayBus',{helperJsx:'MTKtinrelayJsx',messageComponent:'MTKtinrelayMessageComponent'});
 const pairs=[["c=(0,l.c)(25),{label:u,isFromDot:m", "c=(0,l.c)(27),{label:u,isFromDot:m"], ["paletteSourceTitle:MTKsourceTitle,paletteSourceId:MTKsourceId}=e,w=", "paletteSourceTitle:MTKsourceTitle,paletteSourceId:MTKsourceId,messageNode:MTKmessageNode}=e,w="], ["c[6]!==u||c[7]!==A||c[8]!==y?(s=y?", "c[6]!==u||c[7]!==A||c[8]!==y||c[26]!==MTKmessageNode?(s=MTKmessageNode?null:y?"], ["c[6]=u,c[7]=A,c[8]=y,c[9]=s", "c[6]=u,c[7]=A,c[8]=y,c[26]=MTKmessageNode,c[9]=s"], ["c[17]!==b?(r=b?", "c[17]!==b||c[25]!==MTKmessageNode?(r=MTKmessageNode??(b?"], ["threadId:p}):null,c[10]=C,", "threadId:p}):null),c[10]=C,"], ["c[17]=b,c[18]=r", "c[17]=b,c[25]=MTKmessageNode,c[18]=r"], ["(ep,{conversationId:d,label:n,message:f,sentAtMs:h,", "(ep,{conversationId:d,label:n,message:f,messageNode:MTKtinrelayPointerNode(f,h),sentAtMs:h,"]];
 if(command==='check'&&!source.includes('MTKsourceTitle')){
  for(const fragment of ['function th(e){let t,n,s,r,o=(0,l.c)(19),','function ep(e){let t,n,i,s,r,d,c=(0,l.c)(23),','compactActions:v,onLabelClick:y}=e,w='])one(source,fragment);
  mainMessageBinding(native);
  return{state:'needs-apply',client:null,localShip:null,shipResolution:null,targets:[target.file,main].map(f=>path.relative(root,f))};
 }
 const applied=source.includes(helper)&&pairs.every(([,a])=>count(source,a)===1)&&native.includes('function MTKtinrelayInspect(')&&native.includes('case`mtk-tinrelay-pointer-inspect`:');
 if(!applied){if(source.includes('MTKtinrelayPointerNode')||native.includes('function MTKtinrelayInspect('))throw Error('Partial Tinrelay incoming module patch');for(const[b]of pairs)one(source,b);if(command==='apply'){let patched=source;for(const[b,a]of pairs)patched=patched.replace(b,()=>a);const patchedNative=patchMain(native,getConfig());writeRendererModule(target,patched+helper);fs.writeFileSync(main,patchedNative);}}
 return{state:applied||command==='apply'?'applied':'needs-apply',client:null,localShip:null,shipResolution:'runtime-message-and-observer-config',targets:[target.file,main].map(f=>path.relative(root,f))};
}
export function runOutgoing41890({root,command,rendererHelpers,acceptanceParser,patchMain}){
 const o=tinrelayOwners41890(root),entries=[],add=(owner,pairs)=>entries.push({owner,source:readRendererModule(owner),pairs});
 if(command==='check'&&!readRendererModule(o.renderer).includes('function MTKtinrelayPointerNode(')){
  const source=readRendererModule(o.renderer),turn=readRendererModule(o.turn),activity=readRendererModule(o.activity);
  for(const fragment of [source.includes('function MTKOutboundReceiptLifecycle(')?'O=(0,l.c)(457),':'O=(0,l.c)(456),',"(0,a.jsx)(tv.a,{part:t,onCommandToggle:eO,inCommandRun:eU,nestedInActivityGroup:tP,runningExplorationLabel:to,conversationId:er,isReadOnly:eu,item:G,",'hideRawCommand:tY,activityDisclosureScope:e9,toolActivityTurnKey:e8}'])one(source,fragment);
  const history=readRendererModule(o.history);for(const contract of ['n.d(t,{S:()=>N,w:()=>R})','k=n("VWYj")','function N(e){var t;let n,i,s,o,d,c,m,p,f,h=(0,l.c)(38);','outputKey:x,output:t','aggregatedOutput:"",exitCode:y.exitCode'])one(history,contract);
  one(turn,"turnId:A,clientUserMessageId:S");one(activity,'h.G(a.item.item,u)');
  for(const[index,target]of o.classifiers.entries())one(readRendererModule(target),classifier41890(index));
  return{state:'needs-apply',localShip:null,shipResolution:null,targets:[o.renderer.file,o.turn.file,o.activity.file,...o.classifiers.map(x=>x.file),mainProcessAsset(root)].map(f=>path.relative(root,f))};
 }
 const transcript=readRendererModule({file:path.join(root,'webview/assets/async/785732.dc176e03e0.js'),id:'RzUI',parameters:['e','t','n']});
 for(const fragment of ['Q:()=>eN','e:()=>ev','h:()=>e_','let eN=r.A(y.u,','i.current?.setItemDetailsOpen?.(r,!0)','function ev(e,t,n){let i=eT(e,t,n);return r.Q(y.u,'])one(transcript,fragment);
 let helpers=rendererHelpers('MTKtinrelayBus','MTKtinrelayJsx');
 const capture='function MTKtinrelayCaptureTurn(e,t,n,r){for(const i of n??[]){if(i?.type!=="exec")continue;const a=MTKtinrelayOutgoingAcceptance(i);if(a==null)continue;const s=e+"\\0"+t+"\\0"+a.transmission_id;if(r.has(s)||MTKtinrelayOutgoingAnchorState(e).records.has(a.transmission_id))continue;r.add(s);MTKtinrelayBus.dispatchMessage("mtk-tinrelay-outgoing-lookup",{requestId:crypto.randomUUID(),transmissionId:a.transmission_id,senderShip:a.sender_ship,recipientShip:a.recipient_ship,sourceThreadId:e,sourceTurnId:t})}}';
 for(const[before,after]of [
  ['function MTKtinrelayOutgoingTurnPresentations({conversationId:e,turnId:t,turnFinished:MTKturnFinished}){',capture+'function MTKtinrelayOutgoingTurnPresentations({conversationId:e,turnId:t,turnFinished:MTKturnFinished,items:MTKitems}){const MTKseen=MTKtinrelayReact.useRef(new Set);'],
  ['if(r==null)return;let n=e=>a(e.filter(e=>e.sourceTurnId===t));','if(r==null)return;MTKtinrelayCaptureTurn(e,t,MTKitems,MTKseen.current);let n=e=>a(e.filter(e=>e.sourceTurnId===t));'],
  ['},[e,t,r]),MTKtinrelayReact.useEffect','},[e,t,r,MTKitems]),MTKtinrelayReact.useEffect']
 ]){one(helpers,before);helpers=helpers.replace(before,()=>after)}
 const helper=';'+transcriptHelpers41890()+helpers+'n.d(t,{MTKtinrelayCaptureSourceTurn:()=>MTKtinrelayCaptureSourceTurn,MTKtinrelayOutgoingTurnPresentations:()=>MTKtinrelayOutgoingTurnPresentations,MTKtinrelayOutgoingExec:()=>MTKtinrelayOutgoingExec});';
 add(o.renderer,[[null,helper]]);
 const historyOwner='function N(e){var t;let n,i,s,o,d,c,m,p,f,h=(0,l.c)(38);';
 const historyWrapper='function N(e){return "exec"===e.item.type?(0,a.jsx)(k.MTKtinrelayOutgoingExec,{...e,Component:MTKtinrelayNativeHistoryItem,sourceThreadId:e.conversationId,sourceTurnId:typeof e.toolActivityTurnKey==="string"&&e.toolActivityTurnKey.startsWith(e.conversationId+"\\0")?e.toolActivityTurnKey.slice(e.conversationId.length+1):void 0}):(0,a.jsx)(MTKtinrelayNativeHistoryItem,e)}';
 add(o.history,[[historyOwner,historyOwner.replace('function N(', 'function MTKtinrelayNativeHistoryItem(')],[null,historyWrapper]]);
 for(const[index,target]of o.classifiers.entries()){
  const before=classifier41890(index),call=before.slice('case"exec":case"patch":return '.length),
    after='case"exec":return '+call.replace('"groupable"', 'MTKtinrelayOutgoingAcceptance(e)!=null?"standalone":"groupable"')+'case"patch":return '+call;
  add(target,[[before,after],[null,';'+acceptanceParser()]]);
 }
 add(o.activity,[["h.G(a.item.item,u)","MTKtinrelayOutgoingAcceptance(a.item.item)!=null||h.G(a.item.item,u)"],[null,';'+acceptanceParser()]]);
 const finished='!tT&&(E.status==="cancelled"||s_?.completed===!0&&s_?.phase==="final_answer")';
 const activityBoundary='let rE=rx.length,rR=';
 const presentation='rS("mtk-tinrelay-outgoing-turn-presentations",(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(MTKtinrelayCaptureSourceTurn,{conversationId:x,turnId:A,hostId:w,historyEntityKey:_}),(0,s.jsx)(MTKtinrelayOutgoingTurnPresentations,{conversationId:x,turnId:A,turnFinished:'+finished+',items:E.items})]}),{canOwnLatestTurnFollowContent:!1,isResponseContent:!1})';
 add(o.turn,[[activityBoundary,presentation+';'+activityBoundary],[null,';const MTKtinrelayOutgoingTurnPresentations=n("VWYj").MTKtinrelayOutgoingTurnPresentations,MTKtinrelayCaptureSourceTurn=n("VWYj").MTKtinrelayCaptureSourceTurn;']]);
 const main=mainProcessAsset(root),native=fs.readFileSync(main,'utf8');const applied=entries.every(e=>e.pairs.every(([,a])=>count(e.source,a)===1))&&native.includes('function MTKtinrelayStartOutgoingObserver(')&&native.includes('case`mtk-tinrelay-outgoing-lookup`:');
 if(!applied){for(const e of entries){if(e.source.includes('MTKtinrelayOutgoingAcceptance'))throw Error('Partial Tinrelay outgoing modules');for(const[b]of e.pairs)if(b!==null)one(e.source,b);}if(command==='apply'){for(const e of entries){let s=e.source;for(const[b,a]of e.pairs)s=b===null?s+a:s.replace(b,()=>a);writeRendererModule(e.owner,s);}fs.writeFileSync(main,patchMain(native));}}
 return{state:applied||command==='apply'?'applied':'needs-apply',localShip:null,shipResolution:'runtime-observer-config',targets:[...new Set([...entries.map(e=>e.owner.file),main])].map(f=>path.relative(root,f))};
}
function count(s,v){return s.split(v).length-1}function one(s,v){if(count(s,v)!==1)throw Error('Upstream changed: Tinrelay module contract '+v)}

function classifier41890(){return 'case"exec":case"patch":return u(d(e),"groupable");'}

function transcriptHelpers41890(){return String.raw`
const MTKtinrelayTranscript=n("RzUI"),MTKtinrelayTranscriptHooks=n("fo2r"),MTKtinrelayTranscriptScope=n("OWtl").u;
function MTKtinrelayTranscriptCommand(e){if(e==null||e.type!=="commandExecution"||typeof e.command!=="string"||!/(?:^|[\s/"'])tinrelay(?:\s|$)/.test(e.command))return null;return{type:"exec",callId:e.id,executionStatus:e.status,output:{exitCode:e.exitCode,aggregatedOutput:e.aggregatedOutput}}}
const MTKtinrelayTranscriptCommands=MTKtinrelayTranscript.e(e=>e==="commandExecution",MTKtinrelayTranscriptCommand);
function MTKtinrelayCaptureSourceTurn({conversationId:e,turnId:t,hostId:r="local",historyEntityKey:i}){
 const a=MTKtinrelayTranscriptHooks.g(MTKtinrelayTranscriptScope),s=i==null?null:{hostId:r,threadId:e,entityKey:i},o=MTKtinrelayTranscriptHooks._(MTKtinrelayTranscriptCommands,s),l=MTKtinrelayReact.useRef(new Set),c=(o??[]).filter(e=>e!=null&&e.executionStatus!=="inProgress").map(e=>e.callId),d=JSON.stringify(c);
 MTKtinrelayReact.useEffect(()=>{if(s==null||!c.length)return;return a.watch(({get})=>{for(const itemId of c)get(MTKtinrelayTranscript.Q,{...s,itemId})})},[a,e,r,i,d]);
 MTKtinrelayReact.useEffect(()=>{MTKtinrelayCaptureTurn(e,t,o,l.current)},[e,t,o]);return null
}
`;}
