import fs from 'node:fs';import path from 'node:path';import{readRendererModule,writeRendererModule}from '../../../src/renderer-module.mjs';import{mainProcessAsset,mainLoggerOwner,mainMessageAnchor}from '../../../src/main-process-asset.mjs';import{waitOwners49173}from '../../wait-thread-roster/profiles/build49173.mjs';import{mainMessageBinding}from '../main-message-binding.mjs';import{attributionOwner49173}from '../../cross-task-attribution/profiles/build49173.mjs';import{reasoningOwners49173}from '../../reasoning-retention/profiles/build49173.mjs';
export function tinrelayOwners49173(root){return{renderer:attributionOwner49173(root),history:{file:attributionOwner49173(root).file,id:"PxxJ",parameters:["e","t","n"]},turn:reasoningOwners49173(root).turn,classifiers:waitOwners49173(root).map(o=>({...o,id:'eBAb'}))}}
export function runIncoming49173({root,command,rendererHelpers,patchMain,getConfig}){
 const target=attributionOwner49173(root),main=mainProcessAsset(root),source=readRendererModule(target),native=fs.readFileSync(main,'utf8');
 for(const contract of ['U=n("rjw8")',"(0,r.jsx)(U.R,{isFromDot:y,message:f,"])one(source,contract);
 const helper=';const MTKtinrelayReact=n("PsLZ"),MTKtinrelayJsx=n("Kkz8"),MTKtinrelayBus=n("iQ1J").O,MTKtinrelayMessageComponent=U.R;'+rendererHelpers('MTKtinrelayBus',{helperJsx:'MTKtinrelayJsx',messageComponent:'MTKtinrelayMessageComponent'});
 const pairs=[
 ['c=(0,i.c)(24),{label:d,isFromDot:p','c=(0,i.c)(26),{label:d,isFromDot:p'],
 ['paletteSourceTitle:MTKsourceTitle,paletteSourceId:MTKsourceId}=e,y=','paletteSourceTitle:MTKsourceTitle,paletteSourceId:MTKsourceId,messageNode:MTKmessageNode}=e,y='],
 ['c[8]!==v?(o=v?', 'c[8]!==v||c[24]!==MTKmessageNode?(o=MTKmessageNode?null:v?'],
 ['c[8]=v,c[9]=o','c[8]=v,c[24]=MTKmessageNode,c[9]=o'],
 ['c[16]!==b?(l=b?', 'c[16]!==b||c[25]!==MTKmessageNode?(l=MTKmessageNode??(b?'],
 ['threadId:h}):null,c[10]=h,','threadId:h}):null),c[10]=h,'],
 ['c[16]=b,c[17]=l','c[16]=b,c[25]=MTKmessageNode,c[17]=l'],
 ['(ed,{...t,label:u,','(ed,{...t,messageNode:MTKtinrelayPointerNode(t.message,t.sentAtMs),label:u,']
 ];
 if(command==='check'&&!source.includes('MTKsourceTitle')){
  for(const fragment of ['function tv(e){let t,n,o,l,s,u,c,h,f=(0,i.c)(19);','function ed(e){let t,n,a,o,l,u,c=(0,i.c)(22),','hostId:_,onLabelClick:v}=e,y='])one(source,fragment);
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
  path.join(root,'webview/assets/async/509236.6d399853fc.js')].map(file=>{
  const source=fs.readFileSync(file,'utf8');
  const before=count(source,commandRole),after=count(source,retainedRole);
  if(before+after!==1)throw Error('Unknown or duplicate completed command projection in '+file);
  return {file,source,applied:after===1};
 });
}

