import path from 'node:path';import{readRendererModule,writeRendererModule}from '../../../src/renderer-module.mjs';import{rosterOwner47485}from '../../agent-roster/profiles/build47485.mjs';
export const attentionRow47485=root=>({file:path.join(root,'webview/assets/async/509236.8d4d50043d.js'),id:'rtCC',parameters:['e','t','n']});
export const attention47485={
  "suffix": "47485",
  "appRootBefore": "function xu(){MTKuseAgentRoster();",
  "appRootAfter": "function xu(){MTKuseAttentionBootstrap47485();MTKuseAgentRoster();",
  "scopeAfter": "O.g(U.u)",
  "react": "p",
  "decoder": "MTKattentionDecode",
  "localMatch": "null,n.threadId",
  "remoteMatch": "null,n.taskId",
  "atomBefore": "mS=tr.l(U.u,(e,{get:t})=>e.derived$(null,()=>{let",
  "atomAfter": "mS=tr.l(U.u,(e,{get:t})=>e.derived$(null,()=>{t(MTKattentionPolicyAtom);let",
  "dockBefore": "o=\"work\"===t(dx.l)?sL.F({cloudThreadsAllowed:t(mI),localThreadsAllowed:sL.s(t(tu.K)),threadKeys:l}):l;return r.unreadRunCount+",
  "notificationBefore": "event:\"turn-completed\",includeReadyResult:!0,listener:n}),function(t,a,r){let{conversationId:i,turnId:s}=t,l=\"summary\"in t;",
  "notificationAfter": "event:\"turn-completed\",includeReadyResult:!0,listener:n}),function(t,a,r){if(MTKattentionIgnored47485(mZ.W(a),t.conversationId))return;let{conversationId:i,turnId:s}=t,l=\"summary\"in t;",
  "primaryOwner": "function ef(e){",
  "primaryReact": "d",
  "titleBefore": "rn=n1?\"loading\":re,rr=",
  "titleAfter": "MTKattentionIgnoredForTask=MTKuseTaskAttention47485(tb,ty),rn=n1?\"loading\":re,rr=",
  "pristinePrimary": [
    "rr=!n9&&(t9??!0===n$)",
    "hasUnreadTurn:!n9&&!0===n$"
  ],
  "patchedPrimary": [
    "rr=!MTKattentionIgnoredForTask&&!n9&&(t9??!0===n$)",
    "hasUnreadTurn:!MTKattentionIgnoredForTask&&!n9&&!0===n$"
  ]
};
attention47485.dockAfter=attention47485.dockBefore.replace(";return r.unreadRunCount+", ";o=o.filter(e=>!MTKattentionIgnoredThread47485(t,e));return r.unreadRunCount+");
export function runBuild47485({root,command,patchProfile}){
 const decoder=readRendererModule({file:path.join(root,'webview/assets/async/182679.594c9523ce.js'),id:'CXzg',parameters:['e','t','n']});one(decoder,"W:c,g:u,z:l");one(decoder,"return{kind:\"local\",key:l(n),threadId:n}");
 const app=rosterOwner47485(root),row=attentionRow47485(root);let source=readRendererModule(app),primary=readRendererModule(row);const p=attention47485;
 if(command==='check'&&!source.includes('globalThis.__MTK_AGENT_ROSTER__=Object.freeze(')){
  for(const fragment of ['function xu(){let ',p.atomBefore,p.dockBefore,p.notificationBefore,"title:mZ.W(a)??d,body:c,hostId:e,conversationId:i"])one(source,fragment);
  for(const fragment of[p.primaryOwner,p.titleBefore,...p.pristinePrimary])one(primary,fragment);
  return{state:'needs-apply',targets:[app.file,row.file].map(f=>path.relative(root,f))};
 }
 for(const s of ["O=n(\"KQsa\")",'p=n("PsLZ")','U=n("K9HU")','globalThis.__MTK_AGENT_ROSTER__=Object.freeze('])one(source,s);
 one(primary,'d=n("PsLZ")');one(primary,'conversationId:ty,hostId:tb');
 const binding=';const MTKattentionDecode=n("CXzg").g;';
 const applied=source.includes(p.appRootAfter)&&source.includes(p.dockAfter)&&source.includes(p.notificationAfter)&&source.includes(p.atomAfter)&&source.includes(binding)&&primary.includes(p.titleAfter)&&p.patchedPrimary.every(s=>primary.includes(s));
 if(!applied){if(source.includes('MTKattentionRosterBridge')||primary.includes('MTKuseTaskAttention'))throw Error('Partial attention module patch');for(const s of [p.appRootBefore,p.atomBefore,p.dockBefore,p.notificationBefore,"title:mZ.W(a)??d,body:c,hostId:e,conversationId:i"])one(source,s);for(const s of[p.primaryOwner,p.titleBefore,...p.pristinePrimary])one(primary,s);
  if(command==='apply'){
   const changed=patchProfile(source,primary,p,false);source=changed.appSource.replace('var MTKattentionPolicyAtom;','var MTKattentionPolicyAtom=O.L(U.u,0);')+binding;primary=changed.primarySource;
   writeRendererModule(app,source);writeRendererModule(row,primary);
  }
 }
 return{state:applied||command==='apply'?'applied':'needs-apply',targets:[app.file,row.file].map(f=>path.relative(root,f))};
}
function one(s,v){if(s.split(v).length!==2)throw Error('Upstream changed: attention module contract '+v)}
