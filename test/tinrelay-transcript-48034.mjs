import fs from 'node:fs';import path from 'node:path';import {mainProcessAsset} from '../src/main-process-asset.mjs';
import assert from 'node:assert/strict';
import {parse} from 'acorn';
import {readRendererModule} from '../src/renderer-module.mjs';
import {tinrelayOwners48034} from '../patches/tinrelay-pointer-presentation/profiles/build48034.mjs';

export function probeTranscript48034(root){
 const source=readRendererModule(tinrelayOwners48034(root).renderer),ast=parse(source,{ecmaVersion:'latest',sourceType:'module'});
 const names=['MTKtinrelayTranscriptCommand','MTKtinrelayCaptureSourceTurn','MTKtinrelayCaptureTurn','MTKtinrelayOutgoingAcceptance'];
 const functions=names.map(name=>{const node=ast.body.find(n=>n.type==='FunctionDeclaration'&&n.id.name===name);assert.ok(node,'native transcript capture exists: '+name);return source.slice(node.start,node.end)}).join('');
 const accepted={state:'accepted',sender_ship:'source-ship',recipient_ship:'target-ship',transmission_id:'12345678-1234-4234-8234-123456789abc'};
 const command={type:'commandExecution',id:'radio-command',status:'completed',command:'/bin/zsh -lc "tinrelay --ship source-ship send vera@target-ship"',exitCode:0};
 let detailOpen=false;const releases=[],lookups=[],seen={current:new Set},effects=[];
 const transcript={Q:Symbol("detail reader")};
 const scope={watch(fn){let key;fn({get(atom,value){assert.equal(atom,transcript.Q);key=value}});assert.deepEqual(key,{hostId:'local',threadId:'source',entityKey:'turn:actual-history-key',itemId:'radio-command'});detailOpen=true;return()=>releases.push(key.itemId)}};
 const hooks={g:()=>scope,_:(_atom,key)=>{assert.deepEqual(key,{hostId:'local',threadId:'source',entityKey:'turn:actual-history-key'});return[null,api.map({...command,...detailOpen?{aggregatedOutput:JSON.stringify(accepted)+'\n'}:{}}),null]}};
 const atom={},react={useRef:()=>seen,useEffect:(f,deps)=>{f.deps=deps;effects.push(f)}},bus={dispatchMessage:(type,payload)=>lookups.push({type,payload})};
 const api=Function('MTKtinrelayTranscript','MTKtinrelayTranscriptHooks','MTKtinrelayTranscriptScope','MTKtinrelayTranscriptCommands','MTKtinrelayReact','MTKtinrelayBus','MTKtinrelayOutgoingAnchorState','crypto',functions+';return{map:MTKtinrelayTranscriptCommand,capture:MTKtinrelayCaptureSourceTurn};')(transcript,hooks,scope,atom,react,bus,()=>({records:new Map}),{randomUUID:()=> 'request'});
 const props={conversationId:'source',turnId:'source-turn',hostId:'local',historyEntityKey:'turn:actual-history-key'};
 assert.notEqual(api.map(command),null,'the actual shell-quoted native command can request deferred stdout');
 assert.notEqual(api.map({...command,command:"/bin/sh -c 'tinrelay --ship source-ship send vera@target-ship'"}),null);
 assert.notEqual(api.map({...command,command:'tinrelay --ship source-ship send vera@target-ship'}),null);
 assert.equal(api.capture(props),null,'capture is independent of visible command/activity rows');
 const retainEffect=effects.shift(),retainedDependencies=retainEffect.deps,release=retainEffect();effects.shift()();assert.equal(detailOpen,true,'uses native detail retention to request withheld command output');assert.equal(lookups.length,0,'missing stdout cannot establish acceptance');
 api.capture(props);assert.deepEqual(effects.shift().deps,retainedDependencies,'stdout hydration does not close and reopen the native detail reader');effects.shift()();assert.equal(lookups.length,1,'hydrated canonical stdout resolves the observer event');assert.equal(lookups[0].payload.transmissionId,accepted.transmission_id);assert.equal(lookups[0].payload.sourceThreadId,'source');assert.equal(lookups[0].payload.sourceTurnId,'source-turn');
 api.capture(props);effects.shift();effects.shift()();assert.equal(lookups.length,1,'same source turn does not repeat the lookup');release();assert.deepEqual(releases,['radio-command'],'native detail reader is released on unmount');
 assert.equal(api.map({...command,command:'echo hello'}),null,'unrelated commands do not request stdout');
 assert.equal(api.map({...command,type:'userMessage'}),null);
 console.log('TinRelay native transcript hydration probe passed');
}

// Exercise the actual pre-render projection. A detail reader cannot hydrate an
// item that Codex already omitted from the completed turn's transcript slots.
export function probeCollapsedCommand48034(root) {
 const command = {type:'commandExecution',status:'completed',exitCode:0,
  command:'/bin/zsh -lc "tinrelay --ship source-ship send vera@target-ship --as author"'};
 for (const file of [mainProcessAsset(root),path.join(root,'.vite/build/app-server-host.js'),
  path.join(root,'webview/assets/async/509236.9d5822ab29.js')]) {
  const source=fs.readFileSync(file,'utf8');
  const start=source.indexOf('case"commandExecution":return"inProgress"===');
  const end=source.indexOf('case"userInputResponse":',start);
  assert.ok(start>=0 && end>start && end-start<1024,'unique command role in '+file);
  const role=Function('e','switch(e.type){'+source.slice(start,end)+'}');
  assert.equal(role(command),'keep','completed send remains available before expansion in '+path.basename(file));
  assert.equal(role({...command,command:'tinrelay --ship source-ship radio status transmission abc'}),'work');
  assert.equal(role({...command,command:'echo hello'}),'work');
  assert.equal(role({...command,exitCode:1}),'work');
  assert.equal(role({...command,status:'inProgress',exitCode:null,command:'sleep 1'}),'keep');
 }
}
