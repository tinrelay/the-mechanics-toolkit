import path from "node:path";
import {readRendererModule, writeRendererModule} from "../../../src/renderer-module.mjs";
import {rosterOwner33981} from "../../agent-roster/profiles/build33981.mjs";
const owner=(root,file,id)=>({file:path.join(root,"webview/assets/async",file),id,parameters:["e","t","n"]});
export const reasoningOwners33981=root=>({turn:owner(root,"988499.79fc56a540.js","AjqL"),activity:owner(root,"407859.53f2d155f9.js","SISf"),toggle:owner(root,"407859.53f2d155f9.js","lAsD"),unified:owner(root,"407859.53f2d155f9.js","toTV"),disclosure:owner(root,"407859.53f2d155f9.js","IgqH"),disclosureState:owner(root,"835890.23e77fcb9a.js","y0FK")});
export const build33981={turn:{ownerFunction:"function nb(e){",decisionBefore:"function nb(e){var t,n;",decisionAfter:"function nb(e){let MTKreasoningRetained=MTKuseReasoningRetention(e.conversationId);var t,n;",owner:'preventAutoCollapse:null!=li||s1&&sC||sD&&(st||tb.items.some(nS))',appliedOwner:'preventAutoCollapse:null!=li||s1&&sC||sD&&(st||tb.items.some(nS))||MTKreasoningRetained'},collapseMarker:'isCollapsed:!l&&(s??!i)'};
export function runBuild33981({root,command,reasoningHook}){
 const o=reasoningOwners33981(root),p=build33981.turn;
 const activity=readRendererModule(o.activity),toggle=readRendererModule(o.toggle);
 one(activity,build33981.collapseMarker);one(activity,'preventAutoCollapse:i,persistedCollapsed:s');
 one(toggle,"onToggle:e=>{let t=!M;L.current=L.current+1,T.current=e,N(t?\"collapsed\":\"expanded\"),(g??I)(t)}");
 const disclosure=readRendererModule(o.disclosure),disclosureState=readRendererModule(o.disclosureState);
 one(disclosure,'[T,R]=(0,s.useState)(_&&void 0!==j&&j),P=null==A?T:!A');
 one(disclosure,'null==C?R(!P):C(P)');
 one(disclosureState,'o=(0,l.bD)(a.$,e=>!1,{retainOnWrite:e=>e},{autoDispose:!0})');
 one(disclosureState,'L:function(e,t,n){e.set(o,t,n)},v:o');
 let source=readRendererModule(o.turn);one(source,"c=n(\"zd8w\")");one(source,'voiceWorkActivity:g,conversationId:h,hostId:y,historyEntityKey:v,turnSearchKey:C,turn:x,turnState:I,turnRequests:_,preserveServerUserMessages:w');
 const helper=reasoningHook('c'),applied=source.includes(helper)&&source.includes(p.decisionAfter)&&source.includes(p.appliedOwner);
 if(!applied){if(source.includes('MTKuseReasoning'))throw Error('Partial reasoning module patch');for(const fragment of[p.ownerFunction,p.decisionBefore,p.owner])one(source,fragment);
 if(command==='apply'){if(!readRendererModule(rosterOwner33981(root)).includes('globalThis.__MTK_AGENT_ROSTER__=Object.freeze('))throw Error('Reasoning retention requires agent-roster');source=source.replace(p.ownerFunction,()=>helper+p.ownerFunction).replace(p.decisionBefore,()=>p.decisionAfter).replace(p.owner,()=>p.appliedOwner);writeRendererModule(o.turn,source)}}
 let unified=readRendererModule(o.unified);
 for(const fragment of ['l=n("zd8w")','d=n("Q840")','w=n("y0FK")','Z=(0,d._U)(null==b||y?null:w.v,Q)'])one(unified,fragment);
 const unifiedChanges=[
  ['g=(0,i.c)(49),','g=(0,i.c)(50),'],
  ['g[47]!==h?(f=(0,a.jsx)(K.Z,','g[47]!==h||g[49]!==MTKreasoningRetained?(f=(0,a.jsx)(K.Z,'],
  ['g[47]=h,g[48]=f','g[47]=h,g[49]=MTKreasoningRetained,g[48]=f'],
  ['function eD(e){',reasoningHook('l')+'function eD(e){let MTKreasoningRetained=MTKuseReasoningRetention(e.conversationId);'],
  ['Z=(0,d._U)(null==b||y?null:w.v,Q);','Z=(0,d._U)(null==b||y?null:w.v,Q),MTKreasoningManuallyCollapsed=(0,d._U)(null==b||y?null:w.v,"mtk:collapsed:"+Q);'],
  ['let ei=null==Z?void 0:!Z;','let ei=MTKreasoningRetained&&null!=b&&!MTKreasoningManuallyCollapsed?!1:null==Z?void 0:!Z;'],
  ['e=>(0,w.L)(b,Q,!e)','e=>{(0,w.L)(b,Q,!e),(0,w.L)(b,"mtk:collapsed:"+Q,e)}'],
  ['persistedCollapsed:ei,onSetCollapsed:p','defaultExpanded:MTKreasoningRetained,persistedCollapsed:ei,onSetCollapsed:p']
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
