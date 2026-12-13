import path from 'node:path';import{readRendererModule,writeRendererModule}from '../../../src/renderer-module.mjs';import{rosterOwner40556}from '../../agent-roster/profiles/build40556.mjs';
export const attentionRow40556=root=>({file:path.join(root,'webview/assets/async/510451.b4b4995802.js'),id:'GnPs',parameters:['e','t','n']});
export const attention40556={
  "suffix": "40556",
  "appRootBefore": "function bc(){MTKuseAgentRoster();",
  "appRootAfter": "function bc(){MTKuseAttentionBootstrap40556();MTKuseAgentRoster();",
  "scopeAfter": "(0,O.gh)(D.u)",
  "react": "h",
  "decoder": "MTKattentionDecode",
  "localMatch": "null,n.threadId",
  "remoteMatch": "null,n.taskId",
  "atomBefore": "fj=(0,nC.Ee)(D.u,(e,{get:t})=>e.derived$(null,()=>{let",
  "atomAfter": "fj=(0,nC.Ee)(D.u,(e,{get:t})=>e.derived$(null,()=>{t(MTKattentionPolicyAtom);let",
  "dockBefore": "l=\"work\"===t(cQ.lP)?(0,lv.FT)({cloudThreadsAllowed:t(fC),localThreadsAllowed:(0,lv.sV)(t(tn.rQ)),threadKeys:i}):i;return n.unreadRunCount+",
  "notificationBefore": "event:\"turn-completed\",listener:n}),(t,a,r)=>{var i;",
  "notificationAfter": "event:\"turn-completed\",listener:n}),(t,a,r)=>{if(MTKattentionIgnored40556((0,fJ.W$)(a),t.conversationId))return;var i;",
  "primaryOwner": "function eH(e){",
  "primaryReact": "u",
  "titleBefore": "nE=ny?\"loading\":n_,nL=",
  "titleAfter": "MTKattentionIgnoredForTask=MTKuseTaskAttention40556(eH,eL),nE=ny?\"loading\":n_,nL=",
  "pristinePrimary": [
    "nL=!nN&&(tS??!0===nh)",
    "hasUnreadTurn:!nN&&!0===nh"
  ],
  "patchedPrimary": [
    "nL=!MTKattentionIgnoredForTask&&!nN&&(tS??!0===nh)",
    "hasUnreadTurn:!MTKattentionIgnoredForTask&&!nN&&!0===nh"
  ]
};
attention40556.dockAfter=attention40556.dockBefore.replace(";return n.unreadRunCount+", ";l=l.filter(e=>!MTKattentionIgnoredThread40556(t,e));return n.unreadRunCount+");
export function runBuild40556({root,command,patchProfile}){
 const decoder=readRendererModule({file:path.join(root,'webview/assets/async/897228.632c8444fa.js'),id:'d6Ff',parameters:['e','t','n']});one(decoder,"Pc:l,Wz:s,z3:a");one(decoder,"return{kind:\"local\",key:a(n),threadId:n}");
 const app=rosterOwner40556(root),row=attentionRow40556(root);let source=readRendererModule(app),primary=readRendererModule(row);const p=attention40556;
 if(command==='check'&&!source.includes('globalThis.__MTK_AGENT_ROSTER__=Object.freeze(')){
  for(const fragment of ['function bc(){let ',p.atomBefore,p.dockBefore,p.notificationBefore,"let o=(0,fJ.W$)(a),c=x(t.conversationId,a)"])one(source,fragment);
  for(const fragment of[p.primaryOwner,p.titleBefore,...p.pristinePrimary])one(primary,fragment);
  return{state:'needs-apply',targets:[app.file,row.file].map(f=>path.relative(root,f))};
 }
 for(const s of ["O=n(\"fo2r\")",'h=n("AApV")','D=n("OWtl")','globalThis.__MTK_AGENT_ROSTER__=Object.freeze('])one(source,s);
 one(primary,'u=n("AApV")');one(primary,'conversationId:eL,hostId:eH');
 const binding=';const MTKattentionDecode=n("d6Ff").Pc;';
 const applied=source.includes(p.appRootAfter)&&source.includes(p.dockAfter)&&source.includes(p.notificationAfter)&&source.includes(p.atomAfter)&&source.includes(binding)&&primary.includes(p.titleAfter)&&p.patchedPrimary.every(s=>primary.includes(s));
 if(!applied){if(source.includes('MTKattentionRosterBridge')||primary.includes('MTKuseTaskAttention'))throw Error('Partial attention module patch');for(const s of [p.appRootBefore,p.atomBefore,p.dockBefore,p.notificationBefore,"let o=(0,fJ.W$)(a),c=x(t.conversationId,a)"])one(source,s);for(const s of[p.primaryOwner,p.titleBefore,...p.pristinePrimary])one(primary,s);
  if(command==='apply'){
   const changed=patchProfile(source,primary,p,false);source=changed.appSource.replace('var MTKattentionPolicyAtom;','var MTKattentionPolicyAtom=(0,O.vP)(D.u,0);')+binding;primary=changed.primarySource;
   writeRendererModule(app,source);writeRendererModule(row,primary);
  }
 }
 return{state:applied||command==='apply'?'applied':'needs-apply',targets:[app.file,row.file].map(f=>path.relative(root,f))};
}
function one(s,v){if(s.split(v).length!==2)throw Error('Upstream changed: attention module contract '+v)}
