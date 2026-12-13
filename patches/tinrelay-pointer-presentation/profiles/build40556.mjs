import fs from 'node:fs';import path from 'node:path';import{readRendererModule,writeRendererModule}from '../../../src/renderer-module.mjs';import{mainProcessAsset,mainLoggerOwner,mainMessageAnchor}from '../../../src/main-process-asset.mjs';import{waitOwners40556}from '../../wait-thread-roster/profiles/build40556.mjs';import{mainMessageBinding}from '../main-message-binding.mjs';import{attributionOwner40556}from '../../cross-task-attribution/profiles/build40556.mjs';import{reasoningOwners40556}from '../../reasoning-retention/profiles/build40556.mjs';
export function tinrelayOwners40556(root){return{renderer:attributionOwner40556(root),history:{file:attributionOwner40556(root).file,id:"fw8Z",parameters:["e","t","n"]},turn:reasoningOwners40556(root).turn,activity:{file:path.join(root,"webview/assets/async/210371.ee4247913a.js"),id:"lAsD",parameters:["e","t","n"]},classifiers:waitOwners40556(root).map(o=>({...o,id:'NQNw'}))}}
export function runIncoming40556({root,command,rendererHelpers,patchMain,getConfig}){
 const target=attributionOwner40556(root),main=mainProcessAsset(root),source=readRendererModule(target),native=fs.readFileSync(main,'utf8');
 for(const contract of ['E=n("M2br")',"(0,l.jsx)(E.R,{alignment:w,accentColor:m,message:f,"])one(source,contract);
 const helper=';const MTKtinrelayReact=n("AApV"),MTKtinrelayJsx=n("alUj"),MTKtinrelayBus=n("TL6G").O1,MTKtinrelayMessageComponent=E.R;'+rendererHelpers('MTKtinrelayBus',{helperJsx:'MTKtinrelayJsx',messageComponent:'MTKtinrelayMessageComponent'});
 const pairs=[["c=(0,a.c)(23),{label:d,alignment:u", "c=(0,a.c)(25),{label:d,alignment:u"], ["paletteSourceTitle:MTKsourceTitle,paletteSourceId:MTKsourceId}=e,w=", "paletteSourceTitle:MTKsourceTitle,paletteSourceId:MTKsourceId,messageNode:MTKmessageNode}=e,w="], ["c[4]!==d||c[5]!==y?(i=y?", "c[4]!==d||c[5]!==y||c[24]!==MTKmessageNode?(i=MTKmessageNode?null:y?"], ["c[4]=d,c[5]=y,c[6]=i", "c[4]=d,c[5]=y,c[24]=MTKmessageNode,c[6]=i"], ["c[15]!==j?(s=j?", "c[15]!==j||c[23]!==MTKmessageNode?(s=MTKmessageNode??(j?"], ["threadId:p}):null,c[7]=m,", "threadId:p}):null),c[7]=m,"], ["c[15]=j,c[16]=s", "c[15]=j,c[23]=MTKmessageNode,c[16]=s"], ["(ea,{conversationId:c,label:n,message:f,sentAtMs:g,", "(ea,{conversationId:c,label:n,message:f,messageNode:MTKtinrelayPointerNode(f,g),sentAtMs:g,"]];
 if(command==='check'&&!source.includes('MTKsourceTitle')){
  for(const fragment of ['function ti(e){let t,n,s,r,o=(0,a.c)(19),','function ea(e){let t,n,i,s,r,c=(0,a.c)(21),','compactActions:v,onLabelClick:y}=e,w='])one(source,fragment);
  mainMessageBinding(native);
  return{state:'needs-apply',client:null,localShip:null,shipResolution:null,targets:[target.file,main].map(f=>path.relative(root,f))};
 }
 const applied=source.includes(helper)&&pairs.every(([,a])=>count(source,a)===1)&&native.includes('function MTKtinrelayInspect(')&&native.includes('case`mtk-tinrelay-pointer-inspect`:');
 if(!applied){if(source.includes('MTKtinrelayPointerNode')||native.includes('function MTKtinrelayInspect('))throw Error('Partial Tinrelay incoming module patch');for(const[b]of pairs)one(source,b);if(command==='apply'){let patched=source;for(const[b,a]of pairs)patched=patched.replace(b,()=>a);const patchedNative=patchMain(native,getConfig());writeRendererModule(target,patched+helper);fs.writeFileSync(main,patchedNative);}}
 return{state:applied||command==='apply'?'applied':'needs-apply',client:null,localShip:null,shipResolution:'runtime-message-and-observer-config',targets:[target.file,main].map(f=>path.relative(root,f))};
}
export function runOutgoing40556({root,command,rendererHelpers,acceptanceParser,patchMain}){
 const o=tinrelayOwners40556(root),entries=[],add=(owner,pairs)=>entries.push({owner,source:readRendererModule(owner),pairs});
 if(command==='check'&&!readRendererModule(o.renderer).includes('function MTKtinrelayPointerNode(')){
  const source=readRendererModule(o.renderer),turn=readRendererModule(o.turn),activity=readRendererModule(o.activity);
  for(const fragment of [source.includes('function MTKOutboundReceiptLifecycle(')?'W=(0,a.c)(470),':'W=(0,a.c)(469),',"(0,l.jsx)(to.a,{part:n,onCommandToggle:eO,nestedInActivityGroup:tS,runningExplorationLabel:tn,conversationId:es,isReadOnly:ec,item:B,",'hideRawCommand:tB,activityDisclosureScope:e4,toolActivityTurnKey:e5}'])one(source,fragment);
  const history=readRendererModule(o.history);for(const contract of ['n.d(t,{SY:()=>M,wZ:()=>_})','C=n("YUQj")','function M(e){var t;let n,i,s,o,c,d,u,m,p,f=(0,a.c)(38);','outputKey:v,output:n','aggregatedOutput:"",exitCode:M.exitCode'])one(history,contract);
  one(turn,"turnId:A,clientUserMessageId:C");one(activity,'(0,h.Gx)(l.item.item,u)');
  for(const[index,target]of o.classifiers.entries())one(readRendererModule(target),classifier40556(index));
  return{state:'needs-apply',localShip:null,shipResolution:null,targets:[o.renderer.file,o.turn.file,o.activity.file,...o.classifiers.map(x=>x.file),mainProcessAsset(root)].map(f=>path.relative(root,f))};
 }
 const transcript=readRendererModule({file:path.join(root,'webview/assets/async/448563.52dbe3f1e8.js'),id:'RzUI',parameters:['e','t','n']});
 for(const fragment of ['bn:()=>eC','ez:()=>eh','hm:()=>ec','function eC(e,t){','n.current?.setItemDetailsOpen?.(t,!0)','function eh(e,t,n){let i=eg(e,t,n);return(0,r.Q8)(v.u,'])one(transcript,fragment);
 let helpers=rendererHelpers('MTKtinrelayBus','MTKtinrelayJsx');
 const capture='function MTKtinrelayCaptureTurn(e,t,n,r){for(const i of n??[]){if(i?.type!=="exec")continue;const a=MTKtinrelayOutgoingAcceptance(i);if(a==null)continue;const s=e+"\\0"+t+"\\0"+a.transmission_id;if(r.has(s)||MTKtinrelayOutgoingAnchorState(e).records.has(a.transmission_id))continue;r.add(s);MTKtinrelayBus.dispatchMessage("mtk-tinrelay-outgoing-lookup",{requestId:crypto.randomUUID(),transmissionId:a.transmission_id,senderShip:a.sender_ship,recipientShip:a.recipient_ship,sourceThreadId:e,sourceTurnId:t})}}';
 for(const[before,after]of [
  ['function MTKtinrelayOutgoingTurnPresentations({conversationId:e,turnId:t,turnFinished:MTKturnFinished}){',capture+'function MTKtinrelayOutgoingTurnPresentations({conversationId:e,turnId:t,turnFinished:MTKturnFinished,items:MTKitems}){const MTKseen=MTKtinrelayReact.useRef(new Set);'],
  ['if(r==null)return;let n=e=>a(e.filter(e=>e.sourceTurnId===t));','if(r==null)return;MTKtinrelayCaptureTurn(e,t,MTKitems,MTKseen.current);let n=e=>a(e.filter(e=>e.sourceTurnId===t));'],
  ['},[e,t,r]),MTKtinrelayReact.useEffect','},[e,t,r,MTKitems]),MTKtinrelayReact.useEffect']
 ]){one(helpers,before);helpers=helpers.replace(before,()=>after)}
 const helper=';'+transcriptHelpers40556()+helpers+'n.d(t,{MTKtinrelayCaptureSourceTurn:()=>MTKtinrelayCaptureSourceTurn,MTKtinrelayOutgoingTurnPresentations:()=>MTKtinrelayOutgoingTurnPresentations,MTKtinrelayOutgoingExec:()=>MTKtinrelayOutgoingExec});';
 add(o.renderer,[[null,helper]]);
 const historyOwner='function M(e){var t;let n,i,s,o,c,d,u,m,p,f=(0,a.c)(38);';
 const historyWrapper='function M(e){return "exec"===e.item.type?(0,l.jsx)(C.MTKtinrelayOutgoingExec,{...e,Component:MTKtinrelayNativeHistoryItem,sourceThreadId:e.conversationId,sourceTurnId:typeof e.toolActivityTurnKey==="string"&&e.toolActivityTurnKey.startsWith(e.conversationId+"\\0")?e.toolActivityTurnKey.slice(e.conversationId.length+1):void 0}):(0,l.jsx)(MTKtinrelayNativeHistoryItem,e)}';
 add(o.history,[[historyOwner,historyOwner.replace('function M(', 'function MTKtinrelayNativeHistoryItem(')],[null,historyWrapper]]);
 for(const[index,target]of o.classifiers.entries()){
  const before=classifier40556(index),call=before.slice('case"exec":case"patch":return '.length),
    after='case"exec":return '+call.replace('"groupable"', 'MTKtinrelayOutgoingAcceptance(e)!=null?"standalone":"groupable"')+'case"patch":return '+call;
  add(target,[[before,after],[null,';'+acceptanceParser()]]);
 }
 add(o.activity,[["(0,h.Gx)(l.item.item,u)","MTKtinrelayOutgoingAcceptance(l.item.item)!=null||(0,h.Gx)(l.item.item,u)"],[null,';'+acceptanceParser()]]);
 const finished='!tT&&(M.status==="cancelled"||lv?.completed===!0&&lv?.phase==="final_answer")';
 const activityBoundary='let rI=rc.length,rx=';
 const presentation='ry("mtk-tinrelay-outgoing-turn-presentations",(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(MTKtinrelayCaptureSourceTurn,{conversationId:I,turnId:A,hostId:x,historyEntityKey:b}),(0,l.jsx)(MTKtinrelayOutgoingTurnPresentations,{conversationId:I,turnId:A,turnFinished:'+finished+',items:M.items})]}),{canOwnLatestTurnFollowContent:!1,isResponseContent:!1})';
 add(o.turn,[[activityBoundary,presentation+';'+activityBoundary],[null,';const MTKtinrelayOutgoingTurnPresentations=n("YUQj").MTKtinrelayOutgoingTurnPresentations,MTKtinrelayCaptureSourceTurn=n("YUQj").MTKtinrelayCaptureSourceTurn;']]);
 const main=mainProcessAsset(root),native=fs.readFileSync(main,'utf8');const applied=entries.every(e=>e.pairs.every(([,a])=>count(e.source,a)===1))&&native.includes('function MTKtinrelayStartOutgoingObserver(')&&native.includes('case`mtk-tinrelay-outgoing-lookup`:');
 if(!applied){for(const e of entries){if(e.source.includes('MTKtinrelayOutgoingAcceptance'))throw Error('Partial Tinrelay outgoing modules');for(const[b]of e.pairs)if(b!==null)one(e.source,b);}if(command==='apply'){for(const e of entries){let s=e.source;for(const[b,a]of e.pairs)s=b===null?s+a:s.replace(b,()=>a);writeRendererModule(e.owner,s);}fs.writeFileSync(main,patchMain(native));}}
 return{state:applied||command==='apply'?'applied':'needs-apply',localShip:null,shipResolution:'runtime-observer-config',targets:[...new Set([...entries.map(e=>e.owner.file),main])].map(f=>path.relative(root,f))};
}
function count(s,v){return s.split(v).length-1}function one(s,v){if(count(s,v)!==1)throw Error('Upstream changed: Tinrelay module contract '+v)}

