import path from 'node:path';import{readRendererModule,writeRendererModule}from '../../../src/renderer-module.mjs';import{rosterOwner45005}from '../../agent-roster/profiles/build45005.mjs';import{attributionOwner45005}from '../../cross-task-attribution/profiles/build45005.mjs';
const owner=(root,file,id,parameters=['e','t','n'])=>({file:path.join(root,'webview/assets/async',file),id,parameters});
export const paletteOwners45005=root=>({app:rosterOwner45005(root),room:owner(root,"359005.80a43c0241.js",'InNc'),fade:owner(root,"749749.26d6a92a2e.js","KkZX"),fades:[owner(root,"749749.26d6a92a2e.js","KkZX")],footer:owner(root,"351160.58be23a06c.js",'qUVP',['e','t','r']),delegation:attributionOwner45005(root),group:owner(root,"948336.1647b88045.js",'CTkl'),local:owner(root,'948336.1647b88045.js','Qce4'),localMenu:owner(root,"948336.1647b88045.js",'Z5Uo'),remoteActions:owner(root,"948336.1647b88045.js",'Z5Uo'),menus:['986603.e3af34dfa4.js'].map(f=>owner(root,f,'qZgX'))});
export function runBuild45005({root,command,buildPaletteHelper}){
 const decoder=readRendererModule(owner(root,"245081.21c3b50baa.js",'d6Ff'));if(count(decoder,"W:c,g:u,z:l")!==1)throw Error('Unknown sidebar key decoder export');
 const o=paletteOwners45005(root);let helper=buildPaletteHelper({name:'build-45005',agentRoster:true,helperReplacements:[['QSl.useEffect','h.useEffect']]});
 helper=helper.replace('t.getAttribute("data-app-action-sidebar-thread-id")', 'MTKpaletteNativeTaskId(t.getAttribute("data-app-action-sidebar-thread-id"))').replace('function MTKusePaletteBootstrap(', 'function MTKpaletteNativeTaskId(e){let t=MTKpaletteKeyDecode(e);return t?.kind==="local"?t.threadId:t?.kind==="remote"?t.taskId:e}function MTKusePaletteBootstrap(');
 const metadata='function MTKsidebarMetadata(e){for(let t of document.querySelectorAll("[data-app-action-sidebar-thread-row]"))if(t.getAttribute("data-app-action-sidebar-thread-id")===e)';
 if(count(helper,metadata)!==1)throw Error('Unknown palette sidebar metadata owner');
 helper=helper.replace(metadata,'function MTKsidebarMetadata(e){e=MTKpaletteNativeTaskId(e);for(let t of document.querySelectorAll("[data-app-action-sidebar-thread-row]"))if(MTKpaletteNativeTaskId(t.getAttribute("data-app-action-sidebar-thread-id"))===e)');

 const entries=[],add=(target,pairs)=>entries.push({owner:target,pairs,source:readRendererModule(target)});
 add(o.app,[["function b6(){MTKuseAgentRoster();","function b6(){MTKuseAgentRoster();MTKusePaletteBootstrap();"],[null,';const MTKpaletteKeyDecode=n("d6Ff").g;'+helper]]);
 add(o.room,[['ref:ev,className:"relative h-full min-h-0"','ref:ev,"data-mtk-palette-room-host":!0,"data-mtk-palette-thread-id":C??j,className:"relative h-full min-h-0"']]);
 for(const fade of o.fades){const source=readRendererModule(fade),matches=[...source.matchAll(/\(0,([\w$]+)\.jsx\)\(([\w$]+),\{"aria-hidden":!0,(?:"data-mtk-palette-bottom-fade":!0,)?className:t\}\)/g)];if(matches.length!==1)throw Error('Unknown fade owner '+fade.file);const before=`(0,${matches[0][1]}.jsx)(${matches[0][2]},{"aria-hidden":!0,className:t})`;add(fade,[[before,before.replace('className:t','"data-mtk-palette-bottom-fade":!0,className:t')]])}
 // The current composer paints its backdrop on footer pseudo-elements, independently of KkZX.
 add(o.footer,[['(0,n.jsx)(rb,{className:a.A("footer-A8ZvKV",','(0,n.jsx)(rb,{"data-mtk-palette-bottom-fade":!0,className:a.A("footer-A8ZvKV",']]);
 add(o.delegation,[
  ['accentColor:MTKdelegatedAccentColor}', 'accentColor:MTKdelegatedAccentColor,paletteSourceTitle:MTKtitle,paletteSourceId:s}'],
  ['c=(0,l.c)(22),{label:u,isFromDot:m','c=(0,l.c)(24),{label:u,isFromDot:m'],
  ['onLabelClick:v}=e,y=', 'onLabelClick:v,paletteSourceTitle:MTKsourceTitle,paletteSourceId:MTKsourceId}=e,y='],
  ['c[20]!==r?(d=(0,a.jsxs)("div",{className:i,children:[s,r]}),', 'c[20]!==r||c[22]!==MTKsourceTitle||c[23]!==MTKsourceId?(d=(0,a.jsxs)("div",{"data-mtk-palette-source-title":MTKsourceTitle??void 0,"data-mtk-palette-source-id":MTKsourceId??void 0,className:i,children:[s,r]}),'],
  ['c[20]=r,c[21]=d','c[20]=r,c[22]=MTKsourceTitle,c[23]=MTKsourceId,c[21]=d']
 ]);
 const protect='globalThis.__MTKsidebarArchiveProtected?.';
 add(o.group,[["selectedThreadKeys:x,threadKey:y}){if(x.length<2)return t;",`selectedThreadKeys:x,threadKey:y}){if(x.some(e=>${protect}(e)===!0))t=t.filter(e=>e.id!=="archive-thread"&&e.id!=="archive-task"&&e.id!=="delete-thread");if(x.length<2)return t;`]]);
 add(o.local,[['...t_?[tR.d(e7,{id:"archive-task",onSelect:()=>nC(!1)})]:[]','...t_&&!MTKsidebarArchiveProtected(S)?[tR.d(e7,{id:"archive-task",onSelect:()=>nC(!1)})]:[]'],['primaryAction:n,archive:a,getMenuItems:tL?', 'primaryAction:n,archive:MTKsidebarArchiveProtected(S)?null:a,getMenuItems:tL?']]);
 add(o.localMenu,[[',ee.d(q,{id:"archive-task",onSelect:et})',',...MTKsidebarArchiveProtected(V)?[]:[ee.d(q,{id:"archive-task",onSelect:et})]'],['{archive:t,getMenuItems:to?v:void 0,','{archive:MTKsidebarArchiveProtected(ty??ey)?null:t,getMenuItems:to&&!MTKsidebarArchiveProtected(ty??ey)?v:void 0,']]);
 for(const target of o.menus){
  const before='J=j?F.b(r,b,C,"header"===e.surface?e.returnFocusTo:void 0):{id:"archive-thread",enabled:',del='if("sidebar"!==o&&null==n.titleMenu||"hidden"===n.historyActions)return;';
  add(target,[[before,before.replace('=','='+protect+'(b)===!0?null:')],[del,del.replace('if(', 'if('+protect+'(i.conversationId)===!0||')]]);
 }
 // A roster policy refresh invalidates each stock sidebar compiler cache.
 for(const[key,anchor,cache,compiler,size]of[['local','function t2(e){','eQ','i',263],['remoteActions','function em(e){','ex','i',136],['localMenu','function eh(e){','W','i',90]]){
  const entry=entries.find(e=>e.owner.id===o[key].id);const tail=key==='remoteActions'?',':';',before=`${cache}=(0,${compiler}.c)(${size})${tail}`;
  entry.pairs.push([anchor,anchor+'const MTKarchiveEpoch=MTKuseSidebarArchivePolicy();'],[before,`${cache}=(0,${compiler}.c)(${size+1})${tail}${tail===';'?'const ':''}MTKarchiveCache=${cache}[${size}]!==MTKarchiveEpoch&&(${cache}.fill(Symbol.for("react.memo_cache_sentinel")),${cache}[${size}]=MTKarchiveEpoch)${tail}`],...key==='remoteActions'?[]:[[null,';const MTKarchiveReact=n("PsLZ"),MTKsidebarArchiveProtected=e=>globalThis.__MTKsidebarArchiveProtected?.(e)===!0;function MTKuseSidebarArchivePolicy(){return MTKarchiveReact.useSyncExternalStore(globalThis.__MTKsidebarArchiveSubscribe,globalThis.__MTKsidebarArchiveSnapshot,globalThis.__MTKsidebarArchiveSnapshot)}']]);
 }
 if(command==='check'&&!entries[0].source.includes('MTKuseAgentRoster();')){
  const app=entries[0].source,delegation=readRendererModule(o.delegation);
  for(const fragment of ['function b6(){let ','h=n("PsLZ")'])if(count(app,fragment)!==1)throw Error('Unknown pristine palette bootstrap');
  for(const fragment of ['function tx(e){let t,n,s,r,o,d,c,p,f=(0,l.c)(19);','function ec(e){let t,n,i,s,r,d,c=(0,l.c)(22),','hostId:x,onLabelClick:v}=e,y='])if(count(delegation,fragment)!==1)throw Error('Unknown pristine delegated palette owner');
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
 source=source.replace("function b6(){MTKuseAttentionBootstrap45005();","function b6(){");
 if(!source.includes('messageNode:MTKmessageNode}=e,y='))return source;
 return source.replace("c=(0,l.c)(26),{label:u,isFromDot:m","c=(0,l.c)(24),{label:u,isFromDot:m").replace('paletteSourceTitle:MTKsourceTitle,paletteSourceId:MTKsourceId,messageNode:MTKmessageNode}=e,y=','paletteSourceTitle:MTKsourceTitle,paletteSourceId:MTKsourceId}=e,y=');
}
