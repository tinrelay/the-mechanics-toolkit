import assert from 'node:assert/strict';import{parse}from'acorn';import{readRendererModule}from'../src/renderer-module.mjs';import{probeTranscript46709,probeCollapsedCommand46709}from'./tinrelay-transcript-46709.mjs';import{tinrelayOwners46709}from'../patches/tinrelay-pointer-presentation/profiles/build46709.mjs';
export function probeClassification46709(root,item,acceptance){
 probeTranscript46709(root);
 const o=tinrelayOwners46709(root),shape=(item,kind)=>({item,kind}),identity=e=>e,ordinary={LS:()=>false};
 const bindings=[{u:shape,d:identity,l:{Q:()=>false,L:()=>false}}];
 for(const[index,target]of o.classifiers.entries()){
  const source=readRendererModule(target),nodes=[];walk(parse(source,{ecmaVersion:'latest',sourceType:'module'}),n=>{if(['FunctionDeclaration','FunctionExpression'].includes(n.type)&&source.slice(n.start,n.end).includes('case"exec":return'))nodes.push(n)});const node=nodes.at(-1);assert.ok(node);
  const values=bindings[index],api=Function('MTKtinrelayOutgoingAcceptance',...Object.keys(values),'return ('+source.slice(node.start,node.end)+');')(acceptance,...Object.values(values));
  assert.equal(api(item).kind,'standalone');assert.equal(api({...item,output:'not a receipt'}).kind,'groupable');
 }
 const turn=readRendererModule(o.turn);let gate;walk(parse(turn,{ecmaVersion:'latest',sourceType:'module'}),n=>{
  if(n.type==='IfStatement'&&turn.slice(n.consequent.start,n.consequent.end)==='{oO(s,"keep",t);continue}')gate=n.test;
 });
 const keep=Function('s','MTKpersistentTool','lo','MTKtinrelayOutgoingAcceptance','return ('+turn.slice(gate.start,gate.end)+')');
 const unit=item=>({kind:'standalone',item:{item}});
 assert.equal(keep(unit(item),()=>false,false,acceptance),true);
 assert.equal(keep(unit({...item,output:'not a receipt'}),()=>false,false,acceptance),false);
 const history=readRendererModule({file:o.renderer.file,id:'fw8Z',parameters:['e','t','n']});let wrapper;
 walk(parse(history,{ecmaVersion:'latest',sourceType:'module'}),n=>{if(n.type==='FunctionDeclaration'&&n.id?.name==='N')wrapper=n});assert.ok(wrapper);
 const jsx={jsx:(type,props)=>({type,props}),jsxs:(type,props)=>({type,props}),Fragment:'fragment'},native=()=>{},outgoing=()=>{},original={...item,callId:'send-call'};
 const render=Function('a','l','M','unused','MTKtinrelayNativeHistoryItem','return ('+history.slice(wrapper.start,wrapper.end)+');')(jsx,{c:n=>Array(n).fill(Symbol.for('react.memo_cache_sentinel'))},{F:native,MTKtinrelayOutgoingExec:outgoing},native,native);
 const input={conversationId:'source-task',historyEntityKey:'history',toolActivityTurnKey:'source-task'+String.fromCharCode(0)+'source-turn',item:original,isReadOnly:false};
 const result=render(input);assert.equal(result.type,outgoing,'the original command output reaches presentation before native deferral');
 assert.equal(result.props.item,original);assert.deepEqual(acceptance(result.props.item),acceptance(item));
 assert.equal(result.props.sourceThreadId,'source-task');assert.equal(result.props.sourceTurnId,'source-turn','derive the actual missing turnId from the native activity key');
 assert.equal(result.props.Component,native);assert.equal(render({...input,item:{type:'reasoning'}}).type,native);
 assert.equal(render({...input,toolActivityTurnKey:'another-task'+String.fromCharCode(0)+'turn'}).props.sourceTurnId,undefined,'a foreign activity key supplies no source turn');
 let rowBuilder;const registrations=[];walk(parse(turn,{ecmaVersion:'latest',sourceType:'module'}),n=>{if(n.type==='VariableDeclarator'&&n.id.name==='ow')rowBuilder=n.init;if(n.type==='CallExpression'&&n.callee.name==='ow'&&n.arguments[0]?.value==='mtk-tinrelay-outgoing-turn-presentations')registrations.push(n)});
 assert.equal(registrations.length,1);
 const call=registrations[0],program=turn.slice(call.start,call.end);
 assert.ok(call.end<turn.indexOf('let oS=om.length,')&&turn.indexOf('let oS=om.length,')<turn.indexOf('for(let{unit:s,role:r}of ek.k('),'radio presentation precedes activity and deferred response rows');
 // Run Codex's row builder too. An empty bubble would move the disclosure
 // boundary in every turn, even those with no radio traffic.
 const register=Function('om','MTKradioCard','ey',
  'let lo=false,r3=false,oy=null;const ow='+turn.slice(rowBuilder.start,rowBuilder.end)+';'+program);
 const card={type:'radio'},rows=[],roles={k:row=>row.kind};
 register(rows,card,roles);
 register(rows,null,roles);
 assert.equal(rows.length,1,'no empty row for an unverified or absent send');
 assert.equal(rows[0].kind,'bubble','a settled send must precede the Worked header, outside activity');
 assert.equal(rows[0].node,card);
 assert.equal(rows[0].userBubble,false);
 assert.equal(rows[0].canFollow,false);
 const hookStart=turn.indexOf('MTKuseTinrelaySourceTurn({'),hookEnd=turn.indexOf('if(sL){let e,t,n;',hookStart);
 assert.ok(hookStart>0&&hookEnd>hookStart&&hookEnd<call.start,'turn owns capture before any collapsed row can hide it');
 const renderTurn=Function('MTKuseTinrelaySourceTurn','MTKuseTinrelayPresentations','tb','tO','s_','tF','rj','t_','tE',
  turn.slice(hookStart,hookEnd)+'return MTKradioCard');
 for(const active of [true,false]){
  const node=renderTurn(props=>assert.equal(props.historyEntityKey,'history'),props=>{
   assert.equal(props.turnFinished,!active);assert.deepEqual(props.items,[item]);
   return props.turnFinished?card:null;
  },'source-task','source-turn',active,{items:[item],status:active?'inProgress':'complete'},{completed:!active,phase:'final_answer'},'local','history');
  assert.equal(node,active?null:card);
 }
 probeCollapsedCommand46709(root);

}
function walk(n,f){if(!n||typeof n!=='object')return;if(typeof n.type==='string')f(n);for(const x of Object.values(n)){if(Array.isArray(x)){for(const y of x)walk(y,f);}else if(x&&typeof x==='object')walk(x,f)}}
