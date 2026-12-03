import fs from 'node:fs';import path from 'node:path';
import {readRendererModule,writeRendererModule} from '../../../src/renderer-module.mjs';
export const terminalCommandOwner33106=root=>({file:path.join(root,'webview/assets/async/992878.a005cf454b.js'),id:'Qph1',parameters:['e','t','n']});
export const terminal33106={
 commandBefore:'id:"toggleTerminal",titleIntlId:"codex.command.toggleTerminal",descriptionIntlId:"codex.commandDescription.toggleTerminal",requiredAccess:"codexLocal",unifiedSearchGroupKey:"panels",',

};
terminal33106.commandAfter=terminal33106.commandBefore.replace('unifiedSearchGroupKey:','shortcutScope:"app",unifiedSearchGroupKey:');
export const terminalKeyboardOwners33106=root=>[
  {
    "file": "284189.39adf92c76.js",
    "id": "EOr7",
    "parameters": [
      "e",
      "t",
      "n"
    ],
    "functionName": "j",
    "cache": "r",
    "classifier": "x",
    "commandBus":"h",
    "dispatcher": "I",
    "binding": "I=n(\"tO3J\")",
    "props": "{id:l,accelerator:c,allowRepeat:d,capture:u,runInRenderer:p,isMacOS:m,keyboardEventTarget:f}=e",
    "before": "w=\"composer.toggleDictation\"===l||v&&\"[data-codex-composer]\"||\"focusPageBlockControls\"===l||\"copyPageLink\"===l||\"clearAllUnreads\"===l&&(\"Shift+Escape\"===c||\"Shift+Esc\"===c)",
    "after": "w=\"toggleTerminal\"===l||\"composer.toggleDictation\"===l||v&&\"[data-codex-composer]\"||\"focusPageBlockControls\"===l||\"copyPageLink\"===l||\"clearAllUnreads\"===l&&(\"Shift+Escape\"===c||\"Shift+Esc\"===c)"
  },
  {
    "file": "135421.0fec239027.js",
    "id": "EOr7",
    "parameters": [
      "e",
      "t",
      "r"
    ],
    "functionName": "R",
    "cache": "o",
    "classifier": "E",
    "commandBus":"p",
    "dispatcher": "C",
    "binding": "C=r(\"tO3J\")",
    "props": "{id:l,accelerator:u,allowRepeat:d,capture:c,runInRenderer:m,isMacOS:f,keyboardEventTarget:h}=e",
    "before": "_=\"composer.toggleDictation\"===l||b&&\"[data-codex-composer]\"||\"focusPageBlockControls\"===l||\"copyPageLink\"===l||\"clearAllUnreads\"===l&&(\"Shift+Escape\"===u||\"Shift+Esc\"===u)",
    "after": "_=\"toggleTerminal\"===l||\"composer.toggleDictation\"===l||b&&\"[data-codex-composer]\"||\"focusPageBlockControls\"===l||\"copyPageLink\"===l||\"clearAllUnreads\"===l&&(\"Shift+Escape\"===u||\"Shift+Esc\"===u)"
  }
].map(o=>({...o,file:path.join(root,'webview/assets/async',o.file)}));
export function runBuild33106({root,command}){
 const keyboards=terminalKeyboardOwners33106(root).map(owner=>({owner,source:readRendererModule(owner)})),renderer=terminalCommandOwner33106(root),native=["early-bootstrap-404-b2ed6611a40f1bee.js"].map(file=>path.join(root,'.vite/build',file));
 for(const {source,owner} of keyboards)for(const text of [`function ${owner.functionName}(e){`,owner.props,owner.binding])one(source,text);
 const targets=[{owner:renderer,source:readRendererModule(renderer)},...native.map(file=>({file,source:fs.readFileSync(file,'utf8')}))];
 const green=targets.every(x=>x.source.includes(terminal33106.commandAfter))&&keyboards.every(x=>x.source.includes(x.owner.after));
 if(!green){for(const x of keyboards)one(x.source,x.owner.before);for(const x of targets)one(x.source,terminal33106.commandBefore);
  if(command==='apply'){
   for(const x of targets){const changed=x.source.replace(terminal33106.commandBefore,()=>terminal33106.commandAfter);if(x.owner)writeRendererModule(x.owner,changed);else fs.writeFileSync(x.file,changed);}
   for(const x of keyboards)writeRendererModule(x.owner,x.source.replace(x.owner.before,()=>x.owner.after));
  }
 }
 return{state:green||command==='apply'?'applied':'needs-apply',targets:[...keyboards.map(x=>x.owner.file),renderer.file,...native].map(file=>path.relative(root,file))};
}
function one(s,v){if(s.split(v).length!==2)throw Error('Upstream changed: terminal module contract '+v)}
