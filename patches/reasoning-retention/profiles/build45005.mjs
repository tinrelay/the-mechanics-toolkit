import path from "node:path";
import {readRendererModule, writeRendererModule} from "../../../src/renderer-module.mjs";
import {rosterOwner45005} from "../../agent-roster/profiles/build45005.mjs";
const owner=(root,file,id)=>({file:path.join(root,"webview/assets/async",file),id,parameters:["e","t","n"]});
export const reasoningOwners45005=root=>({turn:owner(root,"142029.cf69fbecf6.js","VegF"),activity:owner(root,"570881.4b60fc318b.js","Usao"),unified:owner(root,"16798.7086727938.js","u4D3"),disclosure:owner(root,"16798.7086727938.js","IgqH"),disclosureState:{...owner(root,"514428.6a94b8f371.js","y0FK"),parameters:["e","t","n"]}});
const header='function n5(e){';
const collapse='policy:lo?"force-open":ll,collapsed:tJ,onSetCollapsed:tQ';
export const build45005={turn:{ownerFunction:header,decisionBefore:'showFullTranscript:nv}=e,nI=',decisionAfter:'showFullTranscript:nv}=e,MTKreasoningRetained=MTKuseReasoningRetention(tb),nI=',owner:collapse,appliedOwner:'policy:lo?"force-open":MTKreasoningRetained&&ll==="automatic"?"prefer-open":ll,collapsed:tJ,onSetCollapsed:tQ'}};
export function runBuild45005({root,command,reasoningHook}){
 const o=reasoningOwners45005(root),p=build45005.turn;
 const activity=readRendererModule(o.activity);
 one(activity,'b:()=>v');
 one(activity,'function v(e,t,n,i){return t&&"force-open"!==i&&"working"!==e&&"interrupted"!==e?w(n??"automatic"===i):{kind:"inline"}}');
 const disclosure=readRendererModule(o.disclosure),disclosureState=readRendererModule(o.disclosureState);
 one(disclosure,'[M,S]=(0,s.useState)(k&&void 0!==v&&v),A=null==y?M:!y');
 one(disclosure,'null==w?S(!A):w(A)');
 one(disclosureState,'s=a.b(r.P,e=>null,{retainOnWrite:e=>null!=e},{autoDispose:!0})');
 one(disclosureState,'function c(e,t,n,l="single"){e.resolve(s,[e.value.turnKey,t]).set(n?l:null)}');
 let source=readRendererModule(o.turn);one(source,'u=n("PsLZ")');one(source,'conversationId:tb,hostId:t_,readerActivation:tT,historyEntityKey:tE,turnSearchKey:tR,turnId:tO');
 const helper=reasoningHook('u'),applied=source.includes(helper)&&source.includes(p.decisionAfter)&&source.includes(p.appliedOwner);
 if(!applied){if(source.includes('MTKuseReasoning'))throw Error('Partial reasoning module patch');for(const fragment of[p.ownerFunction,p.decisionBefore,p.owner])one(source,fragment);
 if(command==='apply'){if(!readRendererModule(rosterOwner45005(root)).includes('globalThis.__MTK_AGENT_ROSTER__=Object.freeze('))throw Error('Reasoning retention requires agent-roster');source=source.replace(p.ownerFunction,()=>helper+p.ownerFunction).replace(p.decisionBefore,()=>p.decisionAfter).replace(p.owner,()=>p.appliedOwner);writeRendererModule(o.turn,source)}}
 let unified=readRendererModule(o.unified);
 for(const fragment of ['l=n("PsLZ")','b=n("y0FK")','isTurnInProgress:A,activityDisclosureScope:N,unit:P','canAnimateTool:W,conversationId:G,hostId:B,conversationDetailLevel:U,isTurnCancelled:q'])one(unified,fragment);
 // Stock now owns a scope-aware group hook. Keep its state and track manual folds with
 // a second native key so a policy refresh cannot reopen an explicitly folded group.
 const group='eo=b.p(k?void 0:N,`group:${P.key}`,er)';
 const extra=',[MTKfolded,MTKsetFolded]=b.i(k?void 0:N,`mtk:collapsed:group:${P.key}`,!1),MTKretained=MTKuseReasoningRetention(G),MTKdisclosure=l.useMemo(()=>MTKgroupDisclosure(eo,MTKretained,MTKfolded,MTKsetFolded),[eo,MTKretained,MTKfolded,MTKsetFolded])';
 const unifiedChanges=[
  ['function e$(e){',reasoningHook('l')+'function MTKgroupDisclosure(native,retained,folded,setFolded){return{...native,defaultExpanded:retained,persistedCollapsed:retained&&!folded?!1:native.persistedCollapsed,onSetCollapsed(value){setFolded(value);native.onSetCollapsed(value)}}}function e$(e){'],
  [group+';',group+extra+';'],['y[51]!==eo','y[51]!==MTKdisclosure'],['...eo,onExpand:g','...MTKdisclosure,onExpand:g'],['y[51]=eo','y[51]=MTKdisclosure']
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
