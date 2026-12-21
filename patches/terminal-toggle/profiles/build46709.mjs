import fs from 'node:fs';import path from 'node:path';
import {readRendererModule,writeRendererModule} from '../../../src/renderer-module.mjs';
export const terminalCommandOwner46709=root=>({file:path.join(root,'webview/assets/async/245081.21c3b50baa.js'),id:'Qph1',parameters:['e','t','n']});
export const terminal46709={
 commandBefore:'"toggleTerminal"),requiredAccess:"codexLocal",unifiedSearchGroupKey:"panels",',

};
terminal46709.commandAfter=terminal46709.commandBefore.replace('unifiedSearchGroupKey:','shortcutScope:"app",unifiedSearchGroupKey:');
export const terminalKeyboardOwners46709=root=>[{"file":"17618.42d4e2e332.js","id":"EOr7","parameters":["e","t","n"],"functionName":"T","binding":"m=n(\"q3HK\")","props":"{id:c,accelerator:d,allowRepeat:f,capture:p,runInRenderer:h,isMacOS:v,keyboardEventTarget:g}=e","before":"(i=P||y&&\"[data-codex-composer]\"||C.E(c,\"focusPageBlockControls\",\"newPrivatePage\",\"copyPageLink\")||\"clearAllUnreads\"===c&&C.E(d,\"Shift+Escape\",\"Shift+Esc\")","after":"(i=\"toggleTerminal\"===c||P||y&&\"[data-codex-composer]\"||C.E(c,\"focusPageBlockControls\",\"newPrivatePage\",\"copyPageLink\")||\"clearAllUnreads\"===c&&C.E(d,\"Shift+Escape\",\"Shift+Esc\")"},{"file":"446065.654b0f150e.js","id":"EOr7","parameters":["e","r","t"],"functionName":"A","binding":"m=t(\"q3HK\")","props":"{id:d,accelerator:c,allowRepeat:p,capture:f,runInRenderer:b,isMacOS:g,keyboardEventTarget:h}=e","before":"(s=S||E&&\"[data-codex-composer]\"||C.E(d,\"focusPageBlockControls\",\"newPrivatePage\",\"copyPageLink\")||\"clearAllUnreads\"===d&&C.E(c,\"Shift+Escape\",\"Shift+Esc\")","after":"(s=\"toggleTerminal\"===d||S||E&&\"[data-codex-composer]\"||C.E(d,\"focusPageBlockControls\",\"newPrivatePage\",\"copyPageLink\")||\"clearAllUnreads\"===d&&C.E(c,\"Shift+Escape\",\"Shift+Esc\")"},{"file":"792831.00c5117c3c.js","id":"EOr7","parameters":["e","t","n"],"functionName":"P","binding":"h=n(\"q3HK\")","props":"{id:d,accelerator:u,allowRepeat:p,capture:f,runInRenderer:m,isMacOS:g,keyboardEventTarget:v}=e","before":"(s=j||b&&\"[data-codex-composer]\"||S.E(d,\"focusPageBlockControls\",\"newPrivatePage\",\"copyPageLink\")||\"clearAllUnreads\"===d&&S.E(u,\"Shift+Escape\",\"Shift+Esc\")","after":"(s=\"toggleTerminal\"===d||j||b&&\"[data-codex-composer]\"||S.E(d,\"focusPageBlockControls\",\"newPrivatePage\",\"copyPageLink\")||\"clearAllUnreads\"===d&&S.E(u,\"Shift+Escape\",\"Shift+Esc\")"}].map(o=>({...o,file:path.join(root,'webview/assets/async',o.file)}));
export function runBuild46709({root,command}){
 const keyboards=terminalKeyboardOwners46709(root).map(owner=>({owner,source:readRendererModule(owner)})),renderer=terminalCommandOwner46709(root),native=["early-bootstrap-134-ff7c3f7718821ee0.js"].map(file=>path.join(root,'.vite/build',file));
 for(const {source,owner} of keyboards)for(const text of [`function ${owner.functionName}(e){`,owner.props,owner.binding])one(source,text);
 const targets=[{owner:renderer,source:readRendererModule(renderer)},...native.map(file=>({file,source:fs.readFileSync(file,'utf8')}))];
 const green=targets.every(x=>x.source.includes(terminal46709.commandAfter))&&keyboards.every(x=>x.source.includes(x.owner.after));
 if(!green){for(const x of keyboards)one(x.source,x.owner.before);for(const x of targets)one(x.source,terminal46709.commandBefore);
  if(command==='apply'){
   for(const x of targets){const changed=x.source.replace(terminal46709.commandBefore,()=>terminal46709.commandAfter);if(x.owner)writeRendererModule(x.owner,changed);else fs.writeFileSync(x.file,changed);}
   for(const x of keyboards)writeRendererModule(x.owner,x.source.replace(x.owner.before,()=>x.owner.after));
  }
 }
 return{state:green||command==='apply'?'applied':'needs-apply',targets:[...keyboards.map(x=>x.owner.file),renderer.file,...native].map(file=>path.relative(root,file))};
}
function one(s,v){if(s.split(v).length!==2)throw Error('Upstream changed: terminal module contract '+v)}
