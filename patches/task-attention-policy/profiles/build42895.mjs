import path from 'node:path';import{readRendererModule,writeRendererModule}from '../../../src/renderer-module.mjs';import{rosterOwner42895}from '../../agent-roster/profiles/build42895.mjs';
export const attentionRow42895=root=>({file:path.join(root,'webview/assets/async/471129.661820120b.js'),id:'GnPs',parameters:['e','t','n']});
export const attention42895={
  "suffix": "42895",
  "appRootBefore": "function bH(){MTKuseAgentRoster();",
  "appRootAfter": "function bH(){MTKuseAttentionBootstrap42895();MTKuseAgentRoster();",
  "scopeAfter": "R.g(U.u)",
  "react": "p",
  "decoder": "MTKattentionDecode",
  "localMatch": "null,n.threadId",
  "remoteMatch": "null,n.taskId",
  "atomBefore": "me=tn.l(U.u,(e,{get:t})=>e.derived$(null,()=>{let",
  "atomAfter": "me=tn.l(U.u,(e,{get:t})=>e.derived$(null,()=>{t(MTKattentionPolicyAtom);let",
  "dockBefore": "l=\"work\"===t(dm.l)?lE.F({cloudThreadsAllowed:t(f8),localThreadsAllowed:lE.s(t(ts.K)),threadKeys:i}):i;return n.unreadRunCount+",
  "notificationBefore": "event:\"turn-completed\",includeReadyResult:!0,listener:n}),function(t,a,r){var i;",
  "notificationAfter": "event:\"turn-completed\",includeReadyResult:!0,listener:n}),function(t,a,r){if(MTKattentionIgnored42895(mT.W(a),t.conversationId))return;var i;",
  "primaryOwner": "function eK(e){",
  "primaryReact": "u",
  "titleBefore": "nD=nj?\"loading\":nK,nG=",
  "titleAfter": "MTKattentionIgnoredForTask=MTKuseTaskAttention42895(ez,eZ),nD=nj?\"loading\":nK,nG=",
  "pristinePrimary": [
    "nG=!nV&&(tL??!0===nb)",
    "hasUnreadTurn:!nV&&!0===nb"
  ],
  "patchedPrimary": [
    "nG=!MTKattentionIgnoredForTask&&!nV&&(tL??!0===nb)",
    "hasUnreadTurn:!MTKattentionIgnoredForTask&&!nV&&!0===nb"
  ]
};
attention42895.dockAfter=attention42895.dockBefore.replace(";return n.unreadRunCount+", ";l=l.filter(e=>!MTKattentionIgnoredThread42895(t,e));return n.unreadRunCount+");
export function runBuild42895({root,command,patchProfile}){
 const decoder=readRendererModule({file:path.join(root,'webview/assets/async/829970.1c7f37542e.js'),id:'d6Ff',parameters:['e','t','n']});one(decoder,"W:s,g:l,z:a");one(decoder,"return{kind:\"local\",key:a(n),threadId:n}");
 const app=rosterOwner42895(root),row=attentionRow42895(root);let source=readRendererModule(app),primary=readRendererModule(row);const p=attention42895;
 if(command==='check'&&!source.includes('globalThis.__MTK_AGENT_ROSTER__=Object.freeze(')){
  for(const fragment of ['function bH(){let ',p.atomBefore,p.dockBefore,p.notificationBefore,"let h=mT.W(a),p=x(t.conversationId,a)"])one(source,fragment);
  for(const fragment of[p.primaryOwner,p.titleBefore,...p.pristinePrimary])one(primary,fragment);
  return{state:'needs-apply',targets:[app.file,row.file].map(f=>path.relative(root,f))};
 }
 for(const s of ["R=n(\"fo2r\")",'p=n("AVZA")','U=n("OWtl")','globalThis.__MTK_AGENT_ROSTER__=Object.freeze('])one(source,s);
 one(primary,'u=n("AVZA")');one(primary,'conversationId:eZ,hostId:ez');
 const binding=';const MTKattentionDecode=n("d6Ff").g;';
 const applied=source.includes(p.appRootAfter)&&source.includes(p.dockAfter)&&source.includes(p.notificationAfter)&&source.includes(p.atomAfter)&&source.includes(binding)&&primary.includes(p.titleAfter)&&p.patchedPrimary.every(s=>primary.includes(s));
 if(!applied){if(source.includes('MTKattentionRosterBridge')||primary.includes('MTKuseTaskAttention'))throw Error('Partial attention module patch');for(const s of [p.appRootBefore,p.atomBefore,p.dockBefore,p.notificationBefore,"let h=mT.W(a),p=x(t.conversationId,a)"])one(source,s);for(const s of[p.primaryOwner,p.titleBefore,...p.pristinePrimary])one(primary,s);
  if(command==='apply'){
   const changed=patchProfile(source,primary,p,false);source=changed.appSource.replace('var MTKattentionPolicyAtom;','var MTKattentionPolicyAtom=R.L(U.u,0);')+binding;primary=changed.primarySource;
   writeRendererModule(app,source);writeRendererModule(row,primary);
  }
 }
 return{state:applied||command==='apply'?'applied':'needs-apply',targets:[app.file,row.file].map(f=>path.relative(root,f))};
}
function one(s,v){if(s.split(v).length!==2)throw Error('Upstream changed: attention module contract '+v)}
