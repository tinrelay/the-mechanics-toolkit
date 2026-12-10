import path from 'node:path';import{readRendererModule,writeRendererModule}from '../../../src/renderer-module.mjs';import{rosterOwner33981}from '../../agent-roster/profiles/build33981.mjs';import{attributionOwner33981}from '../../cross-task-attribution/profiles/build33981.mjs';
const owner=(root,file,id,parameters=['e','t','n'])=>({file:path.join(root,'webview/assets/async',file),id,parameters});
export const paletteOwners33981=root=>({app:rosterOwner33981(root),room:owner(root,'410790.b622de78be.js','JDGj'),fade:owner(root,'21977.0dea8257fb.js','KkZX'),fades:[{"file":"21977.0dea8257fb.js","id":"KkZX","parameters":["e","t","n"]},{"file":"222344.a1204cc5d5.js","id":"KkZX","parameters":["e","t","n"]},{"file":"275320.b3621614b4.js","id":"KkZX","parameters":["e","t","n"]},{"file":"525622.19546e8754.js","id":"KkZX","parameters":["e","t","n"]},{"file":"593767.9b3cd63228.js","id":"KkZX","parameters":["e","t","n"]},{"file":"59502.1e2ea41cbc.js","id":"KkZX","parameters":["e","t","n"]},{"file":"617170.2a375a7267.js","id":"KkZX","parameters":["e","t","n"]},{"file":"700405.4cf7080fc6.js","id":"KkZX","parameters":["e","t","n"]},{"file":"73867.b3dc2ea0c8.js","id":"KkZX","parameters":["e","t","n"]},{"file":"75745.a9c9d43284.js","id":"KkZX","parameters":["e","t","r"]},{"file":"811475.0e4a5e095f.js","id":"KkZX","parameters":["e","t","n"]},{"file":"837558.27d26b574f.js","id":"KkZX","parameters":["e","t","n"]},{"file":"88165.23267fa0d0.js","id":"KkZX","parameters":["e","t","r"]},{"file":"97047.5e417c888d.js","id":"KkZX","parameters":["e","t","n"]}].map(x=>owner(root,x.file,x.id,x.parameters)),footer:owner(root,'674184.8c1dcf9225.js','VGpT',['e','t','r']),delegation:attributionOwner33981(root),group:owner(root,'134139.5b191c4331.js','eQ5p'),local:owner(root,'134139.5b191c4331.js','eqGZ'),localMenu:owner(root,'134139.5b191c4331.js','JbIn'),remoteActions:owner(root,'358928.96a46114dd.js','qK2L'),menus:['471688.91d832a7d0.js','517449.4152d8357f.js'].map(f=>owner(root,f,'eYmN'))});
export function runBuild33981({root,command,buildPaletteHelper}){
 const decoder=readRendererModule(owner(root,'766965.5c9c8179e0.js','d6Ff'));if(count(decoder,"Pc:l,Wz:s,z3:a")!==1)throw Error('Unknown sidebar key decoder export');
 const o=paletteOwners33981(root);let helper=buildPaletteHelper({name:'build-33981',agentRoster:true,helperReplacements:[['QSl.useEffect','p.useEffect']]});
 helper=helper.replace('t.getAttribute("data-app-action-sidebar-thread-id")', 'MTKpaletteNativeTaskId(t.getAttribute("data-app-action-sidebar-thread-id"))').replace('function MTKusePaletteBootstrap(', 'function MTKpaletteNativeTaskId(e){let t=MTKpaletteKeyDecode(e);return t?.kind==="local"?t.threadId:t?.kind==="remote"?t.taskId:e}function MTKusePaletteBootstrap(');
 const metadata='function MTKsidebarMetadata(e){for(let t of document.querySelectorAll("[data-app-action-sidebar-thread-row]"))if(t.getAttribute("data-app-action-sidebar-thread-id")===e)';
 if(count(helper,metadata)!==1)throw Error('Unknown palette sidebar metadata owner');
 helper=helper.replace(metadata,'function MTKsidebarMetadata(e){e=MTKpaletteNativeTaskId(e);for(let t of document.querySelectorAll("[data-app-action-sidebar-thread-row]"))if(MTKpaletteNativeTaskId(t.getAttribute("data-app-action-sidebar-thread-id"))===e)');

 const entries=[],add=(target,pairs)=>entries.push({owner:target,pairs,source:readRendererModule(target)});
 add(o.app,[["function v5(){MTKuseAgentRoster();","function v5(){MTKuseAgentRoster();MTKusePaletteBootstrap();"],[null,';const MTKpaletteKeyDecode=n("d6Ff").Pc;'+helper]]);
 add(o.room,[['N=(0,a.c)(114),','N=(0,a.c)(116),'],['N[109]!==A?(T=(0,l.jsxs)("div",{ref:eQ,className:"relative h-full min-h-0",','N[109]!==A||N[114]!==R||N[115]!==E?(T=(0,l.jsxs)("div",{ref:eQ,"data-mtk-palette-room-host":!0,"data-mtk-palette-thread-id":E??R,className:"relative h-full min-h-0",'],['N[109]=A,N[110]=T','N[109]=A,N[114]=R,N[115]=E,N[110]=T']]);
 for(const fade of o.fades){const source=readRendererModule(fade),matches=[...source.matchAll(/\(0,([\w$]+)\.jsx\)\("div",\{"aria-hidden":!0,(?:"data-mtk-palette-bottom-fade":!0,)?className:t\}\)/g)];if(matches.length!==1)throw Error('Unknown fade owner '+fade.file);const before=`(0,${matches[0][1]}.jsx)("div",{"aria-hidden":!0,className:t})`;add(fade,[[before,before.replace('className:t','"data-mtk-palette-bottom-fade":!0,className:t')]])}
 // The current composer paints its backdrop on footer pseudo-elements, independently of KkZX.
 add(o.footer,[['(0,l.jsx)("div",{className:(0,o.A)("footer-A8ZvKV",','(0,l.jsx)("div",{"data-mtk-palette-bottom-fade":!0,className:(0,o.A)("footer-A8ZvKV",']]);
 add(o.delegation,[['function e5(e){let t,n,i,s=(0,l.c)(17),','function e5(e){let t,n,i,s=(0,l.c)(19),'],['s[16]!==t?(i=(0,a.jsx)(ee,','s[16]!==t||s[17]!==MTKtitle||s[18]!==o?(i=(0,a.jsx)(ee,'],['alignment:`end`,accentColor:MTKdelegatedAccentColor','alignment:`end`,accentColor:MTKdelegatedAccentColor,paletteSourceTitle:MTKtitle,paletteSourceId:o'],['s[16]=t,s[15]=i','s[16]=t,s[17]=MTKtitle,s[18]=o,s[15]=i'],['o=(0,l.c)(21),{label:c,alignment:d','o=(0,l.c)(23),{label:c,alignment:d'],['onLabelClick:v}=e,y=','onLabelClick:v,paletteSourceTitle:MTKsourceTitle,paletteSourceId:MTKsourceId}=e,y='],['o[19]!==s?(r=(0,a.jsxs)("div",{className:n,children:[i,s]}),','o[19]!==s||o[21]!==MTKsourceTitle||o[22]!==MTKsourceId?(r=(0,a.jsxs)("div",{"data-mtk-palette-source-title":MTKsourceTitle??void 0,"data-mtk-palette-source-id":MTKsourceId??void 0,className:n,children:[i,s]}),'],['o[19]=s,o[20]=r','o[19]=s,o[21]=MTKsourceTitle,o[22]=MTKsourceId,o[20]=r']]);
 const protect='globalThis.__MTKsidebarArchiveProtected?.';
 add(o.group,[["selectedThreadKeys:p,threadKey:I}){if(p.length<2)return t;",`selectedThreadKeys:p,threadKey:I}){if(p.some(e=>${protect}(e)===!0))t=t.filter(e=>e.id!=="archive-thread"&&e.id!=="archive-task"&&e.id!=="delete-thread");if(p.length<2)return t;`]]);
 add(o.local,[['t7?[{id:"archive-task"','t7&&!MTKsidebarArchiveProtected(a)?[{id:"archive-task"'],['archive:null!=t&&(nN||nd)?()=>nD(!1):t,getMenuItems:','archive:MTKsidebarArchiveProtected(a)?null:null!=t&&(nN||nd)?()=>nD(!1):t,getMenuItems:']]);
 add(o.localMenu,[[',{id:"archive-task",menuShortcut:b.UT.archiveThread,message:g.tD.archiveThread,onSelect:ei}',',...MTKsidebarArchiveProtected(ee)?[]:[{id:"archive-task",menuShortcut:b.UT.archiveThread,message:g.tD.archiveThread,onSelect:ei}]']]);
 add(o.remoteActions,[['{archive:t,nativeTooltipPopover:n,getMenuItems:tp?v:void 0,','{archive:MTKsidebarArchiveProtected(tS??ey)?null:t,nativeTooltipPopover:n,getMenuItems:tp&&!MTKsidebarArchiveProtected(tS??ey)?v:void 0,']]);
 for(const[index,target]of o.menus.entries()){
  const before=index===0?'let eF=eL?(0,N.bo)(e,eM,eA):{id:"archive-thread",onSelect:L}':'let eW=eO?(0,L.bo)(e,eM,ek):{id:"archive-thread",onSelect:O}';
  const id='eM',deleteBefore=index===0?'("sidebar"===ec||eT)&&e.get(A.x,{hostId:eA,threadId:eM})&&e$.push({id:"delete-thread"':'("sidebar"===ec||eT)&&e.get(k.x,{hostId:ek,threadId:eM})&&eq.push({id:"delete-thread"';
  add(target,[[before,before.replace('=',`=${protect}(${id})===!0?null:`)],[deleteBefore,deleteBefore.replace('&&e.get(',`&&${protect}(${id})!==!0&&e.get(`)]]);
 }
 // Policy reload invalidates the stock compiler memo cache at each sidebar action owner.
 for(const[key,fn,cache,size]of[['local','eV','tP',281],['remoteActions','ei','ef',158],['localMenu','C','V',90]]){
  const entry=entries.find(e=>e.owner===o[key]);const tail=['local','localMenu'].includes(key)?';':',',before=`${cache}=(0,${key==='remoteActions'?'i':'r'}.c)(${size})${tail}`;
  entry.pairs.push([`function ${fn}(e){`,`function ${fn}(e){const MTKarchiveEpoch=MTKuseSidebarArchivePolicy();`],[before,`${cache}=(0,${key==='remoteActions'?'i':'r'}.c)(${size+1})${tail}${['local','localMenu'].includes(key)?'const ':''}MTKarchiveCache=${cache}[${size}]!==MTKarchiveEpoch&&(${cache}.fill(Symbol.for("react.memo_cache_sentinel")),${cache}[${size}]=MTKarchiveEpoch)${tail}`],[null,';const MTKarchiveReact='+'n'+'("zd8w"),MTKsidebarArchiveProtected=e=>globalThis.__MTKsidebarArchiveProtected?.(e)===!0;function MTKuseSidebarArchivePolicy(){return MTKarchiveReact.useSyncExternalStore(globalThis.__MTKsidebarArchiveSubscribe,globalThis.__MTKsidebarArchiveSnapshot,globalThis.__MTKsidebarArchiveSnapshot)}']);
 }
 if(command==='check'&&!entries[0].source.includes('MTKuseAgentRoster();')){
  const app=entries[0].source,delegation=readRendererModule(o.delegation);
  for(const fragment of ['function v5(){let ','p=n("zd8w")'])if(count(app,fragment)!==1)throw Error('Unknown pristine palette bootstrap');
  for(const fragment of ['function e5(e){let t,n,i,s=(0,l.c)(16),','function ee(e){let t,n,i,s,r,o=(0,l.c)(21),','compactActions:x,onLabelClick:v}=e,y='])if(count(delegation,fragment)!==1)throw Error('Unknown pristine delegated palette owner');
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
 source=source.replace("function v5(){MTKuseAttentionBootstrap33981();","function v5(){");
 if(!source.includes('messageNode:MTKmessageNode}=e,y='))return source;
 return source.replace("o=(0,l.c)(25),{label:c,alignment:d","o=(0,l.c)(23),{label:c,alignment:d").replace('paletteSourceTitle:MTKsourceTitle,paletteSourceId:MTKsourceId,messageNode:MTKmessageNode}=e,y=','paletteSourceTitle:MTKsourceTitle,paletteSourceId:MTKsourceId}=e,y=');
}
