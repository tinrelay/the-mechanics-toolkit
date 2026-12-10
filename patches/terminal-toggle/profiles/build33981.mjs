import fs from 'node:fs';import path from 'node:path';
import {readRendererModule,writeRendererModule} from '../../../src/renderer-module.mjs';
export const terminalCommandOwner33981=root=>({file:path.join(root,'webview/assets/async/766965.5c9c8179e0.js'),id:'Qph1',parameters:['e','t','n']});
export const terminal33981={
 commandBefore:'"toggleTerminal"),requiredAccess:"codexLocal",unifiedSearchGroupKey:"panels",',

};
terminal33981.commandAfter=terminal33981.commandBefore.replace('unifiedSearchGroupKey:','shortcutScope:"app",unifiedSearchGroupKey:');
export const terminalKeyboardOwners33981=root=>[
  {
    "file": "938697.dc954367ad.js",
    "id": "EOr7",
    "parameters": [
      "e",
      "t",
      "n"
    ],
    "functionName": "P",
    "cache": "s",
    "classifier": "I",
    "commandBus": "h",
    "dispatcher": "x",
    "binding": "x=n(\"tO3J\")",
    "props": "{id:o,accelerator:c,allowRepeat:d,capture:u,runInRenderer:p,isMacOS:f,keyboardEventTarget:m}=e",
    "before": "E=\"composer.toggleDictation\"===o||v&&\"[data-codex-composer]\"||\"focusPageBlockControls\"===o||\"copyPageLink\"===o||\"clearAllUnreads\"===o&&(\"Shift+Escape\"===c||\"Shift+Esc\"===c)",
    "after": "E=\"toggleTerminal\"===o||\"composer.toggleDictation\"===o||v&&\"[data-codex-composer]\"||\"focusPageBlockControls\"===o||\"copyPageLink\"===o||\"clearAllUnreads\"===o&&(\"Shift+Escape\"===c||\"Shift+Esc\"===c)"
  },
  {
    "file": "842024.85737e7d79.js",
    "id": "EOr7",
    "parameters": [
      "e",
      "t",
      "r"
    ],
    "functionName": "T",
    "cache": "i",
    "classifier": "E",
    "commandBus": "p",
    "dispatcher": "y",
    "binding": "y=r(\"tO3J\")",
    "props": "{id:l,accelerator:d,allowRepeat:u,capture:c,runInRenderer:m,isMacOS:f,keyboardEventTarget:h}=e",
    "before": "S=\"composer.toggleDictation\"===l||b&&\"[data-codex-composer]\"||\"focusPageBlockControls\"===l||\"copyPageLink\"===l||\"clearAllUnreads\"===l&&(\"Shift+Escape\"===d||\"Shift+Esc\"===d)",
    "after": "S=\"toggleTerminal\"===l||\"composer.toggleDictation\"===l||b&&\"[data-codex-composer]\"||\"focusPageBlockControls\"===l||\"copyPageLink\"===l||\"clearAllUnreads\"===l&&(\"Shift+Escape\"===d||\"Shift+Esc\"===d)"
  }
].map(o=>({...o,file:path.join(root,'webview/assets/async',o.file)}));
export function runBuild33981({root,command}){
 const keyboards=terminalKeyboardOwners33981(root).map(owner=>({owner,source:readRendererModule(owner)})),renderer=terminalCommandOwner33981(root),native=["early-bootstrap-404-dd4d5648f2632cdc.js"].map(file=>path.join(root,'.vite/build',file));
 for(const {source,owner} of keyboards)for(const text of [`function ${owner.functionName}(e){`,owner.props,owner.binding])one(source,text);
 const targets=[{owner:renderer,source:readRendererModule(renderer)},...native.map(file=>({file,source:fs.readFileSync(file,'utf8')}))];
 const green=targets.every(x=>x.source.includes(terminal33981.commandAfter))&&keyboards.every(x=>x.source.includes(x.owner.after));
 if(!green){for(const x of keyboards)one(x.source,x.owner.before);for(const x of targets)one(x.source,terminal33981.commandBefore);
  if(command==='apply'){
   for(const x of targets){const changed=x.source.replace(terminal33981.commandBefore,()=>terminal33981.commandAfter);if(x.owner)writeRendererModule(x.owner,changed);else fs.writeFileSync(x.file,changed);}
   for(const x of keyboards)writeRendererModule(x.owner,x.source.replace(x.owner.before,()=>x.owner.after));
  }
 }
 return{state:green||command==='apply'?'applied':'needs-apply',targets:[...keyboards.map(x=>x.owner.file),renderer.file,...native].map(file=>path.relative(root,file))};
}
function one(s,v){if(s.split(v).length!==2)throw Error('Upstream changed: terminal module contract '+v)}
