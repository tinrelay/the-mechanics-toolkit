import path from 'node:path';import{readRendererModule,writeRendererModule}from '../../../src/renderer-module.mjs';import{rosterOwner45005}from '../../agent-roster/profiles/build45005.mjs';
export const attentionRow45005=root=>({file:path.join(root,'webview/assets/async/948336.1647b88045.js'),id:'Qce4',parameters:['e','t','n']});
export const attention45005={
  "suffix": "45005",
  "appRootBefore": "function b6(){MTKuseAgentRoster();",
  "appRootAfter": "function b6(){MTKuseAttentionBootstrap45005();MTKuseAgentRoster();",
  "scopeAfter": "R.g(U.u)",
  "react": "h",
  "decoder": "MTKattentionDecode",
  "localMatch": "null,n.threadId",
  "remoteMatch": "null,n.taskId",
  "atomBefore": "ma=tn.l(U.u,(e,{get:t})=>e.derived$(null,()=>{let",
  "atomAfter": "ma=tn.l(U.u,(e,{get:t})=>e.derived$(null,()=>{t(MTKattentionPolicyAtom);let",
  "dockBefore": "s=\"work\"===t(ds.l)?sA.F({cloudThreadsAllowed:t(mt),localThreadsAllowed:sA.s(t(to.K)),threadKeys:i}):i;return n.unreadRunCount+",
  "notificationBefore": "event:\"turn-completed\",includeReadyResult:!0,listener:n}),function(t,a,r){let{conversationId:i,turnId:s}=t,l=\"summary\"in t;",
  "notificationAfter": "event:\"turn-completed\",includeReadyResult:!0,listener:n}),function(t,a,r){if(MTKattentionIgnored45005(mT.W(a),t.conversationId))return;let{conversationId:i,turnId:s}=t,l=\"summary\"in t;",
  "primaryOwner": "function e5(e){",
  "primaryReact": "u",
  "titleBefore": "nB=nS?\"loading\":nW,nz=",
  "titleAfter": "MTKattentionIgnoredForTask=MTKuseTaskAttention45005(ez,eB),nB=nS?\"loading\":nW,nz=",
  "pristinePrimary": [
    "nz=!nD&&(tR??!0===nm)",
    "hasUnreadTurn:!nD&&!0===nm"
  ],
  "patchedPrimary": [
    "nz=!MTKattentionIgnoredForTask&&!nD&&(tR??!0===nm)",
    "hasUnreadTurn:!MTKattentionIgnoredForTask&&!nD&&!0===nm"
  ]
};
attention45005.dockAfter=attention45005.dockBefore.replace(";return n.unreadRunCount+", ";s=s.filter(e=>!MTKattentionIgnoredThread45005(t,e));return n.unreadRunCount+");
export function runBuild45005({root,command,patchProfile}){
 const decoder=readRendererModule({file:path.join(root,'webview/assets/async/245081.21c3b50baa.js'),id:'d6Ff',parameters:['e','t','n']});one(decoder,"W:c,g:u,z:l");one(decoder,"return{kind:\"local\",key:l(n),threadId:n}");
 const app=rosterOwner45005(root),row=attentionRow45005(root);let source=readRendererModule(app),primary=readRendererModule(row);const p=attention45005;
 if(command==='check'&&!source.includes('globalThis.__MTK_AGENT_ROSTER__=Object.freeze(')){
  for(const fragment of ['function b6(){let ',p.atomBefore,p.dockBefore,p.notificationBefore,"title:mT.W(a)??d,body:c,hostId:e,conversationId:i"])one(source,fragment);
  for(const fragment of[p.primaryOwner,p.titleBefore,...p.pristinePrimary])one(primary,fragment);
  return{state:'needs-apply',targets:[app.file,row.file].map(f=>path.relative(root,f))};
 }
 for(const s of ["R=n(\"fo2r\")",'h=n("PsLZ")','U=n("OWtl")','globalThis.__MTK_AGENT_ROSTER__=Object.freeze('])one(source,s);
 one(primary,'u=n("PsLZ")');one(primary,'conversationId:eB,hostId:ez');
 const binding=';const MTKattentionDecode=n("d6Ff").g;';
 const applied=source.includes(p.appRootAfter)&&source.includes(p.dockAfter)&&source.includes(p.notificationAfter)&&source.includes(p.atomAfter)&&source.includes(binding)&&primary.includes(p.titleAfter)&&p.patchedPrimary.every(s=>primary.includes(s));
 if(!applied){if(source.includes('MTKattentionRosterBridge')||primary.includes('MTKuseTaskAttention'))throw Error('Partial attention module patch');for(const s of [p.appRootBefore,p.atomBefore,p.dockBefore,p.notificationBefore,"title:mT.W(a)??d,body:c,hostId:e,conversationId:i"])one(source,s);for(const s of[p.primaryOwner,p.titleBefore,...p.pristinePrimary])one(primary,s);
  if(command==='apply'){
   const changed=patchProfile(source,primary,p,false);source=changed.appSource.replace('var MTKattentionPolicyAtom;','var MTKattentionPolicyAtom=R.L(U.u,0);')+binding;primary=changed.primarySource;
   writeRendererModule(app,source);writeRendererModule(row,primary);
  }
 }
 return{state:applied||command==='apply'?'applied':'needs-apply',targets:[app.file,row.file].map(f=>path.relative(root,f))};
}
function one(s,v){if(s.split(v).length!==2)throw Error('Upstream changed: attention module contract '+v)}
