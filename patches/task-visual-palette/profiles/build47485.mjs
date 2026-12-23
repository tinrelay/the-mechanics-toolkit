import path from 'node:path';import{readRendererModule,writeRendererModule}from '../../../src/renderer-module.mjs';import{rosterOwner47485}from '../../agent-roster/profiles/build47485.mjs';import{attributionOwner47485}from '../../cross-task-attribution/profiles/build47485.mjs';
const owner=(root,file,id,parameters=['e','t','n'])=>({file:path.join(root,'webview/assets/async',file),id,parameters});
export const paletteOwners47485=root=>({app:rosterOwner47485(root),room:owner(root,"465127.f17369cce3.js",'R9xA'),fade:owner(root,"509236.8d4d50043d.js","Mmak"),fades:[owner(root,"509236.8d4d50043d.js","Mmak")],footer:owner(root,"443922.ba41faad88.js",'P57S',['e','t','r']),delegation:attributionOwner47485(root),group:owner(root,"509236.8d4d50043d.js",'h95v'),local:owner(root,'509236.8d4d50043d.js','rtCC'),localMenu:owner(root,"652773.32c8e2d5c0.js",'trdK'),remoteActions:owner(root,"652773.32c8e2d5c0.js",'trdK'),menus:['509236.8d4d50043d.js'].map(f=>owner(root,f,'Z14h'))});
export function runBuild47485({root,command,buildPaletteHelper}){
 const decoder=readRendererModule(owner(root,"182679.594c9523ce.js",'CXzg'));if(count(decoder,"W:c,g:u,z:l")!==1)throw Error('Unknown sidebar key decoder export');
 const o=paletteOwners47485(root);let helper=buildPaletteHelper({name:'build-47485',agentRoster:true,helperReplacements:[['QSl.useEffect','p.useEffect']]});
 helper=helper.replace('t.getAttribute("data-app-action-sidebar-thread-id")', 'MTKpaletteNativeTaskId(t.getAttribute("data-app-action-sidebar-thread-id"))').replace('function MTKusePaletteBootstrap(', 'function MTKpaletteNativeTaskId(e){let t=MTKpaletteKeyDecode(e);return t?.kind==="local"?t.threadId:t?.kind==="remote"?t.taskId:e}function MTKusePaletteBootstrap(');
 const metadata='function MTKsidebarMetadata(e){for(let t of document.querySelectorAll("[data-app-action-sidebar-thread-row]"))if(t.getAttribute("data-app-action-sidebar-thread-id")===e)';
 if(count(helper,metadata)!==1)throw Error('Unknown palette sidebar metadata owner');
 helper=helper.replace(metadata,'function MTKsidebarMetadata(e){e=MTKpaletteNativeTaskId(e);for(let t of document.querySelectorAll("[data-app-action-sidebar-thread-row]"))if(MTKpaletteNativeTaskId(t.getAttribute("data-app-action-sidebar-thread-id"))===e)');

 const entries=[],add=(target,pairs)=>entries.push({owner:target,pairs,source:readRendererModule(target)});
 add(o.app,[["function xu(){MTKuseAgentRoster();","function xu(){MTKuseAgentRoster();MTKusePaletteBootstrap();"],[null,';const MTKpaletteKeyDecode=n("CXzg").g;'+helper]]);
 add(o.room,[['ref:ef,className:"relative h-full min-h-0"','ref:ef,"data-mtk-palette-room-host":!0,"data-mtk-palette-thread-id":b??y,className:"relative h-full min-h-0"']]);
 for(const fade of o.fades){const source=readRendererModule(fade),matches=[...source.matchAll(/\(0,([\w$]+)\.jsx\)\(([\w$]+),\{"aria-hidden":!0,(?:"data-mtk-palette-bottom-fade":!0,)?className:t\}\)/g)];if(matches.length!==1)throw Error('Unknown fade owner '+fade.file);const before=`(0,${matches[0][1]}.jsx)(${matches[0][2]},{"aria-hidden":!0,className:t})`;add(fade,[[before,before.replace('className:t','"data-mtk-palette-bottom-fade":!0,className:t')]])}
 // The current composer paints its backdrop on footer pseudo-elements, independently of Mmak.
 add(o.footer,[['(0,n.jsx)(rg,{className:a.A("footer-A8ZvKV",','(0,n.jsx)(rg,{"data-mtk-palette-bottom-fade":!0,className:a.A("footer-A8ZvKV",']]);
 add(o.delegation,[
  ['accentColor:MTKdelegatedAccentColor}', 'accentColor:MTKdelegatedAccentColor,paletteSourceTitle:MTKtitle,paletteSourceId:o}'],
  ['c=(0,i.c)(22),{label:d,isFromDot:p','c=(0,i.c)(24),{label:d,isFromDot:p'],
  ['onLabelClick:v}=e,y=', 'onLabelClick:v,paletteSourceTitle:MTKsourceTitle,paletteSourceId:MTKsourceId}=e,y='],
  ['c[20]!==l?(u=(0,r.jsxs)("div",{className:a,children:[o,l]}),', 'c[20]!==l||c[22]!==MTKsourceTitle||c[23]!==MTKsourceId?(u=(0,r.jsxs)("div",{"data-mtk-palette-source-title":MTKsourceTitle??void 0,"data-mtk-palette-source-id":MTKsourceId??void 0,className:a,children:[o,l]}),'],
  ['c[20]=l,c[21]=u','c[20]=l,c[22]=MTKsourceTitle,c[23]=MTKsourceId,c[21]=u']
 ]);
 const protect='globalThis.__MTKsidebarArchiveProtected?.';
 add(o.group,[["selectedThreadKeys:y,threadKey:b}){if(y.length<2)return t;",`selectedThreadKeys:y,threadKey:b}){if(y.some(e=>${protect}(e)===!0))t=t.filter(e=>e.id!=="archive-thread"&&e.id!=="archive-task"&&e.id!=="delete-thread");if(y.length<2)return t;`]]);
 add(o.local,[['...c?[eK.d(e,{id:"archive-task",onSelect:()=>h(!1)})]:[]','...c&&!MTKsidebarArchiveProtected(t)?[eK.d(e,{id:"archive-task",onSelect:()=>h(!1)})]:[]'],['primaryAction:n,archive:a,getMenuItems:tK?', 'primaryAction:n,archive:MTKsidebarArchiveProtected(o)?null:a,getMenuItems:tK?']]);
 add(o.localMenu,[[',ee.d(H,{id:"archive-task",onSelect:et})',',...MTKsidebarArchiveProtected(X)?[]:[ee.d(H,{id:"archive-task",onSelect:et})]'],['{archive:t,getMenuItems:ts?m:void 0,','{archive:MTKsidebarArchiveProtected(tj??ej)?null:t,getMenuItems:ts&&!MTKsidebarArchiveProtected(tj??ej)?m:void 0,']]);
 for(const target of o.menus){
  const before='Z=C?F.b(r,v,E,"header"===e.surface?e.returnFocusTo:void 0):{id:"archive-thread",enabled:',del='if("sidebar"!==a&&null==n.titleMenu||"hidden"===n.historyActions)return;';
  add(target,[[before,before.replace('=','='+protect+'(b)===!0?null:')],[del,del.replace('if(', 'if('+protect+'(i.conversationId)===!0||')]]);
 }
 // A roster policy refresh invalidates each stock sidebar compiler cache.
 for(const[key,anchor,cache,compiler,size]of[['local','function tb(e){','tT','i',255],['remoteActions','function eg(e){','ey','a',137],['localMenu','function em(e){','W','a',90]]){
  const entry=entries.find(e=>e.owner.id===o[key].id);const tail=key==='remoteActions'?',':';',before=`${cache}=(0,${compiler}.c)(${size})${tail}`;
  entry.pairs.push([anchor,anchor+'const MTKarchiveEpoch=MTKuseSidebarArchivePolicy();'],[before,`${cache}=(0,${compiler}.c)(${size+1})${tail}${tail===';'?'const ':''}MTKarchiveCache=${cache}[${size}]!==MTKarchiveEpoch&&(${cache}.fill(Symbol.for("react.memo_cache_sentinel")),${cache}[${size}]=MTKarchiveEpoch)${tail}`],...key==='remoteActions'?[]:[[null,';const MTKarchiveReact=n("PsLZ"),MTKsidebarArchiveProtected=e=>globalThis.__MTKsidebarArchiveProtected?.(e)===!0;function MTKuseSidebarArchivePolicy(){return MTKarchiveReact.useSyncExternalStore(globalThis.__MTKsidebarArchiveSubscribe,globalThis.__MTKsidebarArchiveSnapshot,globalThis.__MTKsidebarArchiveSnapshot)}']]);
 }
 if(command==='check'&&!entries[0].source.includes('MTKuseAgentRoster();')){
  const app=entries[0].source,delegation=readRendererModule(o.delegation);
  for(const fragment of ['function xu(){let ','p=n("PsLZ")'])if(count(app,fragment)!==1)throw Error('Unknown pristine palette bootstrap');
  for(const fragment of ['function tv(e){let t,n,o,l,s,u,c,h,f=(0,i.c)(19);','function ed(e){let t,n,a,o,l,u,c=(0,i.c)(22),','hostId:_,onLabelClick:v}=e,y='])if(count(delegation,fragment)!==1)throw Error('Unknown pristine delegated palette owner');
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
 source=source.replace("function xu(){MTKuseAttentionBootstrap47485();","function xu(){");
 if(!source.includes('messageNode:MTKmessageNode}=e,y='))return source;
 return source.replace("c=(0,i.c)(26),{label:d,isFromDot:p","c=(0,i.c)(24),{label:d,isFromDot:p").replace('paletteSourceTitle:MTKsourceTitle,paletteSourceId:MTKsourceId,messageNode:MTKmessageNode}=e,y=','paletteSourceTitle:MTKsourceTitle,paletteSourceId:MTKsourceId}=e,y=');
}
