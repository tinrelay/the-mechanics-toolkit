import fs from 'node:fs';import path from 'node:path';
import {readRendererModule,writeRendererModule} from '../../../src/renderer-module.mjs';
export const terminalCommandOwner38863=root=>({file:path.join(root,'webview/assets/async/897228.23e5da3446.js'),id:'Qph1',parameters:['e','t','n']});
export const terminal38863={
 commandBefore:'"toggleTerminal"),requiredAccess:"codexLocal",unifiedSearchGroupKey:"panels",',

};
terminal38863.commandAfter=terminal38863.commandBefore.replace('unifiedSearchGroupKey:','shortcutScope:"app",unifiedSearchGroupKey:');
export const terminalKeyboardOwners38863=root=>[{"file":"925098.bb78be93a0.js","id":"EOr7","parameters":["e","t","n"],"functionName":"O","cache":"c","classifier":"I","commandBus":"f","dispatcher":"p","binding":"p=n(\"q3HK\")","props":"{id:d,accelerator:u,allowRepeat:h,capture:f,runInRenderer:m,isMacOS:g,keyboardEventTarget:v}=e","before":"l=\"composer.toggleDictation\"===d||b&&\"[data-codex-composer]\"||(0,S.E)(d,\"focusPageBlockControls\",\"newPrivatePage\",\"copyPageLink\")||\"clearAllUnreads\"===d&&(0,S.E)(u,\"Shift+Escape\",\"Shift+Esc\")","after":"l=\"toggleTerminal\"===d||\"composer.toggleDictation\"===d||b&&\"[data-codex-composer]\"||(0,S.E)(d,\"focusPageBlockControls\",\"newPrivatePage\",\"copyPageLink\")||\"clearAllUnreads\"===d&&(0,S.E)(u,\"Shift+Escape\",\"Shift+Esc\")"},{"file":"81727.2124b49439.js","id":"EOr7","parameters":["e","t","r"],"functionName":"k","cache":"u","classifier":"_","commandBus":"f","dispatcher":"m","binding":"m=r(\"q3HK\")","props":"{id:d,accelerator:c,allowRepeat:p,capture:f,runInRenderer:h,isMacOS:g,keyboardEventTarget:b}=e","before":"a=\"composer.toggleDictation\"===d||v&&\"[data-codex-composer]\"||(0,C.E)(d,\"focusPageBlockControls\",\"newPrivatePage\",\"copyPageLink\")||\"clearAllUnreads\"===d&&(0,C.E)(c,\"Shift+Escape\",\"Shift+Esc\")","after":"a=\"toggleTerminal\"===d||\"composer.toggleDictation\"===d||v&&\"[data-codex-composer]\"||(0,C.E)(d,\"focusPageBlockControls\",\"newPrivatePage\",\"copyPageLink\")||\"clearAllUnreads\"===d&&(0,C.E)(c,\"Shift+Escape\",\"Shift+Esc\")"}].map(o=>({...o,file:path.join(root,'webview/assets/async',o.file)}));
export function runBuild38863({root,command}){
 const keyboards=terminalKeyboardOwners38863(root).map(owner=>({owner,source:readRendererModule(owner)})),renderer=terminalCommandOwner38863(root),native=["early-bootstrap-868-c80a8c56aa1c07c1.js"].map(file=>path.join(root,'.vite/build',file));
 for(const {source,owner} of keyboards)for(const text of [`function ${owner.functionName}(e){`,owner.props,owner.binding])one(source,text);
 const targets=[{owner:renderer,source:readRendererModule(renderer)},...native.map(file=>({file,source:fs.readFileSync(file,'utf8')}))];
 const green=targets.every(x=>x.source.includes(terminal38863.commandAfter))&&keyboards.every(x=>x.source.includes(x.owner.after));
 if(!green){for(const x of keyboards)one(x.source,x.owner.before);for(const x of targets)one(x.source,terminal38863.commandBefore);
  if(command==='apply'){
   for(const x of targets){const changed=x.source.replace(terminal38863.commandBefore,()=>terminal38863.commandAfter);if(x.owner)writeRendererModule(x.owner,changed);else fs.writeFileSync(x.file,changed);}
   for(const x of keyboards)writeRendererModule(x.owner,x.source.replace(x.owner.before,()=>x.owner.after));
  }
 }
 return{state:green||command==='apply'?'applied':'needs-apply',targets:[...keyboards.map(x=>x.owner.file),renderer.file,...native].map(file=>path.relative(root,file))};
}
function one(s,v){if(s.split(v).length!==2)throw Error('Upstream changed: terminal module contract '+v)}
