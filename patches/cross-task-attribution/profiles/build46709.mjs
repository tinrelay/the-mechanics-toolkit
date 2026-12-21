import path from 'node:path';
import {readRendererModule,writeRendererModule} from '../../../src/renderer-module.mjs';
export const attributionOwner46709=root=>({file:path.join(root,'webview/assets/async/16798.7086727938.js'),id:'htbW',parameters:['e','t','n']});
export const attribution46709={
 owner:'function tx(e){let t,n,s,r,o,d,c,p,f=(0,l.c)(19);',
 metadataBefore:'let x=r;return u.N',
 metadataAfter:'let x=r;let MTKtitle=MTKcrossTaskState._(MTKtitleAtom,{hostId:n??"local",threadId:s}),MTKsourceState=MTKcrossTaskState._(MTKsourceThreadAtom,{hostId:n??"local",threadId:s}),MTKsourceTask=(n??"local")==="local"&&MTKsourceState!=null?{kind:"local",summary:MTKsourceState.summary}:null,MTKresolvedSender=MTKsenderFromSource(MTKtitle,MTKsourceTask,s);return u.N',
 bindings:'const MTKthreadAtoms=n("Biv6"),MTKtitleAtom=MTKthreadAtoms.QR,MTKsourceThreadAtom=MTKthreadAtoms.hO,MTKcrossTaskState=n("fo2r");',
 accent:'const MTKdelegatedAccentColor=`var(--color-token-interactive-bg-accent-muted-context,rgba(51,156,255,.1))`;'
};
export function runBuild46709({root,command,currentHelper,attributionLabel}){
 const owner=attributionOwner46709(root);let source=readRendererModule(owner);
 for(const value of ['E=n("M2br")','{sourceThreadId:s,sourceHostId:n,...t}=e','let g=h.Ic()','o=m.uL(s),r=m.cb(o)','isFromDot:y,message:f,','y=void 0!==m&&m','function tv(e){'])one(source,value);
 const metadata=readRendererModule({file:path.join(root,'webview/assets/async/749749.6870f08d49.js'),id:'Biv6',parameters:['e','t','n']});
 for(const value of ['QR:()=>eJ,','hO:()=>I.o','eJ=a.i(F.u,','n?.kind==="loaded"?n.title'])one(metadata,value);
 const helper=currentHelper()+attribution46709.accent;
 const icon='("ChatGPT"===tn.C?(0,a.jsx)(td.A,{className:"icon-2xs shrink-0"}):(0,a.jsx)(W.b,{"aria-hidden":!1,asset16:tt.B,legacyIcon:to.A,legacyClassName:"icon-2xs shrink-0"}))';
 const label=attributionLabel('a','d',icon);
 const p=attribution46709;
 const pairs=[
  [p.owner,helper+p.owner],[p.metadataBefore,p.metadataAfter],
  ['d=f[10],!1!==f[11]', 'd=f[10],'+label.slice(0,-1)+',!1!==f[11]'],
  ['c=f[14],f[15]!==t','c=f[14],MTKresolvedSender!=null&&(c=()=>g(x)),f[15]!==t'],
  ['label:d,onLabelClick:c','label:d,onLabelClick:c,alignment:`end`,accentColor:MTKdelegatedAccentColor']
 ];
 const applied=pairs.every(([,a])=>source.includes(a))&&source.includes(p.bindings);
 if(!applied){if(source.includes('MTKresolvedSender')||source.includes('function MTKsender('))throw Error('Partial attribution module patch');
  for(const[before]of pairs)one(source,before);
  if(command==='apply'){for(const[before,after]of pairs)source=source.replace(before,()=>after);source+=';'+attribution46709.bindings;writeRendererModule(owner,source)}
 }
 return{state:applied||command==='apply'?'applied':'needs-apply',targets:[path.relative(root,owner.file)]}
}
function one(source,value){if(source.split(value).length!==2)throw Error('Upstream changed: attribution module contract '+value)}
