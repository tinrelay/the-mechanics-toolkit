import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';import {parse} from 'acorn';
import {readRendererModule} from '../src/renderer-module.mjs';import {terminalCommandOwner40556,terminal40556,terminalKeyboardOwners40556} from '../patches/terminal-toggle/profiles/build40556.mjs';
export function probeTerminal40556(root){
 const catalogs=[readRendererModule(terminalCommandOwner40556(root)),...['early-bootstrap-868-e980d0acd4017e78.js'].map(f=>fs.readFileSync(path.join(root,'.vite/build',f),'utf8'))];
 for(const s of catalogs){assert.equal(s.split(terminal40556.commandAfter).length,2);assert.ok(s.includes('defaultKeybindings:[{key:"Control+`"},{key:"CmdOrCtrl+J"}]'));}
 for(const owner of terminalKeyboardOwners40556(root)){
 const source=readRendererModule(owner);
 const node=parse(source,{ecmaVersion:'latest',sourceType:'module'}).body.find(x=>x.type==='FunctionDeclaration'&&x.id.name===owner.functionName);assert.ok(node);const text=source.slice(node.start,node.end);
 let options,dispatched=0;class Element{};
 const compiler={c:n=>Array(n).fill(Symbol())},classifier={QR:()=>false,TY:()=>true},shortcut={ho:()=>false,EE:e=>options=e},commands={aP:()=>false,W7:id=>{assert.equal(id,'toggleTerminal');dispatched++;return true}},set={E:(x,...choices)=>choices.includes(x)};
 const bindings=owner.parameters.at(-1)==="n"?{r:compiler,I:classifier,_:shortcut,p:commands,S:set}:{o:compiler,_:classifier,y:shortcut,m:commands,C:set};
 const fn=Function(...Object.keys(bindings),'Element',text+';return '+owner.functionName)(...Object.values(bindings),Element);
 fn({id:'toggleTerminal',accelerator:'Control+`',allowRepeat:false,capture:true,runInRenderer:true,isMacOS:true});
 assert.equal(options.allowWithinEditable,true);assert.equal(options.enabled,true);
 let prevented=0,stopped=0;options.onKeyDown({target:new Element,defaultPrevented:false,isComposing:false,key:'`',repeat:false,getModifierState:()=>false,preventDefault(){prevented++},stopPropagation(){stopped++}});
 assert.equal(dispatched,1);assert.equal(prevented,1);assert.equal(stopped,1);
 options.onKeyDown({target:new Element,defaultPrevented:false,isComposing:true,key:'Process',getModifierState:()=>false});assert.equal(dispatched,1,'IME composition does not toggle');
 }
 console.log('terminal toggle 40556 behavior probe passed');
}