export function runOutgoing49173({root,command,rendererHelpers,acceptanceParser,patchMain,inspectAppliedMain}){
 const projections=projectionOwners(root);
 const o=tinrelayOwners49173(root),entries=[],add=(owner,pairs)=>entries.push({owner,source:readRendererModule(owner),pairs});
 if(command==='check'&&!readRendererModule(o.renderer).includes('function MTKtinrelayPointerNode(')){
  if(projections.some(p=>p.applied))throw Error('Partial Tinrelay command projection');
  const source=readRendererModule(o.renderer),turn=readRendererModule(o.turn);
  for(const fragment of ['(0,r.jsx)(tI.a,{part:t,onCommandToggle:eM,inCommandRun:eD,nestedInActivityGroup:tf,runningExplorationLabel:e6,conversationId:ea,isReadOnly:ec,item:B,','activityDisclosureScope:eJ,toolActivityTurnKey:eQ}'])one(source,fragment);
  const history=readRendererModule(o.history);for(const contract of ['n.d(t,{S:()=>x,w:()=>R})','A=n("b4Sa")','function x(e){var t;let n,a,o,s,u,c,p,h,f,m=(0,i.c)(38);','outputKey:_,output:t','aggregatedOutput:"",exitCode:y.exitCode'])one(history,contract);
  one(turn,"turnId:tL,clientUserMessageId:tU");one(turn,'af&&ea.C(r)){oF(r,"keep",t);continue}');
  for(const[index,target]of o.classifiers.entries())one(readRendererModule(target),classifier49173(index));
  return{state:'needs-apply',localShip:null,shipResolution:null,targets:[o.renderer.file,o.turn.file,...o.classifiers.map(x=>x.file),...projections.map(p=>p.file)].map(f=>path.relative(root,f))};
 }
 const transcript=readRendererModule({file:path.join(root,'webview/assets/async/509236.6d399853fc.js'),id:'Udxq',parameters:['e','t','n']});
 for(const fragment of ['Q:()=>eU','e:()=>eT','h:()=>eb','let eU=r.A(I.u,','i.current?.setItemDetailsOpen?.(r,!0)','function eT(e,t,n){let i=ex(e,t,n);return r.Q(I.u,'])one(transcript,fragment);
 let helpers=rendererHelpers('MTKtinrelayBus','MTKtinrelayJsx');
 const capture='function MTKtinrelayCaptureTurn(e,t,n,r){for(const i of n??[]){if(i?.type!=="exec")continue;const a=MTKtinrelayOutgoingAcceptance(i);if(a==null)continue;const s=e+"\\0"+t+"\\0"+a.transmission_id;if(r.has(s)||MTKtinrelayOutgoingAnchorState(e).records.has(a.transmission_id))continue;r.add(s);MTKtinrelayBus.dispatchMessage("mtk-tinrelay-outgoing-lookup",{requestId:crypto.randomUUID(),transmissionId:a.transmission_id,senderShip:a.sender_ship,recipientShip:a.recipient_ship,sourceThreadId:e,sourceTurnId:t})}}';
 for(const[before,after]of [
  ['function MTKtinrelayOutgoingTurnPresentations({conversationId:e,turnId:t,turnFinished:MTKturnFinished}){',capture+'function MTKtinrelayOutgoingTurnPresentations({conversationId:e,turnId:t,turnFinished:MTKturnFinished,items:MTKitems}){const MTKseen=MTKtinrelayReact.useRef(new Set);'],
  ['[i,a]=MTKtinrelayReact.useState(()=>r==null?[]:MTKtinrelayOutgoingAnchorValues(r).filter(e=>e.sourceTurnId===t));',
   '[MTKrecords,a]=MTKtinrelayReact.useState(()=>r==null?[]:MTKtinrelayOutgoingAnchorValues(r).filter(e=>e.sourceTurnId===t)),i=MTKrecords.filter(row=>row.sourceThreadId===e&&row.sourceTurnId===t);'],
  ['},[e,t,r]),MTKtinrelayReact.useEffect','},[e,t,r]),MTKtinrelayReact.useEffect(()=>{if(r!=null)MTKtinrelayCaptureTurn(e,t,MTKitems,MTKseen.current)},[e,t,r,MTKitems]),MTKtinrelayReact.useEffect']
 ]){one(helpers,before);helpers=helpers.replace(before,()=>after)}
 const helper=';'+transcriptHelpers49173()+helpers+'n.d(t,{MTKtinrelayCaptureSourceTurn:()=>MTKtinrelayCaptureSourceTurn,MTKtinrelayOutgoingTurnPresentations:()=>MTKtinrelayOutgoingTurnPresentations,MTKtinrelayOutgoingExec:()=>MTKtinrelayOutgoingExec});';
 add(o.renderer,[[null,helper]]);
 const historyOwner='function x(e){var t;let n,a,o,s,u,c,p,h,f,m=(0,i.c)(38);';
 const historyWrapper='function x(e){return "exec"===e.item.type?(0,r.jsx)(A.MTKtinrelayOutgoingExec,{...e,Component:MTKtinrelayNativeHistoryItem,sourceThreadId:e.conversationId,sourceTurnId:typeof e.toolActivityTurnKey==="string"&&e.toolActivityTurnKey.startsWith(e.conversationId+"\\0")?e.toolActivityTurnKey.slice(e.conversationId.length+1):void 0}):(0,r.jsx)(MTKtinrelayNativeHistoryItem,e)}';
 add(o.history,[[historyOwner,historyOwner.replace('function x(', 'function MTKtinrelayNativeHistoryItem(')],[null,historyWrapper]]);
 for(const[index,target]of o.classifiers.entries()){
  const before=classifier49173(index),call=before.slice('case"exec":case"patch":return '.length),
    after='case"exec":return '+call.replace('"groupable"', 'MTKtinrelayOutgoingAcceptance(e)!=null?"standalone":"groupable"')+'case"patch":return '+call;
  add(target,[[before,after],[null,';'+acceptanceParser()]]);
 }
 // Subscribe in the turn itself, before its first early return. Only a real
 // completed card may start a bubble slice. ox ignores null nodes.
 const finished='!rO&&(tG.status==="complete"||tG.status==="cancelled"||iL?.completed===!0&&iL?.phase==="final_answer")';
 const beforeReturn='if(rB){let e,t,n;if(null!=rq)';
 const hooks='MTKuseTinrelaySourceTurn({conversationId:tw,turnId:tL,hostId:tS,historyEntityKey:tM});const MTKradioCard=MTKuseTinrelayPresentations({conversationId:tw,turnId:tL,turnFinished:'+finished+',items:tG.items});';
 const activityBoundary='let oN=oC.length,oM=';
 const presentation='ox("mtk-tinrelay-outgoing-turn-presentations",MTKradioCard,{content:{kind:"bubble"},userBubble:!1,canFollow:!1,canOwnLatestTurnFollowContent:!1,isResponseContent:!1})';
 add(o.turn,[[beforeReturn,hooks+beforeReturn],[activityBoundary,presentation+';'+activityBoundary],
  ['af&&ea.C(r)){oF(r,"keep",t);continue}', 'af&&ea.C(r)||"standalone"===r.kind&&MTKtinrelayOutgoingAcceptance(r.item.item)!=null){oF(r,"keep",t);continue}'],
  [null,';'+acceptanceParser()+';const MTKuseTinrelayPresentations=n("b4Sa").MTKtinrelayOutgoingTurnPresentations,MTKuseTinrelaySourceTurn=n("b4Sa").MTKtinrelayCaptureSourceTurn;']]);
 const [{file:main,source:native}]=projections;
 const applied=entries.every(e=>e.pairs.every(([,a])=>count(e.source,a)===1))&&native.includes('function MTKtinrelayStartOutgoingObserver(')&&native.includes('case`mtk-tinrelay-outgoing-lookup`:');
 if(applied)inspectAppliedMain(native);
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
   // The renderer projection shares a chunk with the patched history and turn modules.
   for(const {file} of projections){
    const current=file===main?patchedMain:fs.readFileSync(file,'utf8');
    one(current,commandRole);
    fs.writeFileSync(file,current.replace(commandRole,()=>retainedRole));
   }
  }
 }
 return{state:applied||command==='apply'?'applied':'needs-apply',localShip:null,shipResolution:'runtime-observer-config',targets:[...new Set([...entries.map(e=>e.owner.file),...projections.map(p=>p.file)])].map(f=>path.relative(root,f))};
}
function count(s,v){return s.split(v).length-1}function one(s,v){if(count(s,v)!==1)throw Error('Upstream changed: Tinrelay module contract '+v)}

