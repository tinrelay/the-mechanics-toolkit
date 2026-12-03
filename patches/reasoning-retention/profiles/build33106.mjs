import path from "node:path";
import {readRendererModule, writeRendererModule} from "../../../src/renderer-module.mjs";
import {rosterOwner33106} from "../../agent-roster/profiles/build33106.mjs";
const owner=(root,file,id)=>({file:path.join(root,"webview/assets/async",file),id,parameters:["e","t","n"]});
export const reasoningOwners33106=root=>({turn:owner(root,"761057.1f045a3db3.js","TPH0"),activity:owner(root,"407859.5bc662e7bb.js","SISf"),toggle:owner(root,"407859.5bc662e7bb.js","lAsD"),unified:owner(root,"407859.5bc662e7bb.js","toTV"),disclosure:owner(root,"407859.5bc662e7bb.js","IgqH"),disclosureState:owner(root,"835890.430da329e8.js","y0FK")});
export const build33106={turn:{ownerFunction:"function ng(e){",decisionBefore:"function ng(e){var t,n;",decisionAfter:"function ng(e){let MTKreasoningRetained=MTKuseReasoningRetention(e.conversationId);var t,n;",owner:'preventAutoCollapse:null!=s5||sW&&sm||sM&&(n5||tC.items.some(nv))',appliedOwner:'preventAutoCollapse:null!=s5||sW&&sm||sM&&(n5||tC.items.some(nv))||MTKreasoningRetained'},collapseMarker:'isCollapsed:!i&&(s??!l)'};
export function runBuild33106({root,command,reasoningHook}){
 const o=reasoningOwners33106(root),p=build33106.turn;
 const activity=readRendererModule(o.activity),toggle=readRendererModule(o.toggle);
 one(activity,build33106.collapseMarker);one(activity,'preventAutoCollapse:l,persistedCollapsed:s');
 one(toggle,"onToggle:e=>{let t=!M;E.current=E.current+1,_.current=e,N(t?\"collapsed\":\"expanded\"),(y??I)(t)}");
 const disclosure=readRendererModule(o.disclosure),disclosureState=readRendererModule(o.disclosureState);
 one(disclosure,'[k,I]=(0,s.useState)(C&&void 0!==x&&x),M=null==v?k:!v');
 one(disclosure,'null==y?I(!M):y(M)');
 one(disclosureState,'(e,{get:t})=>t(i).has(e)');
 one(disclosureState,'L:function(e,t,n){e.set(i,e=>{if(e.has(t)===n)return e;let l=new Set(e);return n?l.add(t):l.delete(t),l})}');
 let source=readRendererModule(o.turn);one(source,"c=n(\"zd8w\")");one(source,'voiceWorkActivity:h,conversationId:y,hostId:v,historyEntityKey:x,turnSearchKey:I,turn:_,turnState:w,turnRequests:b,preserveServerUserMessages:k');
 const helper=reasoningHook('c'),applied=source.includes(helper)&&source.includes(p.decisionAfter)&&source.includes(p.appliedOwner);
 if(!applied){if(source.includes('MTKuseReasoning'))throw Error('Partial reasoning module patch');for(const fragment of[p.ownerFunction,p.decisionBefore,p.owner])one(source,fragment);
 if(command==='apply'){if(!readRendererModule(rosterOwner33106(root)).includes('globalThis.__MTK_AGENT_ROSTER__=Object.freeze('))throw Error('Reasoning retention requires agent-roster');source=source.replace(p.ownerFunction,()=>helper+p.ownerFunction).replace(p.decisionBefore,()=>p.decisionAfter).replace(p.owner,()=>p.appliedOwner);writeRendererModule(o.turn,source)}}
 let unified=readRendererModule(o.unified);
 for(const fragment of ['i=n("zd8w")','d=n("Q840")','w=n("y0FK")','J=(0,d._U)(null==b||y?null:w.v,Q)'])one(unified,fragment);
 const unifiedChanges=[
  ['function eN(e){',reasoningHook('i')+'function eN(e){let MTKreasoningRetained=MTKuseReasoningRetention(e.conversationId);'],
  ['J=(0,d._U)(null==b||y?null:w.v,Q);','J=(0,d._U)(null==b||y?null:w.v,Q),MTKreasoningManuallyCollapsed=(0,d._U)(null==b||y?null:w.v,"mtk:collapsed:"+Q);'],
  ['let el=null==J?void 0:!J;','let el=MTKreasoningRetained&&null!=b&&!MTKreasoningManuallyCollapsed?!1:null==J?void 0:!J;'],
  ['e=>(0,w.L)(b,Q,!e)','e=>{(0,w.L)(b,Q,!e),(0,w.L)(b,"mtk:collapsed:"+Q,e)}'],
  ['persistedCollapsed:el,onSetCollapsed:h','defaultExpanded:MTKreasoningRetained,persistedCollapsed:el,onSetCollapsed:h']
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
