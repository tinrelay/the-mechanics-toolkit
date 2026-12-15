import path from 'node:path';import{readRendererModule,writeRendererModule}from '../../../src/renderer-module.mjs';import{rosterOwner41890}from '../../agent-roster/profiles/build41890.mjs';import{attributionOwner41890}from '../../cross-task-attribution/profiles/build41890.mjs';
const owner=(root,file,id,parameters=['e','t','n'])=>({file:path.join(root,'webview/assets/async',file),id,parameters});
export const paletteOwners41890=root=>({app:rosterOwner41890(root),room:owner(root,"300888.7535067018.js",'ZFPq'),fade:owner(root,"200711.b1f02adc66.js","KkZX"),fades:[{"file":"200711.b1f02adc66.js","id":"KkZX","parameters":["e","t","n"]},{"file":"226668.d86f6a0473.js","id":"KkZX","parameters":["e","t","n"]},{"file":"25127.1095652652.js","id":"KkZX","parameters":["e","t","n"]},{"file":"291136.21f116d5bb.js","id":"KkZX","parameters":["e","t","n"]},{"file":"352646.e30eb9be3e.js","id":"KkZX","parameters":["e","t","n"]},{"file":"354593.8adc8a8faf.js","id":"KkZX","parameters":["e","t","n"]},{"file":"360667.649810eb76.js","id":"KkZX","parameters":["e","t","n"]},{"file":"360885.90b4609b4d.js","id":"KkZX","parameters":["e","t","n"]},{"file":"496681.cb683ae240.js","id":"KkZX","parameters":["e","t","n"]},{"file":"599216.b25ad0a031.js","id":"KkZX","parameters":["e","t","n"]},{"file":"676719.847c153743.js","id":"KkZX","parameters":["e","t","n"]},{"file":"795642.76ecfa04b5.js","id":"KkZX","parameters":["e","t","n"]},{"file":"822085.bc20445469.js","id":"KkZX","parameters":["e","t","n"]},{"file":"832345.5104d7f7a2.js","id":"KkZX","parameters":["e","t","n"]},{"file":"838246.f512528d5e.js","id":"KkZX","parameters":["e","t","n"]},{"file":"895052.4938aab638.js","id":"KkZX","parameters":["e","t","n"]},{"file":"182276.7efd87b53f.js","id":"KkZX","parameters":["e","t","a"]},{"file":"332978.9344289e4f.js","id":"KkZX","parameters":["e","t","r"]},{"file":"35698.2c4464aad5.js","id":"KkZX","parameters":["e","t","r"]},{"file":"456490.b612126d44.js","id":"KkZX","parameters":["e","t","r"]},{"file":"499608.8a389d1af9.js","id":"KkZX","parameters":["e","t","r"]},{"file":"584359.1f6c7804fb.js","id":"KkZX","parameters":["e","t","r"]}].map(x=>owner(root,x.file,x.id,x.parameters)),footer:owner(root,"841092.457e822f90.js",'e7Wi',['e','t','r']),delegation:attributionOwner41890(root),group:owner(root,"471129.661820120b.js",'eQ5p'),local:owner(root,'471129.661820120b.js','qoE4'),localMenu:owner(root,"471129.661820120b.js",'JbIn'),remoteActions:owner(root,"296534.f192849dbc.js",'qK2L'),menus:['832892.134c440241.js'].map(f=>owner(root,f,'qZgX'))});
export function runBuild41890({root,command,buildPaletteHelper}){
 const decoder=readRendererModule(owner(root,"829970.1c7f37542e.js",'d6Ff'));if(count(decoder,"W:s,g:l,z:a")!==1)throw Error('Unknown sidebar key decoder export');
 const o=paletteOwners41890(root);let helper=buildPaletteHelper({name:'build-41890',agentRoster:true,helperReplacements:[['QSl.useEffect','p.useEffect']]});
 helper=helper.replace('t.getAttribute("data-app-action-sidebar-thread-id")', 'MTKpaletteNativeTaskId(t.getAttribute("data-app-action-sidebar-thread-id"))').replace('function MTKusePaletteBootstrap(', 'function MTKpaletteNativeTaskId(e){let t=MTKpaletteKeyDecode(e);return t?.kind==="local"?t.threadId:t?.kind==="remote"?t.taskId:e}function MTKusePaletteBootstrap(');
 const metadata='function MTKsidebarMetadata(e){for(let t of document.querySelectorAll("[data-app-action-sidebar-thread-row]"))if(t.getAttribute("data-app-action-sidebar-thread-id")===e)';
 if(count(helper,metadata)!==1)throw Error('Unknown palette sidebar metadata owner');
 helper=helper.replace(metadata,'function MTKsidebarMetadata(e){e=MTKpaletteNativeTaskId(e);for(let t of document.querySelectorAll("[data-app-action-sidebar-thread-row]"))if(MTKpaletteNativeTaskId(t.getAttribute("data-app-action-sidebar-thread-id"))===e)');

 const entries=[],add=(target,pairs)=>entries.push({owner:target,pairs,source:readRendererModule(target)});
 add(o.app,[["function bH(){MTKuseAgentRoster();","function bH(){MTKuseAgentRoster();MTKusePaletteBootstrap();"],[null,';const MTKpaletteKeyDecode=n("d6Ff").g;'+helper]]);
 add(o.room,[['ref:em,className:"relative h-full min-h-0"','ref:em,"data-mtk-palette-room-host":!0,"data-mtk-palette-thread-id":b??j,className:"relative h-full min-h-0"']]);
 for(const fade of o.fades){const source=readRendererModule(fade),matches=[...source.matchAll(/\(0,([\w$]+)\.jsx\)\(([\w$]+),\{"aria-hidden":!0,(?:"data-mtk-palette-bottom-fade":!0,)?className:t\}\)/g)];if(matches.length!==1)throw Error('Unknown fade owner '+fade.file);const before=`(0,${matches[0][1]}.jsx)(${matches[0][2]},{"aria-hidden":!0,className:t})`;add(fade,[[before,before.replace('className:t','"data-mtk-palette-bottom-fade":!0,className:t')]])}
 // The current composer paints its backdrop on footer pseudo-elements, independently of KkZX.
 add(o.footer,[['(0,n.jsx)(t1,{className:o.A("footer-A8ZvKV",','(0,n.jsx)(t1,{"data-mtk-palette-bottom-fade":!0,className:o.A("footer-A8ZvKV",']]);
 add(o.delegation,[['function th(e){let t,n,s,r,o=(0,l.c)(19),','function th(e){let t,n,s,r,o=(0,l.c)(21),'],['o[17]!==s?(r=(0,a.jsx)(ep,','o[17]!==s||o[19]!==MTKtitle||o[20]!==c?(r=(0,a.jsx)(ep,'],['alignment:`end`,accentColor:MTKdelegatedAccentColor','alignment:`end`,accentColor:MTKdelegatedAccentColor,paletteSourceTitle:MTKtitle,paletteSourceId:c'],['o[17]=s,o[18]=r','o[17]=s,o[19]=MTKtitle,o[20]=c,o[18]=r'],['c=(0,l.c)(23),{label:u,isFromDot:m','c=(0,l.c)(25),{label:u,isFromDot:m'],['onLabelClick:y}=e,w=','onLabelClick:y,paletteSourceTitle:MTKsourceTitle,paletteSourceId:MTKsourceId}=e,w='],['c[21]!==r?(d=(0,a.jsxs)("div",{className:i,children:[s,r]}),','c[21]!==r||c[23]!==MTKsourceTitle||c[24]!==MTKsourceId?(d=(0,a.jsxs)("div",{"data-mtk-palette-source-title":MTKsourceTitle??void 0,"data-mtk-palette-source-id":MTKsourceId??void 0,className:i,children:[s,r]}),'],['c[21]=r,c[22]=d','c[21]=r,c[23]=MTKsourceTitle,c[24]=MTKsourceId,c[22]=d']]);
 const protect='globalThis.__MTKsidebarArchiveProtected?.';
 add(o.group,[["selectedThreadKeys:b,threadKey:I}){if(b.length<2)return t;",`selectedThreadKeys:b,threadKey:I}){if(b.some(e=>${protect}(e)===!0))t=t.filter(e=>e.id!=="archive-thread"&&e.id!=="archive-task"&&e.id!=="delete-thread");if(b.length<2)return t;`]]);
 add(o.local,[['...t$?[eC.d(tq,{id:"archive-task",onSelect:()=>nP(!1)})]:[]','...t$&&!MTKsidebarArchiveProtected(b)?[eC.d(tq,{id:"archive-task",onSelect:()=>nP(!1)})]:[]'],['archive:null!=t&&(nR||nt)?()=>nP(!1):t,getMenuItems:','archive:MTKsidebarArchiveProtected(b)?null:null!=t&&(nR||nt)?()=>nP(!1):t,getMenuItems:']]);
 add(o.localMenu,[[',k.d(Y,{id:"archive-task",onSelect:ei})',',...MTKsidebarArchiveProtected(ee)?[]:[k.d(Y,{id:"archive-task",onSelect:ei})]']]);
 add(o.remoteActions,[['{archive:t,getMenuItems:td?p:void 0,','{archive:MTKsidebarArchiveProtected(tI??eI)?null:t,getMenuItems:td&&!MTKsidebarArchiveProtected(tI??eI)?p:void 0,']]);
 for(const target of o.menus){
  const before='Z=j?R.b(i,C,S,"header"===e.surface?e.returnFocusTo:void 0):{id:"archive-thread",onSelect:e.onArchive}',del='("sidebar"===a||null!=n)&&"hidden"!==r&&i.get(L.x,{hostId:c,threadId:s})';
  add(target,[[before,before.replace('=','='+protect+'(C)===!0?null:')],[del,del.replace('&&i.get(', '&&'+protect+'(s)!==!0&&i.get(')]]);
 }
 // A roster policy refresh invalidates each stock sidebar compiler cache.
 for(const[key,anchor,cache,compiler,size]of[['local','function ez(e){','tR','o',276],['remoteActions','function eo(e){','ej','a',143],['localMenu','Y:function(e){','Z','o',89]]){
  const entry=entries.find(e=>e.owner===o[key]);const tail=key==='remoteActions'?',':';',before=`${cache}=(0,${compiler}.c)(${size})${tail}`;
  entry.pairs.push([anchor,anchor+'const MTKarchiveEpoch=MTKuseSidebarArchivePolicy();'],[before,`${cache}=(0,${compiler}.c)(${size+1})${tail}${tail===';'?'const ':''}MTKarchiveCache=${cache}[${size}]!==MTKarchiveEpoch&&(${cache}.fill(Symbol.for("react.memo_cache_sentinel")),${cache}[${size}]=MTKarchiveEpoch)${tail}`],[null,';const MTKarchiveReact=n("AVZA"),MTKsidebarArchiveProtected=e=>globalThis.__MTKsidebarArchiveProtected?.(e)===!0;function MTKuseSidebarArchivePolicy(){return MTKarchiveReact.useSyncExternalStore(globalThis.__MTKsidebarArchiveSubscribe,globalThis.__MTKsidebarArchiveSnapshot,globalThis.__MTKsidebarArchiveSnapshot)}']);
 }
 if(command==='check'&&!entries[0].source.includes('MTKuseAgentRoster();')){
  const app=entries[0].source,delegation=readRendererModule(o.delegation);
  for(const fragment of ['function bH(){let ','p=n("AVZA")'])if(count(app,fragment)!==1)throw Error('Unknown pristine palette bootstrap');
  for(const fragment of ['function th(e){let t,n,s,r,o=(0,l.c)(19),','function ep(e){let t,n,i,s,r,d,c=(0,l.c)(23),','compactActions:v,onLabelClick:y}=e,w='])if(count(delegation,fragment)!==1)throw Error('Unknown pristine delegated palette owner');
  for(const e of entries.filter(e=>e.owner!==o.app&&e.owner!==o.delegation))for(const[b]of e.pairs)if(b!==null&&count(e.source,b)!==1)throw Error('Unknown pristine palette module '+e.owner.id+': '+b);
  return{state:'needs-apply',targets:[...new Set(entries.map(e=>path.relative(root,e.owner.file)))]};
 }
 const vectors=entries.flatMap(e=>e.pairs.map(([before,after])=>({green:count(paletteCanonical(e.source),after)===1,red:before===null?!e.source.includes(after):count(e.source,before)===1&&!e.source.includes(after)})));
 const applied=vectors.every(x=>x.green);if(!applied&&!vectors.every(x=>x.red)){
  const failed=entries.flatMap(e=>e.pairs.filter(([b,a])=>count(e.source,a)!==1&&(b===null?e.source.includes(a):count(e.source,b)!==1)).map(([b])=>e.owner.id+': '+b));throw Error('Unknown/partial palette module owners: '+failed.join('; '));
 }
 if(command==='apply'&&!applied)for(const e of entries){let s=e.source;for(const[b,a]of e.pairs)s=b===null?s+a:s.replace(b,()=>a);writeRendererModule(e.owner,s);}
 return{state:applied||command==='apply'?'applied':'needs-apply',targets:[...new Set(entries.map(e=>path.relative(root,e.owner.file)))]};
}
function count(s,v){return s.split(v).length-1}

// Incoming TinRelay owns the optional replacement bubble on this same wrapper.
function paletteCanonical(source){
 source=source.replace("function bH(){MTKuseAttentionBootstrap41890();","function bH(){");
 if(!source.includes('messageNode:MTKmessageNode}=e,w='))return source;
 return source.replace("c=(0,l.c)(27),{label:u,isFromDot:m","c=(0,l.c)(25),{label:u,isFromDot:m").replace('paletteSourceTitle:MTKsourceTitle,paletteSourceId:MTKsourceId,messageNode:MTKmessageNode}=e,w=','paletteSourceTitle:MTKsourceTitle,paletteSourceId:MTKsourceId}=e,w=');
}
