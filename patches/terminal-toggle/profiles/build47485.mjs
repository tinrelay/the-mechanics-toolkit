import fs from 'node:fs';import path from 'node:path';
import {readRendererModule,writeRendererModule} from '../../../src/renderer-module.mjs';
export const terminalCommandOwner47485=root=>({file:path.join(root,'webview/assets/async/182679.594c9523ce.js'),id:'cbxg',parameters:['e','t','n']});
export const terminal47485={
 commandBefore:'"toggleTerminal"),requiredAccess:"codexLocal",unifiedSearchGroupKey:"panels",',

};
terminal47485.commandAfter=terminal47485.commandBefore.replace('unifiedSearchGroupKey:','shortcutScope:"app",unifiedSearchGroupKey:');
export const terminalKeyboardOwners47485=root=>[{"file":"88952.eb319bd55d.js","id":"VpQc","parameters":["e","t","n"],"functionName":"A","binding":"f=n(\"AAfX\")","props":"{id:c,accelerator:d,allowRepeat:m,capture:h,runInRenderer:v,isMacOS:p,keyboardEventTarget:g}=e","before":"(i=M||w&&\"[data-codex-composer]\"||x.E(c,\"focusPageBlockControls\",\"newPrivatePage\",\"copyPageLink\")||\"clearAllUnreads\"===c&&x.E(d,\"Shift+Escape\",\"Shift+Esc\")","after":"(i=\"toggleTerminal\"===c||M||w&&\"[data-codex-composer]\"||x.E(c,\"focusPageBlockControls\",\"newPrivatePage\",\"copyPageLink\")||\"clearAllUnreads\"===c&&x.E(d,\"Shift+Escape\",\"Shift+Esc\")"},{"file":"946952.b43b24a148.js","id":"VpQc","parameters":["e","t","n"],"functionName":"P","binding":"p=n(\"AAfX\")","props":"{id:d,accelerator:u,allowRepeat:h,capture:f,runInRenderer:m,isMacOS:g,keyboardEventTarget:v}=e","before":"(s=j||b&&\"[data-codex-composer]\"||S.E(d,\"focusPageBlockControls\",\"newPrivatePage\",\"copyPageLink\")||\"clearAllUnreads\"===d&&S.E(u,\"Shift+Escape\",\"Shift+Esc\")","after":"(s=\"toggleTerminal\"===d||j||b&&\"[data-codex-composer]\"||S.E(d,\"focusPageBlockControls\",\"newPrivatePage\",\"copyPageLink\")||\"clearAllUnreads\"===d&&S.E(u,\"Shift+Escape\",\"Shift+Esc\")"}].map(o=>({...o,file:path.join(root,'webview/assets/async',o.file)}));
export function runBuild47485({root,command}){
 const keyboards=terminalKeyboardOwners47485(root).map(owner=>({owner,source:readRendererModule(owner)})),renderer=terminalCommandOwner47485(root),native=["early-bootstrap-601-fa8b2e9b87ed57f8.js"].map(file=>path.join(root,'.vite/build',file));
 for(const {source,owner} of keyboards)for(const text of [`function ${owner.functionName}(e){`,owner.props,owner.binding])one(source,text);
 const targets=[{owner:renderer,source:readRendererModule(renderer)},...native.map(file=>({file,source:fs.readFileSync(file,'utf8')}))];
 const green=targets.every(x=>x.source.includes(terminal47485.commandAfter))&&keyboards.every(x=>x.source.includes(x.owner.after));
 if(!green){for(const x of keyboards)one(x.source,x.owner.before);for(const x of targets)one(x.source,terminal47485.commandBefore);
  if(command==='apply'){
   for(const x of targets){const changed=x.source.replace(terminal47485.commandBefore,()=>terminal47485.commandAfter);if(x.owner)writeRendererModule(x.owner,changed);else fs.writeFileSync(x.file,changed);}
   for(const x of keyboards)writeRendererModule(x.owner,x.source.replace(x.owner.before,()=>x.owner.after));
  }
 }
 return{state:green||command==='apply'?'applied':'needs-apply',targets:[...keyboards.map(x=>x.owner.file),renderer.file,...native].map(file=>path.relative(root,file))};
}
function one(s,v){if(s.split(v).length!==2)throw Error('Upstream changed: terminal module contract '+v)}
