import path from 'node:path';
import {readRendererModule,writeRendererModule} from '../../../src/renderer-module.mjs';
export const attributionOwner33981=root=>({file:path.join(root,'webview/assets/async/407859.53f2d155f9.js'),id:'TFbU',parameters:['e','t','n']});
export const attribution33981={
 owner:'function e5(e){let t,n,i,s=(0,l.c)(16),',
 appliedOwner:'function e5(e){let t,n,i,s=(0,l.c)(17),',
 metadataBefore:'j=(0,c._U)(null,r);return s[0]',
 metadataAfter:'j=(0,c._U)(null,r);let MTKtitle=(0,MTKcrossTaskState._U)(MTKtitleAtom,{hostId:y,threadId:o}),MTKsourceState=(0,MTKcrossTaskState._U)(MTKsourceThreadAtom,{hostId:y,threadId:o}),MTKsourceTask=y==="local"&&MTKsourceState!=null?{kind:"local",summary:MTKsourceState.summary}:null,MTKresolvedSender=MTKsenderFromSource(MTKtitle,MTKsourceTask,o);return s[0]',
 bindings:'const MTKtitleAtom=tm.HX,MTKsourceThreadAtom=tm.ok,MTKcrossTaskState=c;',
 accent:'const MTKdelegatedAccentColor=`var(--color-token-interactive-bg-accent-muted-context,rgba(51,156,255,.1))`;'
};
export function runBuild33981({root,command,currentHelper,attributionLabel}){
 const owner=attributionOwner33981(root);let source=readRendererModule(owner);
 for(const s of ['c=n("Q840")','tm=n("tl5a")','conversationId:r,sourceThreadId:o,sourceHostId:u,message:h,sentAtMs:f,cwd:g,hostId:x,','alignment:y,accentColor:u,message:p,','y=void 0===d?"end":d'])one(source,s);
 const metadata=readRendererModule({file:path.join(root,'webview/assets/async/710843.f4148803f3.js'),id:'tl5a',parameters:['e','t','n']});
 for(const s of ['HX:()=>e9,','ok:()=>A.ok','e9=(0,a.i1)(j.u,','n?.kind==="loaded"?n.title'])one(metadata,s);
 const helper=currentHelper()+attribution33981.accent;
 const applied=source.includes(helper)&&source.includes(attribution33981.metadataAfter)&&source.includes(attribution33981.bindings)&&(source.includes(attribution33981.appliedOwner)||source.includes(attribution33981.appliedOwner.replace('(17)','(19)')));
 if(!applied){if(source.includes('MTKresolvedSender')||source.includes('function MTKsender('))throw Error('Partial attribution module patch');
  const label=attributionLabel('a','t','t.props.children[0]');
  const pairs=[
   [attribution33981.owner,helper+attribution33981.appliedOwner],
   [attribution33981.metadataBefore,attribution33981.metadataAfter],
   [',s[2]=t):t=s[2],s[3]!==b',',s[2]=t):t=s[2],'+label.slice(0,-1)+',s[3]!==b'],
   ['s[14]!==n?(i=(0,a.jsx)(ee,','s[14]!==n||s[16]!==t?(i=(0,a.jsx)(ee,'],
   ['compactActions:w,onLabelClick:n}),s[7]=w','compactActions:w,onLabelClick:n,alignment:`end`,accentColor:MTKdelegatedAccentColor}),s[7]=w'],
   ['s[14]=n,s[15]=i','s[14]=n,s[16]=t,s[15]=i']
  ];for(const[b]of pairs)one(source,b);
  if(command==='apply'){for(const[b,a]of pairs)source=source.replace(b,()=>a);source+=';'+attribution33981.bindings;writeRendererModule(owner,source)}
 }
 return{state:applied||command==='apply'?'applied':'needs-apply',targets:[path.relative(root,owner.file)]}
}
function one(s,v){if(s.split(v).length!==2)throw Error('Upstream changed: attribution module contract '+v)}
