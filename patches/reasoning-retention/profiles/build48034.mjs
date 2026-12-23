import path from "node:path";
import {readRendererModule, writeRendererModule} from "../../../src/renderer-module.mjs";
import {rosterOwner48034} from "../../agent-roster/profiles/build48034.mjs";
const owner=(root,file,id)=>({file:path.join(root,"webview/assets/async",file),id,parameters:["e","t","n"]});
export const reasoningOwners48034=root=>({turn:owner(root,"509236.9d5822ab29.js","Cpc6"),activity:owner(root,"509236.9d5822ab29.js","IrVX"),unified:owner(root,"509236.9d5822ab29.js","crOc"),disclosure:owner(root,"509236.9d5822ab29.js","fxh3"),disclosureState:{...owner(root,"509236.9d5822ab29.js","iUFZ"),parameters:["e","t","n"]}});
const header='function rt(e){';
const collapse='policy:ah,collapsed:tX,onSetCollapsed:t0';
export const build48034={turn:{ownerFunction:header,decisionBefore:'showFullTranscript:nv}=e,nE=',decisionAfter:'showFullTranscript:nv}=e,MTKreasoningRetained=MTKuseReasoningRetention(tw),nE=',owner:collapse,appliedOwner:'policy:MTKreasoningRetained&&ah==="automatic"?"prefer-open":ah,collapsed:tX,onSetCollapsed:t0'}};
export function runBuild48034({root,command,reasoningHook}){
 const o=reasoningOwners48034(root),p=build48034.turn;
 const activity=readRendererModule(o.activity);
 one(activity,'b:()=>_');
 one(activity,'function _(e,t,n,r){return t&&"force-open"!==r&&"working"!==e&&"interrupted"!==e?b(n??"automatic"===r):{kind:"inline"}}');
 const disclosure=readRendererModule(o.disclosure),disclosureState=readRendererModule(o.disclosureState);
 one(disclosure,'[S,O]=(0,o.useState)(A&&void 0!==y&&y),x=null==b?S:!b');
 one(disclosure,'null==I?O(!x):I(x)');
 one(disclosureState,'s=i.b(l.P,e=>null,{retainOnWrite:e=>null!=e},{autoDispose:!0})');
 one(disclosureState,'function c(e,t,n,r="single"){e.resolve(s,[e.value.turnKey,t]).set(n?r:null)}');
 let source=readRendererModule(o.turn);one(source,'u=n("PsLZ")');one(source,'conversationId:tw,hostId:tS,readerActivation:tN,historyEntityKey:tM,turnSearchKey:tD,turnId:tL');
 const helper=reasoningHook('u'),applied=source.includes(helper)&&source.includes(p.decisionAfter)&&source.includes(p.appliedOwner);
 if(!applied){if(source.includes('MTKuseReasoning'))throw Error('Partial reasoning module patch');for(const fragment of[p.ownerFunction,p.decisionBefore,p.owner])one(source,fragment);
 if(command==='apply'){if(!readRendererModule(rosterOwner48034(root)).includes('globalThis.__MTK_AGENT_ROSTER__=Object.freeze('))throw Error('Reasoning retention requires agent-roster');source=source.replace(p.ownerFunction,()=>helper+p.ownerFunction).replace(p.decisionBefore,()=>p.decisionAfter).replace(p.owner,()=>p.appliedOwner);writeRendererModule(o.turn,source)}}
 let unified=readRendererModule(o.unified);
 for(const fragment of ['i=n("PsLZ")','I=n("iUFZ")','isTurnInProgress:x,activityDisclosureScope:N,unit:D','canAnimateTool:H,conversationId:q,hostId:B,conversationDetailLevel:W,isTurnCancelled:K'])one(unified,fragment);
 // Stock now owns a scope-aware group hook. Keep its state and track manual folds with
 // a second native key so a policy refresh cannot reopen an explicitly folded group.
 const group='eu=I.p(S?void 0:N,`group:${D.key}`,es)';
 const extra=',[MTKfolded,MTKsetFolded]=I.i(S?void 0:N,`mtk:collapsed:group:${D.key}`,!1),MTKretained=MTKuseReasoningRetention(q),MTKdisclosure=i.useMemo(()=>MTKgroupDisclosure(eu,MTKretained,MTKfolded,MTKsetFolded),[eu,MTKretained,MTKfolded,MTKsetFolded])';
 const unifiedChanges=[
  ['function e$(e){',reasoningHook('i')+'function MTKgroupDisclosure(native,retained,folded,setFolded){return{...native,defaultExpanded:retained,persistedCollapsed:retained&&!folded?!1:native.persistedCollapsed,onSetCollapsed(value){setFolded(value);native.onSetCollapsed(value)}}}function e$(e){'],
  [group+';',group+extra+';'],['b[54]!==eu','b[54]!==MTKdisclosure'],['...eu,onExpand:v','...MTKdisclosure,onExpand:v'],['b[54]=eu','b[54]=MTKdisclosure']
 ];
 const unifiedApplied=unifiedChanges.every(([,after])=>unified.includes(after));
 if(!unifiedApplied){
  if(unified.includes('MTKuseReasoning')||unified.includes('mtk:collapsed:'))throw Error('Partial unified reasoning module patch');
  for(const[before]of unifiedChanges)one(unified,before);
  if(command==='apply'){
   for(const[before,after]of unifiedChanges)unified=unified.replace(before,()=>after);
   writeRendererModule(o.unified,unified);
  }
 }
 return{state:applied&&unifiedApplied||command==='apply'?'applied':'needs-apply',policy:'.codex/agent-roster.json',targets:[...new Set([o.turn.file,o.unified.file].map(file=>path.relative(root,file)))]};
}
function one(s,v){if(s.split(v).length!==2)throw Error('Upstream changed: reasoning module contract '+v)}
