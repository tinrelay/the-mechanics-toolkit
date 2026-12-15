import fs from 'node:fs';import path from 'node:path';
import {readRendererModule,writeRendererModule} from '../../../src/renderer-module.mjs';
export const terminalCommandOwner41890=root=>({file:path.join(root,'webview/assets/async/829970.1c7f37542e.js'),id:'Qph1',parameters:['e','t','n']});
export const terminal41890={
 commandBefore:'"toggleTerminal"),requiredAccess:"codexLocal",unifiedSearchGroupKey:"panels",',

};
terminal41890.commandAfter=terminal41890.commandBefore.replace('unifiedSearchGroupKey:','shortcutScope:"app",unifiedSearchGroupKey:');
export const terminalKeyboardOwners41890=root=>[{"file":"832345.5104d7f7a2.js","id":"EOr7","parameters":["e","t","n"],"functionName":"O","cache":"c","classifier":"I","commandBus":"f","dispatcher":"p","binding":"p=n(\"q3HK\")","props":"{id:d,accelerator:u,allowRepeat:h,capture:f,runInRenderer:m,isMacOS:g,keyboardEventTarget:v}=e","before":"(l=\"composer.toggleDictation\"===d||b&&\"[data-codex-composer]\"||S.E(d,\"focusPageBlockControls\",\"newPrivatePage\",\"copyPageLink\")||\"clearAllUnreads\"===d&&S.E(u,\"Shift+Escape\",\"Shift+Esc\")","after":"(l=\"toggleTerminal\"===d||\"composer.toggleDictation\"===d||b&&\"[data-codex-composer]\"||S.E(d,\"focusPageBlockControls\",\"newPrivatePage\",\"copyPageLink\")||\"clearAllUnreads\"===d&&S.E(u,\"Shift+Escape\",\"Shift+Esc\")"},{"file":"569221.1a782c6ef6.js","id":"EOr7","parameters":["e","t","n"],"functionName":"T","cache":"c","classifier":"x","commandBus":"f","dispatcher":"h","binding":"h=n(\"q3HK\")","props":"{id:d,accelerator:u,allowRepeat:m,capture:f,runInRenderer:p,isMacOS:g,keyboardEventTarget:v}=e","before":"(a=\"composer.toggleDictation\"===d||w&&\"[data-codex-composer]\"||k.E(d,\"focusPageBlockControls\",\"newPrivatePage\",\"copyPageLink\")||\"clearAllUnreads\"===d&&k.E(u,\"Shift+Escape\",\"Shift+Esc\")","after":"(a=\"toggleTerminal\"===d||\"composer.toggleDictation\"===d||w&&\"[data-codex-composer]\"||k.E(d,\"focusPageBlockControls\",\"newPrivatePage\",\"copyPageLink\")||\"clearAllUnreads\"===d&&k.E(u,\"Shift+Escape\",\"Shift+Esc\")"}].map(o=>({...o,file:path.join(root,'webview/assets/async',o.file)}));
export function runBuild41890({root,command}){
 const keyboards=terminalKeyboardOwners41890(root).map(owner=>({owner,source:readRendererModule(owner)})),renderer=terminalCommandOwner41890(root),native=["early-bootstrap-868-c90de5b8059c0e09.js"].map(file=>path.join(root,'.vite/build',file));
 for(const {source,owner} of keyboards)for(const text of [`function ${owner.functionName}(e){`,owner.props,owner.binding])one(source,text);
 const targets=[{owner:renderer,source:readRendererModule(renderer)},...native.map(file=>({file,source:fs.readFileSync(file,'utf8')}))];
 const green=targets.every(x=>x.source.includes(terminal41890.commandAfter))&&keyboards.every(x=>x.source.includes(x.owner.after));
 if(!green){for(const x of keyboards)one(x.source,x.owner.before);for(const x of targets)one(x.source,terminal41890.commandBefore);
  if(command==='apply'){
   for(const x of targets){const changed=x.source.replace(terminal41890.commandBefore,()=>terminal41890.commandAfter);if(x.owner)writeRendererModule(x.owner,changed);else fs.writeFileSync(x.file,changed);}
   for(const x of keyboards)writeRendererModule(x.owner,x.source.replace(x.owner.before,()=>x.owner.after));
  }
 }
 return{state:green||command==='apply'?'applied':'needs-apply',targets:[...keyboards.map(x=>x.owner.file),renderer.file,...native].map(file=>path.relative(root,file))};
}
function one(s,v){if(s.split(v).length!==2)throw Error('Upstream changed: terminal module contract '+v)}
