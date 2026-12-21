import fs from 'node:fs';import path from 'node:path';import{readRendererModule,writeRendererModule}from '../../../src/renderer-module.mjs';import{mainProcessAsset,mainLoggerOwner,mainMessageAnchor}from '../../../src/main-process-asset.mjs';import{waitOwners46709}from '../../wait-thread-roster/profiles/build46709.mjs';import{mainMessageBinding}from '../main-message-binding.mjs';import{attributionOwner46709}from '../../cross-task-attribution/profiles/build46709.mjs';import{reasoningOwners46709}from '../../reasoning-retention/profiles/build46709.mjs';
export function tinrelayOwners46709(root){return{renderer:attributionOwner46709(root),history:{file:attributionOwner46709(root).file,id:"fw8Z",parameters:["e","t","n"]},turn:reasoningOwners46709(root).turn,classifiers:waitOwners46709(root).map(o=>({...o,id:'NQNw'}))}}
export function runIncoming46709({root,command,rendererHelpers,patchMain,getConfig}){
 const target=attributionOwner46709(root),main=mainProcessAsset(root),source=readRendererModule(target),native=fs.readFileSync(main,'utf8');
 for(const contract of ['E=n("M2br")',"(0,a.jsx)(E.R,{isFromDot:y,message:f,"])one(source,contract);
 const helper=';const MTKtinrelayReact=n("PsLZ"),MTKtinrelayJsx=n("Kkz8"),MTKtinrelayBus=n("TL6G").O,MTKtinrelayMessageComponent=E.R;'+rendererHelpers('MTKtinrelayBus',{helperJsx:'MTKtinrelayJsx',messageComponent:'MTKtinrelayMessageComponent'});
 const pairs=[
 ['c=(0,l.c)(24),{label:u,isFromDot:m','c=(0,l.c)(26),{label:u,isFromDot:m'],
 ['paletteSourceTitle:MTKsourceTitle,paletteSourceId:MTKsourceId}=e,y=','paletteSourceTitle:MTKsourceTitle,paletteSourceId:MTKsourceId,messageNode:MTKmessageNode}=e,y='],
 ['c[8]!==v?(s=v?', 'c[8]!==v||c[24]!==MTKmessageNode?(s=MTKmessageNode?null:v?'],
 ['c[8]=v,c[9]=s','c[8]=v,c[24]=MTKmessageNode,c[9]=s'],
 ['c[16]!==w?(r=w?', 'c[16]!==w||c[25]!==MTKmessageNode?(r=MTKmessageNode??(w?'],
 ['threadId:p}):null,c[10]=p,','threadId:p}):null),c[10]=p,'],
 ['c[16]=w,c[17]=r','c[16]=w,c[25]=MTKmessageNode,c[17]=r'],
 ['(ec,{...t,label:d,','(ec,{...t,messageNode:MTKtinrelayPointerNode(t.message,t.sentAtMs),label:d,']
 ];
 if(command==='check'&&!source.includes('MTKsourceTitle')){
  for(const fragment of ['function tx(e){let t,n,s,r,o,d,c,p,f=(0,l.c)(19);','function ec(e){let t,n,i,s,r,d,c=(0,l.c)(22),','hostId:x,onLabelClick:v}=e,y='])one(source,fragment);
  mainMessageBinding(native);
  return{state:'needs-apply',client:null,localShip:null,shipResolution:null,targets:[target.file,main].map(f=>path.relative(root,f))};
 }
 const applied=source.includes(helper)&&pairs.every(([,a])=>count(source,a)===1)&&native.includes('function MTKtinrelayInspect(')&&native.includes('case`mtk-tinrelay-pointer-inspect`:');
 if(!applied){if(source.includes('MTKtinrelayPointerNode')||native.includes('function MTKtinrelayInspect('))throw Error('Partial Tinrelay incoming module patch');for(const[b]of pairs)one(source,b);if(command==='apply'){let patched=source;for(const[b,a]of pairs)patched=patched.replace(b,()=>a);const patchedNative=patchMain(native,getConfig());writeRendererModule(target,patched+helper);fs.writeFileSync(main,patchedNative);}}
 return{state:applied||command==='apply'?'applied':'needs-apply',client:null,localShip:null,shipResolution:'runtime-message-and-observer-config',targets:[target.file,main].map(f=>path.relative(root,f))};
}
// Codex projects completed activity before the renderer can request its stdout.
// Keep only the send's slot. The normal detail reader, receipt and observer
// checks still own the output and decide whether a card can be shown.
const commandRole='case"commandExecution":return"inProgress"===e.status?"keep":"work";case"userInputResponse":';
const retainedRole=commandRole.replace('?"keep"',String.raw`||"completed"===e.status&&e.exitCode===0&&typeof e.command==="string"&&/(?:^|[\s/"'])tinrelay\s+(?:--ship\s+\S+\s+)?send\s/.test(e.command)?"keep"`);
function projectionOwners(root){
 return [mainProcessAsset(root),path.join(root,'.vite/build/app-server-host.js'),
  path.join(root,'webview/assets/async/749749.6870f08d49.js')].map(file=>{
  const source=fs.readFileSync(file,'utf8');
  const before=count(source,commandRole),after=count(source,retainedRole);
  if(before+after!==1)throw Error('Unknown or duplicate completed command projection in '+file);
  return {file,source,applied:after===1};
 });
}