function classifier49173(){return 'case"exec":case"patch":return c(d(e),"groupable");'}

function transcriptHelpers49173(){return String.raw`
const MTKtinrelayTranscript=n("Udxq"),MTKtinrelayTranscriptHooks=n("KQsa"),MTKtinrelayTranscriptScope=n("K9HU").u;
function MTKtinrelayTranscriptCommand(e){if(e==null||e.type!=="commandExecution"||typeof e.command!=="string"||!/(?:^|[\s/"'])tinrelay(?:\s|$)/.test(e.command))return null;return{type:"exec",callId:e.id,executionStatus:e.status,output:{exitCode:e.exitCode,aggregatedOutput:e.aggregatedOutput}}}
const MTKtinrelayTranscriptCommands=MTKtinrelayTranscript.e(e=>e==="commandExecution",MTKtinrelayTranscriptCommand);
function MTKtinrelayCaptureSourceTurn({conversationId:e,turnId:t,hostId:r="local",historyEntityKey:i}){
 const a=MTKtinrelayTranscriptHooks.g(MTKtinrelayTranscriptScope),s=i==null?null:{hostId:r,threadId:e,entityKey:i},o=MTKtinrelayTranscriptHooks._(MTKtinrelayTranscriptCommands,s),l=MTKtinrelayReact.useRef(new Set),c=(o??[]).filter(e=>e!=null&&e.executionStatus!=="inProgress").map(e=>e.callId),d=JSON.stringify(c);
 MTKtinrelayReact.useEffect(()=>{if(s==null||!c.length)return;return a.watch(({get})=>{for(const itemId of c)get(MTKtinrelayTranscript.Q,{...s,itemId})})},[a,e,r,i,d]);
 MTKtinrelayReact.useEffect(()=>{MTKtinrelayCaptureTurn(e,t,o,l.current)},[e,t,o]);return null
}
`;}
