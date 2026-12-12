import path from 'node:path';
import {readRendererModule,writeRendererModule} from '../../../src/renderer-module.mjs';
export const attributionOwner38863=root=>({file:path.join(root,'webview/assets/async/210371.ee4247913a.js'),id:'YUQj',parameters:['e','t','n']});
export const attribution38863={
 owner:'function ti(e){let t,n,s,r,o=(0,a.c)(19),',
 appliedOwner:'function ti(e){let t,n,s,r,o=(0,a.c)(19),',
 metadataBefore:'let j=t;return(0,u.No)',
 metadataAfter:'let j=t;let MTKtitle=(0,MTKcrossTaskState._U)(MTKtitleAtom,{hostId:p??"local",threadId:d}),MTKsourceState=(0,MTKcrossTaskState._U)(MTKsourceThreadAtom,{hostId:p??"local",threadId:d}),MTKsourceTask=(p??"local")==="local"&&MTKsourceState!=null?{kind:"local",summary:MTKsourceState.summary}:null,MTKresolvedSender=MTKsenderFromSource(MTKtitle,MTKsourceTask,d);return(0,u.No)',
 bindings:'const MTKthreadAtoms=n("Biv6"),MTKtitleAtom=MTKthreadAtoms.HX,MTKsourceThreadAtom=MTKthreadAtoms.ok,MTKcrossTaskState=n("fo2r");',
 accent:'const MTKdelegatedAccentColor=`var(--color-token-interactive-bg-accent-muted-context,rgba(51,156,255,.1))`;'
};
export function runBuild38863({root,command,currentHelper,attributionLabel}){
 const owner=attributionOwner38863(root);let source=readRendererModule(owner);
 for(const value of ['E=n("M2br")','conversationId:c,sourceThreadId:d,sourceHostId:p,message:f,sentAtMs:g,cwd:x,hostId:v,','alignment:w,accentColor:m,message:f,','w=void 0===u?"end":u','function ts(e){'])one(source,value);
 const metadata=readRendererModule({file:path.join(root,'webview/assets/async/448563.6989a96064.js'),id:'Biv6',parameters:['e','t','n']});
 for(const value of ['HX:()=>e0,','ok:()=>E.ok','e0=(0,a.i1)(F.u,','n?.kind==="loaded"?n.title'])one(metadata,value);
 const helper=currentHelper()+attribution38863.accent;
 const applied=source.includes(helper)&&source.includes(attribution38863.metadataAfter)&&source.includes(attribution38863.bindings)&&source.includes('s=o[9],MTKresolvedSender!=null&&(s=()=>b((0,ta.v)(j,p??"local"))),o[10]!==w');
 if(!applied){if(source.includes('MTKresolvedSender')||source.includes('function MTKsender('))throw Error('Partial attribution module patch');
  const icon='("ChatGPT"===e6.C?(0,l.jsx)(e9.A,{className:"icon-2xs shrink-0"}):(0,l.jsx)(O.bF,{"aria-hidden":!1,asset16:e4.B,legacyIcon:e8.A,legacyClassName:"icon-2xs shrink-0"}))';
  const label=attributionLabel('l','n',icon);
  const pairs=[
   [attribution38863.owner,helper+attribution38863.appliedOwner],
   [attribution38863.metadataBefore,attribution38863.metadataAfter],
   [',o[5]=n):n=o[5],!1!==o[6]',',o[5]=n):n=o[5],'+label.slice(0,-1)+',!1!==o[6]'],
   ['s=o[9],o[10]!==w', 's=o[9],MTKresolvedSender!=null&&(s=()=>b((0,ta.v)(j,p??"local"))),o[10]!==w'],
   ['compactActions:w,onLabelClick:s}),o[10]=w','compactActions:w,onLabelClick:s,alignment:`end`,accentColor:MTKdelegatedAccentColor}),o[10]=w']
  ];for(const[before]of pairs)one(source,before);
  if(command==='apply'){for(const[before,after]of pairs)source=source.replace(before,()=>after);source+=';'+attribution38863.bindings;writeRendererModule(owner,source)}
 }
 return{state:applied||command==='apply'?'applied':'needs-apply',targets:[path.relative(root,owner.file)]}
}
function one(source,value){if(source.split(value).length!==2)throw Error('Upstream changed: attribution module contract '+value)}