export function runOutgoing46709({root,command,rendererHelpers,acceptanceParser,patchMain}){
 const projections=projectionOwners(root);
 const o=tinrelayOwners46709(root),entries=[],add=(owner,pairs)=>entries.push({owner,source:readRendererModule(owner),pairs});
 if(command==='check'&&!readRendererModule(o.renderer).includes('function MTKtinrelayPointerNode(')){
  if(projections.some(p=>p.applied))throw Error('Partial Tinrelay command projection');
  const source=readRendererModule(o.renderer),turn=readRendererModule(o.turn);
  for(const fragment of ['(0,a.jsx)(tw.a,{part:t,onCommandToggle:eO,inCommandRun:eD,nestedInActivityGroup:tj,runningExplorationLabel:tl,conversationId:ea,isReadOnly:er,item:G,','activityDisclosureScope:e4,toolActivityTurnKey:e3}'])one(source,fragment);
  const history=readRendererModule(o.history);for(const contract of ['n.d(t,{S:()=>N,w:()=>T})','M=n("htbW")','function N(e){var t;let n,i,s,o,d,c,m,p,f,h=(0,l.c)(38);','outputKey:x,output:t','aggregatedOutput:"",exitCode:y.exitCode'])one(history,contract);
  one(turn,"turnId:tO,clientUserMessageId:tD");one(turn,'lo&&er.C(s)){oO(s,"keep",t);continue}');
  for(const[index,target]of o.classifiers.entries())one(readRendererModule(target),classifier46709(index));
  return{state:'needs-apply',localShip:null,shipResolution:null,targets:[o.renderer.file,o.turn.file,...o.classifiers.map(x=>x.file),...projections.map(p=>p.file)].map(f=>path.relative(root,f))};
 }
 const transcript=readRendererModule({file:path.join(root,'webview/assets/async/749749.6870f08d49.js'),id:'RzUI',parameters:['e','t','n']});
 for(const fragment of ['Q:()=>eL','e:()=>eA','h:()=>ey','let eL=r.A(I.u,','i.current?.setItemDetailsOpen?.(r,!0)','function eA(e,t,n){let i=eO(e,t,n);return r.Q(I.u,'])one(transcript,fragment);
 let helpers=rendererHelpers('MTKtinrelayBus','MTKtinrelayJsx');
 const capture='function MTKtinrelayCaptureTurn(e,t,n,r){for(const i of n??[]){if(i?.type!=="exec")continue;const a=MTKtinrelayOutgoingAcceptance(i);if(a==null)continue;const s=e+"\\0"+t+"\\0"+a.transmission_id;if(r.has(s)||MTKtinrelayOutgoingAnchorState(e).records.has(a.transmission_id))continue;r.add(s);MTKtinrelayBus.dispatchMessage("mtk-tinrelay-outgoing-lookup",{requestId:crypto.randomUUID(),transmissionId:a.transmission_id,senderShip:a.sender_ship,recipientShip:a.recipient_ship,sourceThreadId:e,sourceTurnId:t})}}';
 for(const[before,after]of [
  ['function MTKtinrelayOutgoingTurnPresentations({conversationId:e,turnId:t,turnFinished:MTKturnFinished}){',capture+'function MTKtinrelayOutgoingTurnPresentations({conversationId:e,turnId:t,turnFinished:MTKturnFinished,items:MTKitems}){const MTKseen=MTKtinrelayReact.useRef(new Set);'],
  ['[i,a]=MTKtinrelayReact.useState(()=>r==null?[]:MTKtinrelayOutgoingAnchorValues(r).filter(e=>e.sourceTurnId===t));',
   '[MTKrecords,a]=MTKtinrelayReact.useState(()=>r==null?[]:MTKtinrelayOutgoingAnchorValues(r).filter(e=>e.sourceTurnId===t)),i=MTKrecords.filter(row=>row.sourceThreadId===e&&row.sourceTurnId===t);'],
  ['},[e,t,r]),MTKtinrelayReact.useEffect','},[e,t,r]),MTKtinrelayReact.useEffect(()=>{if(r!=null)MTKtinrelayCaptureTurn(e,t,MTKitems,MTKseen.current)},[e,t,r,MTKitems]),MTKtinrelayReact.useEffect']
 ]){one(helpers,before);helpers=helpers.replace(before,()=>after)}
 const helper=';'+transcriptHelpers46709()+helpers+'n.d(t,{MTKtinrelayCaptureSourceTurn:()=>MTKtinrelayCaptureSourceTurn,MTKtinrelayOutgoingTurnPresentations:()=>MTKtinrelayOutgoingTurnPresentations,MTKtinrelayOutgoingExec:()=>MTKtinrelayOutgoingExec});';
 add(o.renderer,[[null,helper]]);
 const historyOwner='function N(e){var t;let n,i,s,o,d,c,m,p,f,h=(0,l.c)(38);';
 const historyWrapper='function N(e){return "exec"===e.item.type?(0,a.jsx)(M.MTKtinrelayOutgoingExec,{...e,Component:MTKtinrelayNativeHistoryItem,sourceThreadId:e.conversationId,sourceTurnId:typeof e.toolActivityTurnKey==="string"&&e.toolActivityTurnKey.startsWith(e.conversationId+"\\0")?e.toolActivityTurnKey.slice(e.conversationId.length+1):void 0}):(0,a.jsx)(MTKtinrelayNativeHistoryItem,e)}';
 add(o.history,[[historyOwner,historyOwner.replace('function N(', 'function MTKtinrelayNativeHistoryItem(')],[null,historyWrapper]]);
 for(const[index,target]of o.classifiers.entries()){
  const before=classifier46709(index),call=before.slice('case"exec":case"patch":return '.length),
    after='case"exec":return '+call.replace('"groupable"', 'MTKtinrelayOutgoingAcceptance(e)!=null?"standalone":"groupable"')+'case"patch":return '+call;
  add(target,[[before,after],[null,';'+acceptanceParser()]]);
 }
 // Subscribe in the turn itself, before its first early return. Only a real
 // completed card may start a bubble slice. ow ignores null nodes.
 const finished='!s_&&(tF.status==="complete"||tF.status==="cancelled"||rj?.completed===!0&&rj?.phase==="final_answer")';
 const beforeReturn='if(sL){let e,t,n;if(null!=sN)';
 const hooks='MTKuseTinrelaySourceTurn({conversationId:tb,turnId:tO,hostId:t_,historyEntityKey:tE});const MTKradioCard=MTKuseTinrelayPresentations({conversationId:tb,turnId:tO,turnFinished:'+finished+',items:tF.items});';
 const activityBoundary='let oS=om.length,oC=';
 const presentation='ow("mtk-tinrelay-outgoing-turn-presentations",MTKradioCard,{content:{kind:"bubble"},userBubble:!1,canFollow:!1,canOwnLatestTurnFollowContent:!1,isResponseContent:!1})';
 add(o.turn,[[beforeReturn,hooks+beforeReturn],[activityBoundary,presentation+';'+activityBoundary],
  ['lo&&er.C(s)){oO(s,"keep",t);continue}', 'lo&&er.C(s)||"standalone"===s.kind&&MTKtinrelayOutgoingAcceptance(s.item.item)!=null){oO(s,"keep",t);continue}'],
  [null,';'+acceptanceParser()+';const MTKuseTinrelayPresentations=n("htbW").MTKtinrelayOutgoingTurnPresentations,MTKuseTinrelaySourceTurn=n("htbW").MTKtinrelayCaptureSourceTurn;']]);
 const [{file:main,source:native}]=projections;
 const applied=entries.every(e=>e.pairs.every(([,a])=>count(e.source,a)===1))&&native.includes('function MTKtinrelayStartOutgoingObserver(')&&native.includes('case`mtk-tinrelay-outgoing-lookup`:');
 if(projections.some(p=>p.applied!==applied))throw Error('Partial Tinrelay command projection');
 if(!applied){
  for(const e of entries){
   if(e.source.includes('MTKtinrelayOutgoingAcceptance'))throw Error('Partial Tinrelay outgoing modules');
   for(const[b]of e.pairs)if(b!==null)one(e.source,b);
  }
  if(command==='apply'){
   const patchedMain=patchMain(native);
   for(const e of entries){
    let s=e.source;
    for(const[b,a]of e.pairs)s=b===null?s+a:s.replace(b,()=>a);
    writeRendererModule(e.owner,s);
   }
   for(const {file,source} of projections)
    fs.writeFileSync(file,(file===main?patchedMain:source).replace(commandRole,()=>retainedRole));
  }
 }
 return{state:applied||command==='apply'?'applied':'needs-apply',localShip:null,shipResolution:'runtime-observer-config',targets:[...new Set([...entries.map(e=>e.owner.file),...projections.map(p=>p.file)])].map(f=>path.relative(root,f))};
}
function count(s,v){return s.split(v).length-1}function one(s,v){if(count(s,v)!==1)throw Error('Upstream changed: Tinrelay module contract '+v)}

