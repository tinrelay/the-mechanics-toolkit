import path from 'node:path';import{readRendererModule,writeRendererModule}from '../../../src/renderer-module.mjs';import{rosterOwner36969}from '../../agent-roster/profiles/build36969.mjs';
export const attentionRow36969=root=>({file:path.join(root,'webview/assets/async/364303.7687d81fbf.js'),id:'GnPs',parameters:['e','t','n']});
export const attention36969={
  "suffix": "36969",
  "appRootBefore": "function yZ(){MTKuseAgentRoster();",
  "appRootAfter": "function yZ(){MTKuseAttentionBootstrap36969();MTKuseAgentRoster();",
  "scopeAfter": "(0,T.gh)(L.u)",
  "react": "p",
  "decoder": "MTKattentionDecode",
  "localMatch": "null,n.threadId",
  "remoteMatch": "null,n.taskId",
  "atomBefore": "fc=(0,T.un)(L.u,({get:e})=>{let",
  "atomAfter": "fc=(0,T.un)(L.u,({get:e})=>{e(MTKattentionPolicyAtom);let",
  "dockBefore": "l=\"work\"===e(cG.lP)?(0,lh.FT)({cloudThreadsAllowed:e(fs),localThreadsAllowed:(0,lh.sV)(e(e3.rQ)),threadKeys:i}):i;return n.unreadRunCount+",
  "notificationBefore": "event:\"turn-completed\",listener:n}),(t,a,r)=>{var i;",
  "notificationAfter": "event:\"turn-completed\",listener:n}),(t,a,r)=>{if(MTKattentionIgnored36969((0,fN.W$)(a),t.conversationId))return;var i;",
  "primaryOwner": "function eB(e){",
  "primaryReact": "s",
  "titleBefore": "nE=nk?\"loading\":nL,nB=",
  "titleAfter": "MTKattentionIgnoredForTask=MTKuseTaskAttention36969(eU,eP),nE=nk?\"loading\":nL,nB=",
  "pristinePrimary": [
    "nB=!n_&&(tM??!0===nh)",
    "hasUnreadTurn:!n_&&!0===nh"
  ],
  "patchedPrimary": [
    "nB=!MTKattentionIgnoredForTask&&!n_&&(tM??!0===nh)",
    "hasUnreadTurn:!MTKattentionIgnoredForTask&&!n_&&!0===nh"
  ]
};
attention36969.dockAfter=attention36969.dockBefore.replace(";return n.unreadRunCount+", ";l=l.filter(t=>!MTKattentionIgnoredThread36969(e,t));return n.unreadRunCount+");
export function runBuild36969({root,command,patchProfile}){
 const decoder=readRendererModule({file:path.join(root,'webview/assets/async/620656.1298e6f5b8.js'),id:'d6Ff',parameters:['e','t','n']});one(decoder,"Pc:l,Wz:s,z3:a");one(decoder,"return{kind:\"local\",key:a(n),threadId:n}");
 const app=rosterOwner36969(root),row=attentionRow36969(root);let source=readRendererModule(app),primary=readRendererModule(row);const p=attention36969;
 if(command==='check'&&!source.includes('globalThis.__MTK_AGENT_ROSTER__=Object.freeze(')){
  for(const fragment of ['function yZ(){let ',p.atomBefore,p.dockBefore,p.notificationBefore,"let o=(0,fN.W$)(a),c=_(t.conversationId,a)"])one(source,fragment);
  for(const fragment of[p.primaryOwner,p.titleBefore,...p.pristinePrimary])one(primary,fragment);
  return{state:'needs-apply',targets:[app.file,row.file].map(f=>path.relative(root,f))};
 }
 for(const s of ["T=n(\"xIlt\")",'p=n("zd8w")','L=n("OWtl")','globalThis.__MTK_AGENT_ROSTER__=Object.freeze('])one(source,s);
 one(primary,'s=n("zd8w")');one(primary,'conversationId:eP,hostId:eU');
 const binding=';const MTKattentionDecode=n("d6Ff").Pc;';
 const applied=source.includes(p.appRootAfter)&&source.includes(p.dockAfter)&&source.includes(p.notificationAfter)&&source.includes(p.atomAfter)&&source.includes(binding)&&primary.includes(p.titleAfter)&&p.patchedPrimary.every(s=>primary.includes(s));
 if(!applied){if(source.includes('MTKattentionRosterBridge')||primary.includes('MTKuseTaskAttention'))throw Error('Partial attention module patch');for(const s of [p.appRootBefore,p.atomBefore,p.dockBefore,p.notificationBefore,"let o=(0,fN.W$)(a),c=_(t.conversationId,a)"])one(source,s);for(const s of[p.primaryOwner,p.titleBefore,...p.pristinePrimary])one(primary,s);
  if(command==='apply'){
   const changed=patchProfile(source,primary,p,false);source=changed.appSource.replace('var MTKattentionPolicyAtom;','var MTKattentionPolicyAtom=(0,T.vP)(L.u,0);')+binding;primary=changed.primarySource;
   writeRendererModule(app,source);writeRendererModule(row,primary);
  }
 }
 return{state:applied||command==='apply'?'applied':'needs-apply',targets:[app.file,row.file].map(f=>path.relative(root,f))};
}
function one(s,v){if(s.split(v).length!==2)throw Error('Upstream changed: attention module contract '+v)}
