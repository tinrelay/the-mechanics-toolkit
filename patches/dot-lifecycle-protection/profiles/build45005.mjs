import path from 'node:path';import{readRendererModule,writeRendererModule}from '../../../src/renderer-module.mjs';import{rosterOwner45005}from '../../agent-roster/profiles/build45005.mjs';
const owner=(root,file,id,parameters=['e','t','n'])=>({file:path.join(root,'webview/assets/async',file),id,parameters});
export function dotOwners45005(root){return{policy:rosterOwner45005(root),deletion:owner(root,'749749.26d6a92a2e.js','tLki'),menus:[owner(root,'986603.e3af34dfa4.js','SeWp')],rebootMenus:[owner(root,'986603.e3af34dfa4.js','j4fy')],reboot:owner(root,'775336.052df78af5.js','PSog',['e','t','s'])}}
export function dotHelper45005(helper){return helper.replace('e.query.getData(UC,t)?.id','e.query.getData(MTKdotMetadata,MTKdotNormalize(t))?.id')}
export function runBuild45005({root,command,helper}){
 const o=dotOwners45005(root),h=dotHelper45005(helper),entries=[];
 const policy=readRendererModule(o.policy),binding=';const MTKdotMetadata=n("TYK1").cloudAeonByThreadId$,MTKdotNormalize=n("wS3P").uL;';
 if(command==='apply'&&!policy.includes('globalThis.__MTK_AGENT_ROSTER__=Object.freeze('))throw Error('Dot protection requires roster');
 entries.push({owner:o.policy,source:policy,pairs:[[null,binding+h]]});
 const deletion=readRendererModule(o.deletion);
 one(deletion,'let r=m.K(e,n.threadId);if(r?.id!==t)throw Error("The Dot deletion target is no longer current")');
 entries.push({owner:o.deletion,source:deletion,pairs:[["function E(e,t,n,E,I){","function E(e,t,n,E,I){if(globalThis.__MTK_DOT_POLICY__.protected(\"delete\",t))return;"],["if(!R()||e.get(g.k,T).has(n.threadId))return;","if(globalThis.__MTK_DOT_POLICY__.protected(\"delete\",t)||!R()||e.get(g.k,T).has(n.threadId))return;"]]});
 for(const [index,target]of o.menus.entries()){
  const source=readRendererModule(target),names=['s','r','i','l'];
  const [open,param,thread,metadata]=names;
  one(source,`${metadata}=${target.parameters.at(-1)}("TYK1")`);
  const before=`async function ${open}(e,t,${param}=e.get(${thread}.n9,t),o){`,menuBefore=`b:function(e,t,n,i){`;
  entries.push({owner:target,source,pairs:[[before,before+`if(globalThis.__MTK_DOT_POLICY__.protected("delete",${metadata}.K(e,t)?.id,t))return;`],[menuBefore,menuBefore+`if(globalThis.__MTK_DOT_POLICY__.protected("delete",${metadata}.K(e,t)?.id,t))return null;`]]});
 }
 for(const[index,target]of o.rebootMenus.entries()){
  const source=readRendererModule(target);
  const before='function g(e,t,n=s.c(e,t)){';
  one(source,'m.D(e,t,u)?{id:"reboot-orbit"');
  entries.push({owner:target,source,pairs:[[before,before+'if(globalThis.__MTK_DOT_POLICY__.rebootProtected(e,t))return null;']]});
 }
 const reboot=readRendererModule(o.reboot);
 const request='t=async()=>{let e={expectedIdentity:{accountId:N,userId:v},',guard='globalThis.__MTK_DOT_POLICY__.assertReboot(E,K);';
 const current='assertRequestCurrent:()=>{if(!y.D(E,K,W))';
 entries.push({owner:o.reboot,source:reboot,pairs:[[request,request.replace('{let','{'+guard+'let')],[current,current.replace('{if','{'+guard+'if')]]});
 const vectors=entries.flatMap(e=>e.pairs.map(([before,after])=>({green:count(e.source,after)===1,red:before===null?!e.source.includes('MTKdotLifecyclePolicy'):count(e.source,before)===1&&!e.source.includes(after)})));
 const applied=vectors.every(x=>x.green);if(!applied&&!vectors.every(x=>x.red))throw Error('Partial dot lifecycle module patch: '+entries.flatMap(e=>e.pairs.filter(([b,a])=>b!==null&&count(e.source,b)!==1&&count(e.source,a)!==1).map(([b])=>e.owner.id+': '+b)).join('; '));
 if(command==='apply'&&!applied)for(const e of entries){let s=e.source;for(const[before,after]of e.pairs)s=before===null?s+after:s.replace(before,()=>after);writeRendererModule(e.owner,s);}
 return{state:applied||command==='apply'?'applied':'needs-apply',targets:[...new Set(entries.map(e=>path.relative(root,e.owner.file)))]};
}
function count(s,v){return s.split(v).length-1}function one(s,v){if(count(s,v)!==1)throw Error('Upstream changed: dot module contract '+v)}
