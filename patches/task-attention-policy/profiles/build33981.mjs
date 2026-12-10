import path from 'node:path';import{readRendererModule,writeRendererModule}from '../../../src/renderer-module.mjs';import{rosterOwner33981}from '../../agent-roster/profiles/build33981.mjs';
export const attentionRow33981=root=>({file:path.join(root,'webview/assets/async/134139.5b191c4331.js'),id:'CGsD',parameters:['e','t','n']});
export const attention33981={
  "suffix": "33981",
  "appRootBefore": "function v5(){MTKuseAgentRoster();",
  "appRootAfter": "function v5(){MTKuseAttentionBootstrap33981();MTKuseAgentRoster();",
  "scopeAfter": "(0,A.gh)(k.u)",
  "react": "p",
  "decoder": "MTKattentionDecode",
  "localMatch": "null,n.threadId",
  "remoteMatch": "null,n.taskId",
  "atomBefore": "py=(0,A.un)(k.u,({get:e})=>{let",
  "atomAfter": "py=(0,A.un)(k.u,({get:e})=>{e(MTKattentionPolicyAtom);let",
  "dockBefore": "l=\"work\"===e(o7.lP)?(0,iT.FT)({cloudThreadsAllowed:e(pg),localThreadsAllowed:(0,iT.sV)(e(eJ.rQ)),threadKeys:i}):i;return n.unreadRunCount+",
  "notificationBefore": "event:\"turn-completed\",listener:n}),(t,a,r)=>{var i;",
  "notificationAfter": "event:\"turn-completed\",listener:n}),(t,a,r)=>{if(MTKattentionIgnored33981((0,pq.W$)(a),t.conversationId))return;var i;",
  "primaryOwner": "function eQ(e){",
  "primaryReact": "s",
  "titleBefore": "nW=nj?\"loading\":nH,nF=",
  "titleAfter": "MTKattentionIgnoredForTask=MTKuseTaskAttention33981(eB,eL),nW=nj?\"loading\":nH,nF=",
  "pristinePrimary": [
    "nF=!nq&&(tE??!0===nb)",
    "hasUnreadTurn:!nq&&!0===nb"
  ],
  "patchedPrimary": [
    "nF=!MTKattentionIgnoredForTask&&!nq&&(tE??!0===nb)",
    "hasUnreadTurn:!MTKattentionIgnoredForTask&&!nq&&!0===nb"
  ]
};
attention33981.dockAfter=attention33981.dockBefore.replace(";return n.unreadRunCount+", ";l=l.filter(t=>!MTKattentionIgnoredThread33981(e,t));return n.unreadRunCount+");
export function runBuild33981({root,command,patchProfile}){
 const decoder=readRendererModule({file:path.join(root,'webview/assets/async/766965.5c9c8179e0.js'),id:'d6Ff',parameters:['e','t','n']});one(decoder,"Pc:l,Wz:s,z3:a");one(decoder,"return{kind:\"local\",key:a(n),threadId:n}");
 const app=rosterOwner33981(root),row=attentionRow33981(root);let source=readRendererModule(app),primary=readRendererModule(row);const p=attention33981;
 if(command==='check'&&!source.includes('globalThis.__MTK_AGENT_ROSTER__=Object.freeze(')){
  for(const fragment of ['function v5(){let ',p.atomBefore,p.dockBefore,p.notificationBefore,"let o=(0,pq.W$)(a),c=I(t.conversationId,a)"])one(source,fragment);
  for(const fragment of[p.primaryOwner,p.titleBefore,...p.pristinePrimary])one(primary,fragment);
  return{state:'needs-apply',targets:[app.file,row.file].map(f=>path.relative(root,f))};
 }
 for(const s of ["A=n(\"Q840\")",'p=n("zd8w")','k=n("OWtl")','globalThis.__MTK_AGENT_ROSTER__=Object.freeze('])one(source,s);
 one(primary,'s=n("zd8w")');one(primary,'conversationId:eL,hostId:eB');
 const binding=';const MTKattentionDecode=n("d6Ff").Pc;';
 const applied=source.includes(p.appRootAfter)&&source.includes(p.dockAfter)&&source.includes(p.notificationAfter)&&source.includes(p.atomAfter)&&source.includes(binding)&&primary.includes(p.titleAfter)&&p.patchedPrimary.every(s=>primary.includes(s));
 if(!applied){if(source.includes('MTKattentionRosterBridge')||primary.includes('MTKuseTaskAttention'))throw Error('Partial attention module patch');for(const s of [p.appRootBefore,p.atomBefore,p.dockBefore,p.notificationBefore,"let o=(0,pq.W$)(a),c=I(t.conversationId,a)"])one(source,s);for(const s of[p.primaryOwner,p.titleBefore,...p.pristinePrimary])one(primary,s);
  if(command==='apply'){
   const changed=patchProfile(source,primary,p,false);source=changed.appSource.replace('var MTKattentionPolicyAtom;','var MTKattentionPolicyAtom=(0,A.vP)(k.u,0);')+binding;primary=changed.primarySource;
   writeRendererModule(app,source);writeRendererModule(row,primary);
  }
 }
 return{state:applied||command==='apply'?'applied':'needs-apply',targets:[app.file,row.file].map(f=>path.relative(root,f))};
}
function one(s,v){if(s.split(v).length!==2)throw Error('Upstream changed: attention module contract '+v)}
