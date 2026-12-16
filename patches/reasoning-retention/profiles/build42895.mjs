import path from "node:path";
import {readRendererModule, writeRendererModule} from "../../../src/renderer-module.mjs";
import {rosterOwner42895} from "../../agent-roster/profiles/build42895.mjs";
const owner=(root,file,id)=>({file:path.join(root,"webview/assets/async",file),id,parameters:["e","t","n"]});
export const reasoningOwners42895=root=>({turn:owner(root,"590583.aef264bf75.js","kvj0"),activity:owner(root,"984686.ea0aec3ee4.js","SISf"),toggle:owner(root,"984686.ea0aec3ee4.js","lAsD"),unified:owner(root,"984686.ea0aec3ee4.js","bF3z"),disclosure:owner(root,"984686.ea0aec3ee4.js","IgqH"),disclosureState:{...owner(root,"835890.d10f7bbe37.js","y0FK"),parameters:["e","t","n"]}});
const header="function nz({continuationHistory:e,threadTranscript:t=!1,includeUpNext:n,activitySummaryWithoutAssistant:o,hideUserMessageActions:i=!1,voiceWorkActivity:y,conversationId:x,hostId:w,readerActivation:b,historyEntityKey:_,turnSearchKey:k=\"turn\",turnId:A,clientUserMessageId:S=null,mcpTurn:j,turn:E,isBackgroundSubagentsEnabled:R=!1,workedDurationMs:O=null,interruptedByThisClient:D=!1,conversationDetailLevel:F,cwd:U,isMostRecentTurn:P=!1,isSafetyBlocked:L,isReadOnly:N=!1,previousTurnNumber:W,totalTurnCount:B,projectlessOutputDirectory:q=null,isCollapsed:z,onSetCollapsed:$,emptyUserMessageOverride:X,parentThreadAttachment:Y,hostAppCatalog:J=nP,resolvedApps:Z,renderMcpApps:eo=!0,keepMcpAppEntriesPersistent:ef=!1,threadHandoffOperation:ey,reportEntityType:ex=\"thread\",shouldAutoExpandMcpApps:ew=!1,onEditUserMessage:eb,onForkTurn:e_,completedThreadGoal:ek,generatedImages:eA,startAfterTurnIntro:eC=!1,showInProgressFixedContent:eS=!0,showStartingChat:eE,showThinkingImmediately:eR,deferOffscreenDiffRendering:eD=!1,modelProvider:eF,includeTranscriptTurnExtras:eU=!0,includeEndResources:eP=!0,latestTurnFollowContentRef:eL,standaloneActivityContentByItemId:eW,showFullTranscript:ez=!1}){";
const collapse="preventAutoCollapse:null!=sl||nV&&tT||t0&&(P||E.items.some(e=>\"mcp-tool-call\"===e.type&&null!=e.mcpAppResourceUri))";
export const build42895={turn:{ownerFunction:"function nz(",decisionBefore:header,decisionAfter:header+"let MTKreasoningRetained=MTKuseReasoningRetention(x);",owner:collapse,appliedOwner:collapse+"||MTKreasoningRetained"},collapseMarker:"isCollapsed:!l&&(s??!i)"};
export function runBuild42895({root,command,reasoningHook}){
 const o=reasoningOwners42895(root),p=build42895.turn;
 const activity=readRendererModule(o.activity),toggle=readRendererModule(o.toggle);
 one(activity,build42895.collapseMarker);one(activity,'preventAutoCollapse:i,persistedCollapsed:s');
 one(toggle,"onToggle:e=>{let t=!k;D.current=D.current+1,T.current=e,N(t?\"collapsed\":\"expanded\"),(g??I)(t)}");
 const disclosure=readRendererModule(o.disclosure),disclosureState=readRendererModule(o.disclosureState);
 one(disclosure,'[T,R]=(0,s.useState)(_&&void 0!==b&&b),F=null==j?T:!j');
 one(disclosure,'null==A?R(!F):A(F)');
 one(disclosureState,'r=a.b(s.$,e=>null,{retainOnWrite:e=>null!=e},{autoDispose:!0})');
 one(disclosureState,'function d(e,t,n,l="single"){e.resolve(r,t).set(n?l:null)}');
 let source=readRendererModule(o.turn);one(source,"g=n(\"AVZA\")");one(source,'voiceWorkActivity:y,conversationId:x,hostId:w,readerActivation:b,historyEntityKey:_,turnSearchKey:k="turn",turnId:A');
 const helper=reasoningHook('g'),applied=source.includes(helper)&&source.includes(p.decisionAfter)&&source.includes(p.appliedOwner);
 if(!applied){if(source.includes('MTKuseReasoning'))throw Error('Partial reasoning module patch');for(const fragment of[p.ownerFunction,p.decisionBefore,p.owner])one(source,fragment);
 if(command==='apply'){if(!readRendererModule(rosterOwner42895(root)).includes('globalThis.__MTK_AGENT_ROSTER__=Object.freeze('))throw Error('Reasoning retention requires agent-roster');source=source.replace(p.ownerFunction,()=>helper+p.ownerFunction).replace(p.decisionBefore,()=>p.decisionAfter).replace(p.owner,()=>p.appliedOwner);writeRendererModule(o.turn,source)}}
 let unified=readRendererModule(o.unified);
 for(const fragment of ['l=n("AVZA")','b=n("y0FK")','isTurnInProgress:E,activityDisclosureScope:O,openingLabel:z','canAnimateTool:B,conversationId:$,hostId:H,conversationDetailLevel:Z,isTurnCancelled:J'])one(unified,fragment);
 // Stock now owns a scope-aware group hook. Keep its state and track manual folds with
 // a second native key so a policy refresh cannot reopen an explicitly folded group.
 const group='ef=b.p(R?void 0:O,`group:${U.key}`,ep)';
 const extra=',[MTKfolded,MTKsetFolded]=b.i(R?void 0:O,`mtk:collapsed:group:${U.key}`,!1),MTKretained=MTKuseReasoningRetention($),MTKdisclosure=l.useMemo(()=>MTKgroupDisclosure(ef,MTKretained,MTKfolded,MTKsetFolded),[ef,MTKretained,MTKfolded,MTKsetFolded])';
 const unifiedChanges=[
  ['function eY(e){',reasoningHook('l')+'function MTKgroupDisclosure(native,retained,folded,setFolded){return{...native,defaultExpanded:retained,persistedCollapsed:retained&&!folded?!1:native.persistedCollapsed,onSetCollapsed(value){setFolded(value);native.onSetCollapsed(value)}}}function eY(e){'],
  [group+';',group+extra+';'],['C[60]!==ef','C[60]!==MTKdisclosure'],['...ef,onExpand:y','...MTKdisclosure,onExpand:y'],['C[60]=ef','C[60]=MTKdisclosure']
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
