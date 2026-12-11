import path from 'node:path';
import {readRendererModule,writeRendererModule} from '../../../src/renderer-module.mjs';
export const attributionOwner36969=root=>({file:path.join(root,'webview/assets/async/407859.f15f319ef9.js'),id:'J0Em',parameters:['e','t','n']});
export const attribution36969={
 owner:'function ta(e){let t,n,s,r,o=(0,l.c)(19),',
 appliedOwner:'function ta(e){let t,n,s,r,o=(0,l.c)(19),',
 metadataBefore:'let j=t;return(0,d.No)',
 metadataAfter:'let j=t;let MTKtitle=(0,MTKcrossTaskState._U)(MTKtitleAtom,{hostId:p??"local",threadId:m}),MTKsourceState=(0,MTKcrossTaskState._U)(MTKsourceThreadAtom,{hostId:p??"local",threadId:m}),MTKsourceTask=(p??"local")==="local"&&MTKsourceState!=null?{kind:"local",summary:MTKsourceState.summary}:null,MTKresolvedSender=MTKsenderFromSource(MTKtitle,MTKsourceTask,m);return(0,d.No)',
 bindings:'const MTKthreadAtoms=n("tl5a"),MTKtitleAtom=MTKthreadAtoms.HX,MTKsourceThreadAtom=MTKthreadAtoms.ok,MTKcrossTaskState=n("xIlt");',
 accent:'const MTKdelegatedAccentColor=`var(--color-token-interactive-bg-accent-muted-context,rgba(51,156,255,.1))`;'
};
export function runBuild36969({root,command,currentHelper,attributionLabel}){
 const owner=attributionOwner36969(root);let source=readRendererModule(owner);
 for(const value of ['F=n("M2br")','conversationId:c,sourceThreadId:m,sourceHostId:p,message:h,sentAtMs:g,cwd:x,hostId:v,','alignment:y,accentColor:u,message:p,','y=void 0===d?"end":d','function tl(e){'])one(source,value);
 const metadata=readRendererModule({file:path.join(root,'webview/assets/async/952782.9d28e6f4fa.js'),id:'tl5a',parameters:['e','t','n']});
 for(const value of ['HX:()=>e8,','ok:()=>A.ok','e8=(0,a.i1)(j.u,','n?.kind==="loaded"?n.title'])one(metadata,value);
 const helper=currentHelper()+attribution36969.accent;
 const applied=source.includes(helper)&&source.includes(attribution36969.metadataAfter)&&source.includes(attribution36969.bindings)&&source.includes('s=o[9],MTKresolvedSender!=null&&(s=()=>b((0,tn.v)(j,p??"local"))),o[10]!==w');
 if(!applied){if(source.includes('MTKresolvedSender')||source.includes('function MTKsender('))throw Error('Partial attribution module patch');
  const icon='("ChatGPT"===e7.C?(0,a.jsx)(e6.A,{className:"icon-2xs shrink-0"}):(0,a.jsx)(L.bF,{"aria-hidden":!1,asset16:e3.B,legacyIcon:e4.A,legacyClassName:"icon-2xs shrink-0"}))';
  const label=attributionLabel('a','n',icon);
  const pairs=[
   [attribution36969.owner,helper+attribution36969.appliedOwner],
   [attribution36969.metadataBefore,attribution36969.metadataAfter],
   [',o[5]=n):n=o[5],!1!==o[6]',',o[5]=n):n=o[5],'+label.slice(0,-1)+',!1!==o[6]'],
   ['s=o[9],o[10]!==w', 's=o[9],MTKresolvedSender!=null&&(s=()=>b((0,tn.v)(j,p??"local"))),o[10]!==w'],
   ['compactActions:w,onLabelClick:s}),o[10]=w','compactActions:w,onLabelClick:s,alignment:`end`,accentColor:MTKdelegatedAccentColor}),o[10]=w']
  ];for(const[before]of pairs)one(source,before);
  if(command==='apply'){for(const[before,after]of pairs)source=source.replace(before,()=>after);source+=';'+attribution36969.bindings;writeRendererModule(owner,source)}
 }
 return{state:applied||command==='apply'?'applied':'needs-apply',targets:[path.relative(root,owner.file)]}
}
function one(source,value){if(source.split(value).length!==2)throw Error('Upstream changed: attribution module contract '+value)}
