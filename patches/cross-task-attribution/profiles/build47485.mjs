import path from 'node:path';
import {readRendererModule,writeRendererModule} from '../../../src/renderer-module.mjs';
export const attributionOwner47485=root=>({file:path.join(root,'webview/assets/async/509236.8d4d50043d.js'),id:'b4Sa',parameters:['e','t','n']});
export const attribution47485={
 owner:'function tv(e){let t,n,o,l,s,u,c,h,f=(0,i.c)(19);',
 metadataBefore:'let _=l;return d.N',
 metadataAfter:'let _=l;let MTKtitle=MTKcrossTaskState._(MTKtitleAtom,{hostId:n??"local",threadId:o}),MTKsourceState=MTKcrossTaskState._(MTKsourceThreadAtom,{hostId:n??"local",threadId:o}),MTKsourceTask=(n??"local")==="local"&&MTKsourceState!=null?{kind:"local",summary:MTKsourceState.summary}:null,MTKresolvedSender=MTKsenderFromSource(MTKtitle,MTKsourceTask,o);return d.N',
 bindings:'const MTKthreadAtoms=n("qFGj"),MTKtitleAtom=MTKthreadAtoms.QR,MTKsourceThreadAtom=MTKthreadAtoms.hO,MTKcrossTaskState=n("KQsa");',
 accent:'const MTKdelegatedAccentColor=`var(--color-token-interactive-bg-accent-muted-context,rgba(51,156,255,.1))`;'
};
export function runBuild47485({root,command,currentHelper,attributionLabel}){
 const owner=attributionOwner47485(root);let source=readRendererModule(owner);
 for(const value of ['U=n("rjw8")','{sourceThreadId:o,sourceHostId:n,...t}=e','let g=m.Ic()','s=p.uL(o),l=p.cb(s)','isFromDot:y,message:f,','y=void 0!==p&&p','function ty(e){'])one(source,value);
 const metadata=readRendererModule({file:path.join(root,'webview/assets/async/509236.8d4d50043d.js'),id:'qFGj',parameters:['e','t','n']});
 for(const value of ['QR:()=>eJ,','hO:()=>I.o','eJ=a.i(G.u,','n?.kind==="loaded"?n.title'])one(metadata,value);
 const helper=currentHelper()+attribution47485.accent;
 const icon='("ChatGPT"===tr.C?(0,r.jsx)(tc.A,{className:"icon-2xs shrink-0"}):(0,r.jsx)(F.b,{"aria-hidden":!1,asset16:tn.B,legacyIcon:tu.A,legacyClassName:"icon-2xs shrink-0"}))';
 const label=attributionLabel('r','u',icon);
 const p=attribution47485;
 const pairs=[
  [p.owner,helper+p.owner],[p.metadataBefore,p.metadataAfter],
  ['u=f[10],!1!==f[11]', 'u=f[10],'+label.slice(0,-1)+',!1!==f[11]'],
  ['c=f[14],f[15]!==t','c=f[14],MTKresolvedSender!=null&&(c=()=>g(_)),f[15]!==t'],
  ['label:u,onLabelClick:c','label:u,onLabelClick:c,alignment:`end`,accentColor:MTKdelegatedAccentColor']
 ];
 const applied=pairs.every(([,a])=>source.includes(a))&&source.includes(p.bindings);
 if(!applied){if(source.includes('MTKresolvedSender')||source.includes('function MTKsender('))throw Error('Partial attribution module patch');
  for(const[before]of pairs)one(source,before);
  if(command==='apply'){for(const[before,after]of pairs)source=source.replace(before,()=>after);source+=';'+attribution47485.bindings;writeRendererModule(owner,source)}
 }
 return{state:applied||command==='apply'?'applied':'needs-apply',targets:[path.relative(root,owner.file)]}
}
function one(source,value){if(source.split(value).length!==2)throw Error('Upstream changed: attribution module contract '+value)}
