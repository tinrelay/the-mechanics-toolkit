import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';import {parse} from 'acorn';
import {readRendererModule} from '../src/renderer-module.mjs';import {terminalCommandOwner43690,terminal43690,terminalKeyboardOwners43690} from '../patches/terminal-toggle/profiles/build43690.mjs';
export function probeTerminal43690(root){
 const catalogs=[readRendererModule(terminalCommandOwner43690(root)),...['early-bootstrap-134-240d1bfc12bd2703.js'].map(f=>fs.readFileSync(path.join(root,'.vite/build',f),'utf8'))];
 for(const s of catalogs){assert.equal(s.split(terminal43690.commandAfter).length,2);assert.ok(s.includes('defaultKeybindings:[{key:"Control+`"},{key:"CmdOrCtrl+J"}]'));}
 for(const owner of terminalKeyboardOwners43690(root)){
 const source=readRendererModule(owner);
 const node=parse(source,{ecmaVersion:'latest',sourceType:'module'}).body.find(x=>x.type==='FunctionDeclaration'&&x.id.name===owner.functionName);assert.ok(node);const text=source.slice(node.start,node.end);
 let options,dispatched=0;class Element{};
 const compiler={c:n=>Array(n).fill(Symbol())},classifier={Q:()=>false,T:()=>true},shortcut={h:()=>false,E:e=>options=e},commands={a:()=>false,W:id=>{assert.equal(id,'toggleTerminal');dispatched++;return true}},set={E:(x,...choices)=>choices.includes(x)};
 const bindings={P:{r:compiler,I:classifier,_:shortcut,h:commands,S:set},T:{o:compiler,x:classifier,E:shortcut,m:commands,C:set},A:{n:compiler,v:classifier,O:shortcut,m:commands,C:set}}[owner.functionName];
 const fn=Function(...Object.keys(bindings),'Element',text+';return '+owner.functionName)(...Object.values(bindings),Element);
 fn({id:'toggleTerminal',accelerator:'Control+`',allowRepeat:false,capture:true,runInRenderer:true,isMacOS:true});
 assert.equal(options.allowWithinEditable,true);assert.equal(options.enabled,true);
 let prevented=0,stopped=0;options.onKeyDown({target:new Element,defaultPrevented:false,isComposing:false,key:'`',repeat:false,getModifierState:()=>false,preventDefault(){prevented++},stopPropagation(){stopped++}});
 assert.equal(dispatched,1);assert.equal(prevented,1);assert.equal(stopped,1);
 options.onKeyDown({target:new Element,defaultPrevented:false,isComposing:true,key:'Process',getModifierState:()=>false});assert.equal(dispatched,1,'IME composition does not toggle');
 }
 console.log('terminal toggle 43690 behavior probe passed');
}