function classifier46709(){return 'case"exec":case"patch":return u(d(e),"groupable");'}

function transcriptHelpers46709(){return String.raw`
const MTKtinrelayTranscript=n("RzUI"),MTKtinrelayTranscriptHooks=n("fo2r"),MTKtinrelayTranscriptScope=n("OWtl").u;
function MTKtinrelayTranscriptCommand(e){if(e==null||e.type!=="commandExecution"||typeof e.command!=="string"||!/(?:^|[\s/"'])tinrelay(?:\s|$)/.test(e.command))return null;return{type:"exec",callId:e.id,executionStatus:e.status,output:{exitCode:e.exitCode,aggregatedOutput:e.aggregatedOutput}}}
const MTKtinrelayTranscriptCommands=MTKtinrelayTranscript.e(e=>e==="commandExecution",MTKtinrelayTranscriptCommand);
function MTKtinrelayCaptureSourceTurn({conversationId:e,turnId:t,hostId:r="local",historyEntityKey:i}){
 const a=MTKtinrelayTranscriptHooks.g(MTKtinrelayTranscriptScope),s=i==null?null:{hostId:r,threadId:e,entityKey:i},o=MTKtinrelayTranscriptHooks._(MTKtinrelayTranscriptCommands,s),l=MTKtinrelayReact.useRef(new Set),c=(o??[]).filter(e=>e!=null&&e.executionStatus!=="inProgress").map(e=>e.callId),d=JSON.stringify(c);
 MTKtinrelayReact.useEffect(()=>{if(s==null||!c.length)return;return a.watch(({get})=>{for(const itemId of c)get(MTKtinrelayTranscript.Q,{...s,itemId})})},[a,e,r,i,d]);
 MTKtinrelayReact.useEffect(()=>{MTKtinrelayCaptureTurn(e,t,o,l.current)},[e,t,o]);return null
}
`;}
