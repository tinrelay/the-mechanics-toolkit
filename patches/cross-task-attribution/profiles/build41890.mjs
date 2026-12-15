import path from 'node:path';
import {readRendererModule,writeRendererModule} from '../../../src/renderer-module.mjs';
export const attributionOwner41890=root=>({file:path.join(root,'webview/assets/async/984686.ea0aec3ee4.js'),id:'VWYj',parameters:['e','t','n']});
export const attribution41890={
 owner:'function th(e){let t,n,s,r,o=(0,l.c)(19),',
 appliedOwner:'function th(e){let t,n,s,r,o=(0,l.c)(19),',
 metadataBefore:'let b=t;return u.N',
 metadataAfter:'let b=t;let MTKtitle=(0,MTKcrossTaskState._)(MTKtitleAtom,{hostId:p??"local",threadId:c}),MTKsourceState=(0,MTKcrossTaskState._)(MTKsourceThreadAtom,{hostId:p??"local",threadId:c}),MTKsourceTask=(p??"local")==="local"&&MTKsourceState!=null?{kind:"local",summary:MTKsourceState.summary}:null,MTKresolvedSender=MTKsenderFromSource(MTKtitle,MTKsourceTask,c);return u.N',
 bindings:'const MTKthreadAtoms=n("Biv6"),MTKtitleAtom=MTKthreadAtoms.QR,MTKsourceThreadAtom=MTKthreadAtoms.hO,MTKcrossTaskState=n("fo2r");',
 accent:'const MTKdelegatedAccentColor=`var(--color-token-interactive-bg-accent-muted-context,rgba(51,156,255,.1))`;'
};
export function runBuild41890({root,command,currentHelper,attributionLabel}){
 const owner=attributionOwner41890(root);let source=readRendererModule(owner);
 for(const value of ['D=n("M2br")','conversationId:d,sourceThreadId:c,sourceHostId:p,message:f,sentAtMs:h,cwd:x,hostId:v,','isFromDot:w,message:f,','w=void 0!==m&&m','function tg(e){'])one(source,value);
 const metadata=readRendererModule({file:path.join(root,'webview/assets/async/785732.dc176e03e0.js'),id:'Biv6',parameters:['e','t','n']});
 for(const value of ['QR:()=>e0,','hO:()=>I.o','e0=a.i(F.u,','n?.kind==="loaded"?n.title'])one(metadata,value);
 const helper=currentHelper()+attribution41890.accent;
 const applied=source.includes(helper)&&source.includes(attribution41890.metadataAfter)&&source.includes(attribution41890.bindings)&&source.includes('s=o[9],MTKresolvedSender!=null&&(s=()=>C(tf.v(b,p??"local"))),o[10]!==w');
 if(!applied){if(source.includes('MTKresolvedSender')||source.includes('function MTKsender('))throw Error('Partial attribution module patch');
  const icon='("ChatGPT"===tr.C?(0,a.jsx)(td.A,{className:"icon-2xs shrink-0"}):(0,a.jsx)(W.b,{"aria-hidden":!1,asset16:ts.B,legacyIcon:to.A,legacyClassName:"icon-2xs shrink-0"}))';
  const label=attributionLabel('a','n',icon);
  const pairs=[
   [attribution41890.owner,helper+attribution41890.appliedOwner],
   [attribution41890.metadataBefore,attribution41890.metadataAfter],
   [',o[5]=n):n=o[5],!1!==o[6]',',o[5]=n):n=o[5],'+label.slice(0,-1)+',!1!==o[6]'],
   ['s=o[9],o[10]!==w', 's=o[9],MTKresolvedSender!=null&&(s=()=>C(tf.v(b,p??"local"))),o[10]!==w'],
   ['compactActions:w,onLabelClick:s}),o[10]=w','compactActions:w,onLabelClick:s,alignment:`end`,accentColor:MTKdelegatedAccentColor}),o[10]=w']
  ];for(const[before]of pairs)one(source,before);
  if(command==='apply'){for(const[before,after]of pairs)source=source.replace(before,()=>after);source+=';'+attribution41890.bindings;writeRendererModule(owner,source)}
 }
 return{state:applied||command==='apply'?'applied':'needs-apply',targets:[path.relative(root,owner.file)]}
}
function one(source,value){if(source.split(value).length!==2)throw Error('Upstream changed: attribution module contract '+value)}
