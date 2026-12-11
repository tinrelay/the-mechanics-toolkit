import fs from 'node:fs';import path from 'node:path';
import {readRendererModule,writeRendererModule} from '../../../src/renderer-module.mjs';
export const terminalCommandOwner36969=root=>({file:path.join(root,'webview/assets/async/620656.1298e6f5b8.js'),id:'Qph1',parameters:['e','t','n']});
export const terminal36969={
 commandBefore:'"toggleTerminal"),requiredAccess:"codexLocal",unifiedSearchGroupKey:"panels",',

};
terminal36969.commandAfter=terminal36969.commandBefore.replace('unifiedSearchGroupKey:','shortcutScope:"app",unifiedSearchGroupKey:');
export const terminalKeyboardOwners36969=root=>[
  {
    "file": "949260.10b0246b99.js",
    "id": "EOr7",
    "parameters": [
      "e",
      "t",
      "n"
    ],
    "functionName": "O",
    "cache": "s",
    "classifier": "I",
    "commandBus": "f",
    "dispatcher": "C",
    "binding": "C=n(\"tO3J\")",
    "props": "{id:o,accelerator:c,allowRepeat:d,capture:u,runInRenderer:h,isMacOS:p,keyboardEventTarget:m}=e",
    "before": "w=\"composer.toggleDictation\"===o||v&&\"[data-codex-composer]\"||\"focusPageBlockControls\"===o||\"newPrivatePage\"===o||\"copyPageLink\"===o||\"clearAllUnreads\"===o&&(\"Shift+Escape\"===c||\"Shift+Esc\"===c)",
    "after": "w=\"toggleTerminal\"===o||\"composer.toggleDictation\"===o||v&&\"[data-codex-composer]\"||\"focusPageBlockControls\"===o||\"newPrivatePage\"===o||\"copyPageLink\"===o||\"clearAllUnreads\"===o&&(\"Shift+Escape\"===c||\"Shift+Esc\"===c)"
  },
  {
    "file": "445225.dc5d670403.js",
    "id": "EOr7",
    "parameters": [
      "e",
      "t",
      "r"
    ],
    "functionName": "P",
    "cache": "l",
    "classifier": "x",
    "commandBus": "f",
    "dispatcher": "C",
    "binding": "C=r(\"tO3J\")",
    "props": "{id:i,accelerator:d,allowRepeat:u,capture:c,runInRenderer:p,isMacOS:m,keyboardEventTarget:g}=e",
    "before": "I=\"composer.toggleDictation\"===i||h&&\"[data-codex-composer]\"||\"focusPageBlockControls\"===i||\"newPrivatePage\"===i||\"copyPageLink\"===i||\"clearAllUnreads\"===i&&(\"Shift+Escape\"===d||\"Shift+Esc\"===d)",
    "after": "I=\"toggleTerminal\"===i||\"composer.toggleDictation\"===i||h&&\"[data-codex-composer]\"||\"focusPageBlockControls\"===i||\"newPrivatePage\"===i||\"copyPageLink\"===i||\"clearAllUnreads\"===i&&(\"Shift+Escape\"===d||\"Shift+Esc\"===d)"
  }
].map(o=>({...o,file:path.join(root,'webview/assets/async',o.file)}));
export function runBuild36969({root,command}){
 const keyboards=terminalKeyboardOwners36969(root).map(owner=>({owner,source:readRendererModule(owner)})),renderer=terminalCommandOwner36969(root),native=["early-bootstrap-404-177788d91b0141f3.js"].map(file=>path.join(root,'.vite/build',file));
 for(const {source,owner} of keyboards)for(const text of [`function ${owner.functionName}(e){`,owner.props,owner.binding])one(source,text);
 const targets=[{owner:renderer,source:readRendererModule(renderer)},...native.map(file=>({file,source:fs.readFileSync(file,'utf8')}))];
 const green=targets.every(x=>x.source.includes(terminal36969.commandAfter))&&keyboards.every(x=>x.source.includes(x.owner.after));
 if(!green){for(const x of keyboards)one(x.source,x.owner.before);for(const x of targets)one(x.source,terminal36969.commandBefore);
  if(command==='apply'){
   for(const x of targets){const changed=x.source.replace(terminal36969.commandBefore,()=>terminal36969.commandAfter);if(x.owner)writeRendererModule(x.owner,changed);else fs.writeFileSync(x.file,changed);}
   for(const x of keyboards)writeRendererModule(x.owner,x.source.replace(x.owner.before,()=>x.owner.after));
  }
 }
 return{state:green||command==='apply'?'applied':'needs-apply',targets:[...keyboards.map(x=>x.owner.file),renderer.file,...native].map(file=>path.relative(root,file))};
}
function one(s,v){if(s.split(v).length!==2)throw Error('Upstream changed: terminal module contract '+v)}
