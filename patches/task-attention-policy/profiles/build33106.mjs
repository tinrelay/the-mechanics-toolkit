import path from 'node:path';import{readRendererModule,writeRendererModule}from '../../../src/renderer-module.mjs';import{rosterOwner33106}from '../../agent-roster/profiles/build33106.mjs';
export const attentionRow33106=root=>({file:path.join(root,'webview/assets/async/364303.1a9ff4b434.js'),id:'CGsD',parameters:['e','t','n']});
export const attention33106={
  "suffix": "33106",
  "appRootBefore": "function fU(){MTKuseAgentRoster();",
  "appRootAfter": "function fU(){MTKuseAttentionBootstrap33106();MTKuseAgentRoster();",
  "scopeAfter": "(0,A.gh)(O.u)",
  "react": "h",
  "decoder": "MTKattentionDecode",
  "localMatch": "null,n.threadId",
  "remoteMatch": "null,n.taskId",
  "atomBefore": "h6=(0,A.un)(O.u,({get:e})=>{if",
  "atomAfter": "h6=(0,A.un)(O.u,({get:e})=>{e(MTKattentionPolicyAtom);if",
  "dockBefore": "o=\"work\"===t?(0,il.FT)({cloudThreadsAllowed:e(h5),localThreadsAllowed:(0,il.sV)(e(eJ.rQ)),threadKeys:s}):s;return r+",
  "notificationBefore": "event:\"turn-completed\",listener:n}),(t,a,r)=>{var i;",
  "notificationAfter": "event:\"turn-completed\",listener:n}),(t,a,r)=>{if(MTKattentionIgnored33106((0,pI.W$)(a),t.conversationId))return;var i;",
  "primaryOwner": "function eF(e){",
  "primaryReact": "s",
  "titleBefore": "nH=nT?\"loading\":nq,nW=",
  "titleAfter": "MTKattentionIgnoredForTask=MTKuseTaskAttention33106(eB,eN),nH=nT?\"loading\":nq,nW=",
  "pristinePrimary": [
    "nW=!nV&&(t_??!0===nb)",
    "hasUnreadTurn:!nV&&!0===nb"
  ],
  "patchedPrimary": [
    "nW=!MTKattentionIgnoredForTask&&!nV&&(t_??!0===nb)",
    "hasUnreadTurn:!MTKattentionIgnoredForTask&&!nV&&!0===nb"
  ]
};
attention33106.dockAfter=attention33106.dockBefore.replace(";return r+", ";o=o.filter(t=>!MTKattentionIgnoredThread33106(e,t));return r+");
export function runBuild33106({root,command,patchProfile}){
 const decoder=readRendererModule({file:path.join(root,'webview/assets/async/992878.a005cf454b.js'),id:'d6Ff',parameters:['e','t','n']});one(decoder,"Pc:l,Wz:s,z3:a");one(decoder,"return{kind:\"local\",key:a(n),threadId:n}");
 const app=rosterOwner33106(root),row=attentionRow33106(root);let source=readRendererModule(app),primary=readRendererModule(row);const p=attention33106;
 if(command==='check'&&!source.includes('globalThis.__MTK_AGENT_ROSTER__=Object.freeze(')){
  for(const fragment of ['function fU(){let e,t,n,a,r=(0,d.c)(11),',p.atomBefore,p.dockBefore,p.notificationBefore,"let l=(0,pI.W$)(a),c=_(t.conversationId,a)"])one(source,fragment);
  for(const fragment of[p.primaryOwner,p.titleBefore,...p.pristinePrimary])one(primary,fragment);
  return{state:'needs-apply',targets:[app.file,row.file].map(f=>path.relative(root,f))};
 }
 for(const s of ["A=n(\"Q840\")",'h=n("zd8w")','O=n("OWtl")','globalThis.__MTK_AGENT_ROSTER__=Object.freeze('])one(source,s);
 one(primary,'s=n("zd8w")');one(primary,'conversationId:eN,hostId:eB');
 const binding=';const MTKattentionDecode=n("d6Ff").Pc;';
 const applied=source.includes(p.appRootAfter)&&source.includes(p.dockAfter)&&source.includes(p.notificationAfter)&&source.includes(p.atomAfter)&&source.includes(binding)&&primary.includes(p.titleAfter)&&p.patchedPrimary.every(s=>primary.includes(s));
 if(!applied){if(source.includes('MTKattentionRosterBridge')||primary.includes('MTKuseTaskAttention'))throw Error('Partial attention module patch');for(const s of [p.appRootBefore,p.atomBefore,p.dockBefore,p.notificationBefore,"let l=(0,pI.W$)(a),c=_(t.conversationId,a)"])one(source,s);for(const s of[p.primaryOwner,p.titleBefore,...p.pristinePrimary])one(primary,s);
  if(command==='apply'){
   const changed=patchProfile(source,primary,p,false);source=changed.appSource.replace('var MTKattentionPolicyAtom;','var MTKattentionPolicyAtom=(0,A.vP)(O.u,0);')+binding;primary=changed.primarySource;
   writeRendererModule(app,source);writeRendererModule(row,primary);
  }
 }
 return{state:applied||command==='apply'?'applied':'needs-apply',targets:[app.file,row.file].map(f=>path.relative(root,f))};
}
function one(s,v){if(s.split(v).length!==2)throw Error('Upstream changed: attention module contract '+v)}
