import path from 'node:path';import{readRendererModule,writeRendererModule}from '../../../src/renderer-module.mjs';import{rosterOwner38863}from '../../agent-roster/profiles/build38863.mjs';
export const attentionRow38863=root=>({file:path.join(root,'webview/assets/async/510451.b4b4995802.js'),id:'GnPs',parameters:['e','t','n']});
export const attention38863={
  "suffix": "38863",
  "appRootBefore": "function bs(){MTKuseAgentRoster();",
  "appRootAfter": "function bs(){MTKuseAttentionBootstrap38863();MTKuseAgentRoster();",
  "scopeAfter": "(0,O.gh)(D.u)",
  "react": "h",
  "decoder": "MTKattentionDecode",
  "localMatch": "null,n.threadId",
  "remoteMatch": "null,n.taskId",
  "atomBefore": "fE=(0,nw.Ee)(D.u,(e,{get:t})=>e.derived$(null,()=>{let",
  "atomAfter": "fE=(0,nw.Ee)(D.u,(e,{get:t})=>e.derived$(null,()=>{t(MTKattentionPolicyAtom);let",
  "dockBefore": "l=\"work\"===t(cY.lP)?(0,lg.FT)({cloudThreadsAllowed:t(fw),localThreadsAllowed:(0,lg.sV)(t(tt.rQ)),threadKeys:i}):i;return n.unreadRunCount+",
  "notificationBefore": "event:\"turn-completed\",listener:n}),(t,a,r)=>{var i;",
  "notificationAfter": "event:\"turn-completed\",listener:n}),(t,a,r)=>{if(MTKattentionIgnored38863((0,fQ.W$)(a),t.conversationId))return;var i;",
  "primaryOwner": "function eH(e){",
  "primaryReact": "u",
  "titleBefore": "nE=ny?\"loading\":n_,nL=",
  "titleAfter": "MTKattentionIgnoredForTask=MTKuseTaskAttention38863(eH,eL),nE=ny?\"loading\":n_,nL=",
  "pristinePrimary": [
    "nL=!nN&&(tS??!0===nh)",
    "hasUnreadTurn:!nN&&!0===nh"
  ],
  "patchedPrimary": [
    "nL=!MTKattentionIgnoredForTask&&!nN&&(tS??!0===nh)",
    "hasUnreadTurn:!MTKattentionIgnoredForTask&&!nN&&!0===nh"
  ]
};
attention38863.dockAfter=attention38863.dockBefore.replace(";return n.unreadRunCount+", ";l=l.filter(e=>!MTKattentionIgnoredThread38863(t,e));return n.unreadRunCount+");
export function runBuild38863({root,command,patchProfile}){
 const decoder=readRendererModule({file:path.join(root,'webview/assets/async/897228.23e5da3446.js'),id:'d6Ff',parameters:['e','t','n']});one(decoder,"Pc:l,Wz:s,z3:a");one(decoder,"return{kind:\"local\",key:a(n),threadId:n}");
 const app=rosterOwner38863(root),row=attentionRow38863(root);let source=readRendererModule(app),primary=readRendererModule(row);const p=attention38863;
 if(command==='check'&&!source.includes('globalThis.__MTK_AGENT_ROSTER__=Object.freeze(')){
  for(const fragment of ['function bs(){let ',p.atomBefore,p.dockBefore,p.notificationBefore,"let o=(0,fQ.W$)(a),c=x(t.conversationId,a)"])one(source,fragment);
  for(const fragment of[p.primaryOwner,p.titleBefore,...p.pristinePrimary])one(primary,fragment);
  return{state:'needs-apply',targets:[app.file,row.file].map(f=>path.relative(root,f))};
 }
 for(const s of ["O=n(\"fo2r\")",'h=n("AApV")','D=n("OWtl")','globalThis.__MTK_AGENT_ROSTER__=Object.freeze('])one(source,s);
 one(primary,'u=n("AApV")');one(primary,'conversationId:eL,hostId:eH');
 const binding=';const MTKattentionDecode=n("d6Ff").Pc;';
 const applied=source.includes(p.appRootAfter)&&source.includes(p.dockAfter)&&source.includes(p.notificationAfter)&&source.includes(p.atomAfter)&&source.includes(binding)&&primary.includes(p.titleAfter)&&p.patchedPrimary.every(s=>primary.includes(s));
 if(!applied){if(source.includes('MTKattentionRosterBridge')||primary.includes('MTKuseTaskAttention'))throw Error('Partial attention module patch');for(const s of [p.appRootBefore,p.atomBefore,p.dockBefore,p.notificationBefore,"let o=(0,fQ.W$)(a),c=x(t.conversationId,a)"])one(source,s);for(const s of[p.primaryOwner,p.titleBefore,...p.pristinePrimary])one(primary,s);
  if(command==='apply'){
   const changed=patchProfile(source,primary,p,false);source=changed.appSource.replace('var MTKattentionPolicyAtom;','var MTKattentionPolicyAtom=(0,O.vP)(D.u,0);')+binding;primary=changed.primarySource;
   writeRendererModule(app,source);writeRendererModule(row,primary);
  }
 }
 return{state:applied||command==='apply'?'applied':'needs-apply',targets:[app.file,row.file].map(f=>path.relative(root,f))};
}
function one(s,v){if(s.split(v).length!==2)throw Error('Upstream changed: attention module contract '+v)}