function classifier40556(){return 'case"exec":case"patch":return u(d(e),"groupable");'}

function transcriptHelpers40556(){return String.raw`
const MTKtinrelayTranscript=n("RzUI"),MTKtinrelayTranscriptHooks=n("fo2r"),MTKtinrelayTranscriptScope=n("OWtl").u;
function MTKtinrelayTranscriptCommand(e){if(e==null||e.type!=="commandExecution"||typeof e.command!=="string"||!/(?:^|[\s/"'])tinrelay(?:\s|$)/.test(e.command))return null;return{type:"exec",callId:e.id,executionStatus:e.status,output:{exitCode:e.exitCode,aggregatedOutput:e.aggregatedOutput}}}
const MTKtinrelayTranscriptCommands=MTKtinrelayTranscript.ez(e=>e==="commandExecution",MTKtinrelayTranscriptCommand);
function MTKtinrelayCaptureSourceTurn({conversationId:e,turnId:t,hostId:r="local",historyEntityKey:i}){
 const a=MTKtinrelayTranscriptHooks.gh(MTKtinrelayTranscriptScope),s=i==null?null:{hostId:r,threadId:e,entityKey:i},o=MTKtinrelayTranscriptHooks._U(MTKtinrelayTranscriptCommands,s),l=MTKtinrelayReact.useRef(new Set),c=(o??[]).filter(e=>e!=null&&e.executionStatus!=="inProgress").map(e=>e.callId),d=JSON.stringify(c);
 MTKtinrelayReact.useEffect(()=>{if(s==null)return;const e=c.map(e=>MTKtinrelayTranscript.bn(a,{...s,itemId:e}));return()=>{for(const t of e)t()}},[a,e,r,i,d]);
 MTKtinrelayReact.useEffect(()=>{MTKtinrelayCaptureTurn(e,t,o,l.current)},[e,t,o]);return null
}
`;}
