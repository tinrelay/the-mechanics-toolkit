import assert from 'node:assert/strict';import fs from 'node:fs';import os from 'node:os';import path from 'node:path';import{createRequire}from'node:module';import{randomUUID}from'node:crypto';import{parse}from'acorn';
import{readRendererModule}from'../src/renderer-module.mjs';import{mainProcessAsset}from'../src/main-process-asset.mjs';import{receiptOwners48034}from'../patches/outgoing-message-receipt/profiles/build48034.mjs';import{waitProfiles48034}from'../patches/wait-thread-roster/profiles/build48034.mjs';
export async function probeReceipts48034(root){
 const o=receiptOwners48034(root),jsx={jsx:(type,props,key)=>({type,props,key}),jsxs:(type,props,key)=>({type,props,key})};function Receipt(){}function Actions(){}
 const packagedExports=new Map,forwardedExports=new Map;
 for(const file of ["../311944.49a4b2a07b.js", "../375946.c9359374cf.js", "../348410.4edb6f9e22.js", "../841797.adba466f78.js", "509236.9d5822ab29.js", "182679.127b0c668f.js", "509236.9d5822ab29.js", "509236.9d5822ab29.js", "509236.9d5822ab29.js"]){
  const source=fs.readFileSync(path.join(root,'webview/assets/async',file),'utf8');
  const tree=parse(source,{ecmaVersion:'latest',sourceType:'module'});
  const modules=tree.body.flatMap(node=>node.declaration?.declarations??node.declarations??[]).find(node=>node.id.name===(file.includes('348410.')?'o':'__webpack_modules__')).init.properties;
  for(const module of modules){
   const exports=new Set;
   walk(module.value.body,call=>{
    if(call.type==='AssignmentExpression'&&call.left?.object?.name===module.value.params[1]?.name&&call.left.property?.type==='Identifier')exports.add(call.left.property.name);
    if(call.type==='AssignmentExpression'&&call.left?.object?.name===module.value.params[0]?.name&&call.left.property?.name==='exports'&&call.right?.type==='CallExpression'&&call.right.callee?.name===module.value.params[2]?.name)forwardedExports.set(module.key.name??module.key.value,call.right.arguments[0]?.value);
    if(call.type==='CallExpression'&&call.callee?.property?.name==='d'&&call.arguments[0]?.name===module.value.params[1]?.name)
     for(const argument of call.arguments.slice(1).filter(value=>value.type==='ObjectExpression'))
      for(const property of argument.properties)exports.add(property.key.name??property.key.value);
   });
   packagedExports.set(module.key.name??module.key.value,exports);
  }
 }
 assert.equal(forwardedExports.get('PsLZ'),'lWHb','React wrapper forwards to the packaged implementation');assert.ok(packagedExports.get('lWHb').has('useState'));packagedExports.set('PsLZ',packagedExports.get('lWHb'));
 assert.equal(forwardedExports.get('Kkz8'),'s0Rj','JSX wrapper forwards to the packaged implementation');packagedExports.set('Kkz8',packagedExports.get('s0Rj'));
 const conversation=readRendererModule(o.conversation),start=conversation.indexOf('const MTKoutboundReceiptContract='),end=conversation.indexOf('n.d(t,{MTKuseOutboundTimeline:',start);assert.ok(end>start);
 const listeners=new Map,dispatches=[],effects=[],realm={},react={useState:x=>[typeof x==='function'?x():x,()=>{}],useEffect:f=>effects.push(f),useMemo:f=>f()};
 const injectedStart=conversation.indexOf('const MTKoutboundReceipt='),injectedEnd=conversation.indexOf('const MTKoutboundReceiptContract=',injectedStart);
 assert.ok(injectedStart>=0&&injectedEnd>injectedStart,'actual conversation initializer is present');
 const initialImports={elKr:{MTKoutboundReceipt:Receipt},PsLZ:react,Kkz8:jsx,iQ1J:{O:{}},DHGv:{m:Actions}};
 const loadInitial=id=>{
  assert.ok(packagedExports.has(id),'conversation initializer requires a real packaged module: '+id);
  return new Proxy(initialImports[id]??{}, {get(value,key){assert.ok(packagedExports.get(id).has(key),'conversation initializer requires a real export: '+id+'.'+String(key));return value[key]}});
 };
 const nativeActions=readRendererModule({file:o.conversation.file,id:'DHGv',parameters:['e','t','n']});
 assert.ok(conversation.includes('eO=n("DHGv")'),'receipt reuses the existing native actions import');
 assert.ok(nativeActions.includes('m:()=>nB')&&nativeActions.includes('copyText:L')&&nativeActions.includes('sentAtMs:$')&&nativeActions.includes('actionRowRef:ei'),'native action component retains the receipt props');
 let turnResolver;walk(parse(conversation,{ecmaVersion:'latest',sourceType:'module'}),node=>{if(node.type==='FunctionDeclaration'&&node.id?.name==='MTKoutboundSourceTurnId')turnResolver=node});assert.ok(turnResolver);
 const resolveTurn=Function('return ('+conversation.slice(turnResolver.start,turnResolver.end)+');')();
 assert.equal(resolveTurn('source',undefined,'source'+String.fromCharCode(0)+'turn'),'turn','activity identity survives absent native turnId');
 assert.equal(resolveTurn('source','native','other'+String.fromCharCode(0)+'turn'),'native');
 assert.equal(resolveTurn('source',undefined,'source'+String.fromCharCode(0)),undefined);
 let rowPublication;walk(parse(conversation,{ecmaVersion:'latest',sourceType:'module'}),node=>{if(node.type==='ConditionalExpression'&&conversation.slice(node.start,node.end).includes('j[438]!==MTKoutboundSourceTurnId'))rowPublication=node});assert.ok(rowPublication);
 const renderRow=Function('j','tM','ea','B','ey','eQ','r','tb','MTKOutboundReceiptLifecycle','MTKoutboundSourceTurnId','let e;return ('+conversation.slice(rowPublication.start,rowPublication.end)+');');
 const rowCache=[],nativeItem={callId:'same-item'},rowArgs=[rowCache,null,'source',nativeItem,undefined];
 const firstRow=renderRow(...rowArgs,'source'+String.fromCharCode(0)+'first',jsx,{w:Receipt},()=>{},resolveTurn);
 const secondRow=renderRow(...rowArgs,'source'+String.fromCharCode(0)+'second',jsx,{w:Receipt},()=>{},resolveTurn);
 assert.equal(firstRow.props.sourceTurnId,'first');assert.equal(secondRow.props.sourceTurnId,'second','reused native item publishes a changed activity source turn');
 const initialized=Function('n','eO',conversation.slice(injectedStart,injectedEnd)+';return {Receipt:MTKoutboundReceipt,Actions:MTKReceiptActions};')(loadInitial,loadInitial('DHGv'));
 assert.equal(initialized.Receipt,Receipt);assert.equal(initialized.Actions,Actions);
 const selectedCalls=Symbol('send selector'),nativeIds=Symbol('native ids'),scope={watch(fn){const ids=[];fn({get(atom,key){assert.equal(atom,transcriptImports.Udxq.Q);ids.push(key.itemId);retained.push(key.itemId)}});return()=>released.push(...ids)}},retained=[],released=[];let transcript=[];
 const transcriptImports={Udxq:{e:(predicate,project)=>{assert.equal(predicate('mcpToolCall'),true);assert.equal(predicate('commandExecution'),false);transcriptImports.project=project;return selectedCalls},h:nativeIds,Q:Symbol("detail reader")},KQsa:{g:()=>scope,_:(atom,key)=>{if(atom===selectedCalls)return transcript.map(transcriptImports.project);assert.equal(atom,nativeIds);return transcript.map(item=>item.id)}},K9HU:{u:scope}};
 const api=Function('MTKReceiptBus','MTKOutboundReceiptReact','MTKReceiptJsx','MTKReceiptActions','MTKoutboundReceipt','globalThis','crypto','n',conversation.slice(start,end)+';return {remember:MTKoutboundRemember,list:MTKoutboundReceiptValues,state:MTKoutboundReceiptState,lifecycle:MTKOutboundReceiptLifecycle,timeline:MTKuseOutboundTimeline,merge:MTKmergeOutboundTimelineRows};')({subscribe:(k,f)=>listeners.set(k,f),dispatchMessage:(type,payload)=>dispatches.push({type,payload})},react,jsx,Actions,Receipt,realm,{randomUUID},id=>transcriptImports[id]??assert.fail('unexpected transcript import '+id));
 const scratch=fs.mkdtempSync(path.join(os.tmpdir(),'tmtk-receipt-48034-'));try{
  const native=fs.readFileSync(mainProcessAsset(root),'utf8'),begin=native.indexOf('const MTKoutboundReceiptContract='),ast=parse(native,{ecmaVersion:'latest',sourceType:'module'});let last;
  walk(ast,x=>{if(x.type==='FunctionDeclaration'&&x.id?.name==='MTKoutboundReceiptList')last=x});assert.ok(last&&last.end>begin);
  const makeCache=()=>Function('require','process','Buffer','tA',native.slice(begin,last.end)+';return {remember:MTKoutboundReceiptRemember,list:MTKoutboundReceiptList};')(createRequire(import.meta.url),process,Buffer,{app:{getPath:()=>scratch}});
  const cache=makeCache(),record={callId:'accepted-call',contract:'outgoing-message-receipt-v1',prompt:'Coordinator → Engineer — hello',recordedAtMs:100,sourceThreadId:'source',sourceTurnId:'turn',targetHostId:'local',targetThreadId:'ada'};
  const live=api.lifecycle({item:{completed:true,success:true},record});assert.equal(live.type,Receipt);assert.equal(live.props.Actions,Actions);for(const f of effects.splice(0))f();assert.equal(dispatches.length,1);assert.equal(api.remember(record),false);assert.equal(dispatches.length,1);assert.deepEqual(api.list(api.state('source')),[]);
  const coldSend={type:'dynamic-tool-call',callId:'cold-send',namespace:'codex_app',tool:'send_message_to_thread',arguments:{threadId:'ada',hostId:'local',prompt:'hello from collapsed activity'},completed:true,success:true};
  assert.equal(api.timeline({conversationId:'cold-source',turnId:'cold-turn',items:[coldSend,{...coldSend,callId:'failed-send',success:false},{...coldSend,callId:'pending-send',completed:false},{...coldSend,callId:'foreign-send',namespace:'other'}]}).items.length,3,'pending and failed sends are visible too, while unrelated tools are excluded');
  for(const effect of effects.splice(0))effect();
  const coldWrite=dispatches.find(d=>d.type==='mtk-outbound-receipt-remember'&&d.payload.record.callId==='cold-send');
  assert.ok(coldWrite,'a successful send is persisted from its source turn even when its activity row never mounts');
  assert.equal(dispatches.filter(d=>d.type==='mtk-outbound-receipt-remember'&&d.payload.record.sourceThreadId==='cold-source').length,1,'only the completed successful local send is captured');
  assert.equal(coldWrite.payload.record.sourceThreadId,'cold-source');assert.equal(coldWrite.payload.record.sourceTurnId,'cold-turn');
  const coldSaved=cache.remember(coldWrite.payload.record);
  listeners.get('mtk-outbound-receipt-remember-result')({requestId:coldWrite.payload.requestId,ok:true,record:coldSaved});
  const coldView=api.timeline({conversationId:'cold-source',turnId:'cold-turn',items:[coldSend]});assert.equal(coldView.items.length,1,'live and saved copies share one call identity');
  const orphan=api.merge([],api.timeline({conversationId:'cold-source',turnId:'cold-turn',items:[]}));assert.equal(orphan.length,1,'saved receipt remains when the lightweight call is absent');
  assert.equal(orphan[0].node.props.item.arguments.prompt,coldSend.arguments.prompt);
  const saved=cache.remember(record);assert.deepEqual(saved,record);assert.deepEqual(makeCache().list('source'),[record],'receipt survives a new native helper realm');
  listeners.get('mtk-outbound-receipt-remember-result')({requestId:dispatches[0].payload.requestId,ok:true,record:saved});assert.equal(api.lifecycle({item:{},record}),null,'acknowledged sends have one timeline owner');
  transcript=[{type:'mcpToolCall',id:'accepted-call',server:'codex_app',tool:'send_message_to_thread',status:'completed',arguments:{threadId:'ada',prompt:record.prompt}}];
  const view=api.merge([],api.timeline({conversationId:'source',turnId:'turn',historyEntityKey:'native-history',items:[]}));assert.equal(view.length,1,'a transcript ID no longer hides the receipt behind an unmounted native row');
  assert.equal(view[0].role,'bubble');assert.equal(view[0].node.props.item.recordedAtMs,100,'acknowledged receipt retains its original timestamp');
  transcript=[{...transcript[0],status:'inProgress'}];assert.equal(api.timeline({conversationId:'source',turnId:'turn',historyEntityKey:'native-history',items:[]}).items[0].completed,true,'an acknowledged send does not regress while native metadata catches up');
  for(const effect of effects.splice(0))effect();assert.ok(retained.includes('accepted-call'),'native detail reader is retained independently of the activity child');
  transcript=[{...transcript[0],id:'pending-call',status:'inProgress'}];
  const pending=api.timeline({conversationId:'source',turnId:'pending-turn',historyEntityKey:'native-history',items:[]});assert.equal(pending.items.length,1);assert.equal(pending.items[0].completed,false,'a live send is visible before acknowledgment');
  transcript=[{type:'mcpToolCall',id:'deferred-call',server:'codex_app',tool:'send_message_to_thread',status:'inProgress'}];
  const deferredProps={conversationId:'source',turnId:'deferred-turn',historyEntityKey:'native-history',items:[]};
  assert.equal(api.timeline(deferredProps).items.length,0,'withheld arguments cannot fabricate message content');
  let releaseDeferred;for(const effect of effects.splice(0)){const before=retained.length,release=effect();if(retained.slice(before).includes('deferred-call'))releaseDeferred=release}
  assert.ok(retained.includes('deferred-call'),'known sends request native details even when the lightweight turn omitted the call');
  transcript=[{...transcript[0],arguments:{threadId:'ada',prompt:'hydrated reply'}}];
  const hydrated=api.timeline(deferredProps);assert.equal(hydrated.items.length,1);assert.equal(hydrated.items[0].completed,false);
  assert.equal(hydrated.items[0].arguments.prompt,'hydrated reply');releaseDeferred();assert.ok(released.includes('deferred-call'),'unmount releases the native detail reader');
  transcript=[];
  assert.deepEqual(cache.remember({...record,prompt:'different'}),record,'same call identity returns its first durable record');assert.deepEqual(makeCache().list('source'),[record]);
  for(const[index,target]of o.send.entries()){
   const source=readRendererModule(target),p=waitProfiles48034[index],nodes=parse(source,{ecmaVersion:'latest',sourceType:'module'}).body;
   const helper=nodes.filter(x=>x.type==='FunctionDeclaration'&&/^MTK(?:outbound|Outbound|renderOutbound)/.test(x.id.name)).map(x=>source.slice(x.start,x.end)).join('');
   const begin=source.indexOf('const MTKoutboundStoreHook='),end=source.indexOf(`;${p.loader}.d(t,{MTKoutboundReceipt:`,begin)+1,bindings=source.slice(begin,end);assert.ok(end>begin);
   const titleAtom={},threadAtom={};let title=null;const routed=[];const imports=id=>({'KQsa':{g:()=>({}),_:(atom,key)=>{if(atom===titleAtom)return title;if(atom===threadAtom)return{summary:{title,cwd:'/projects/example-search'}};assert.fail('unknown title binding')}},'K9HU':{u:{}},'qFGj':{QR:titleAtom,hO:threadAtom},'uU9h':{m:{Root:'tooltip-root',Content:'tooltip-content',Trigger:'tooltip-trigger'}},'PsLZ':react,'bRQf':{J:'formatter'}}[id]??assert.fail('unknown import '+id));
   const values={[p.jsx]:jsx,[p.normalize.match(/,([\w$]+)\./)[1]]:{uL:x=>x,cb:x=>'/local/'+x},[p.hostBridge.split('.')[0]]:{O:{dispatchHostMessage:m=>routed.push(m)}},[p.genericRender]:()=>null};
   const features={__MTK_PATCH_REGISTRY__:{apiVersion:1,packages:{crossTaskAttribution:{version:3,resolveTaskLabel:({title,cwd})=>title?.includes(' — ')?title.split(' — ')[0]:title?cwd.split('/').at(-1)+'/'+title:null},taskVisualPalette:{version:1,resolveTaskColor:()=> '#22AA44'}}}};
   let formatterLoaded=false,formatterAvailable=false;
   const packagedImports=id=>{
    if(id==='bRQf'){assert.equal(formatterAvailable,true,'formatter is required only while rendering the preview');formatterLoaded=true;}
    assert.ok(packagedExports.has(id),'receipt initializer requires a packaged module: '+id);
    const stub=imports(id);
    return new Proxy(stub,{get(value,key){assert.ok(packagedExports.get(id).has(key),'packaged export '+id+'.'+String(key));return value[key]}});
   };
   const render=Function(p.loader,'globalThis',...Object.keys(values),bindings+helper+';return MTKOutboundMessageReceipt;')(packagedImports,features,...Object.values(values));
   assert.equal(formatterLoaded,false,'cold tool initializer does not require the conversation formatter');formatterAvailable=true;
   const item={arguments:{threadId:'ada',hostId:'local',prompt:'hello'},completed:true,success:true};const collect=n=>n==null?[]:typeof n==='object'?[n,...Object.values(n.props??{}).flatMap(x=>Array.isArray(x)?x.flatMap(collect):collect(x))]:[];
   let output=render({item}),button=collect(output).find(x=>x.type==='button');assert.match(button.props.children,/^Task ada/);title='Ada — Coordinator';output=render({item});button=collect(output).find(x=>x.type==='button');assert.equal(button.props.children,'Ada','title resolves after first render');button.props.onClick({preventDefault(){},stopPropagation(){}});assert.equal(routed[0].path,'/local/ada');assert.equal(typeof output.type,'function');
   const hover=output.type(output.props);assert.equal(hover.type,'tooltip-root');assert.equal(hover.props.open,false);assert.equal(typeof hover.props.onOpenChange,'function');assert.equal(hover.props.interactive,true);assert.equal(hover.props.delayDuration,800);
   const trigger=hover.props.children[0],content=hover.props.children[1];assert.equal(trigger.type,'tooltip-trigger');assert.equal(trigger.props.children,output.props.children);assert.equal(content.type,'tooltip-content');assert.equal(content.props.maxWidth,'none');assert.equal(content.props.style.padding,0);assert.equal(content.props.children.props.style.maxWidth,output.props.tooltipMaxWidth);
   const formatted=collect(hover).find(x=>typeof x.type==='function');assert.ok(formatted,'hover contains deferred native formatted text');assert.equal(formatted.type(formatted.props).type,'formatter');assert.equal(formatterLoaded,true);
   title='ticket-inbox';button=collect(render({item})).find(x=>x.type==='button');assert.equal(button.props.children,'example-search/ticket-inbox','project comes from recipient summary');
  }
  const turn=readRendererModule(o.turn),dynamic=readRendererModule(o.dynamic);assert.ok(conversation.includes('canOwnLatestTurnFollowContent: false, isResponseContent: false'));assert.ok(turn.includes('conversationId:tw,turnId:tL'));assert.ok(dynamic.includes('turnId:MTKsourceTurnId,ReceiptLifecycle:MTKReceiptLifecycle'));
  const turnTree=parse(turn,{ecmaVersion:'latest',sourceType:'module'});let hookCall;
  walk(turnTree,node=>{if(node.type==='VariableDeclarator'&&node.id.name==='MTKoutboundTimeline')hookCall=node.init});assert.ok(hookCall);
  const items=[coldSend],provided=Function('MTKuseOutboundTimeline','tw','tL','tS','tM','tG','return ('+turn.slice(hookCall.start,hookCall.end)+');')(p=>p,'source','turn','local','history',{items});
  assert.equal(provided.items,items,'the actual parent turn hook receives canonical items without mounting activity');
  assert.ok(turn.includes('MTKbodyLength=oC.length,oB=MTKmergeOutboundTimelineRows(oC.slice(),MTKoutboundTimeline)'));
  console.log('outgoing receipts 48034 behavior and persistence probe passed');
 }finally{fs.rmSync(scratch,{recursive:true,force:true})}
}

function walk(node,visit){if(node==null||typeof node!=='object')return;if(typeof node.type==='string')visit(node);for(const value of Object.values(node)){if(Array.isArray(value))for(const child of value)walk(child,visit);else if(value&&typeof value==='object')walk(value,visit)}}
