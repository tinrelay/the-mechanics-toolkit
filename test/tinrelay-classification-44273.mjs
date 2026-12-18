import assert from 'node:assert/strict';import{parse}from'acorn';import{readRendererModule}from'../src/renderer-module.mjs';import{probeTranscript44273}from'./tinrelay-transcript-44273.mjs';import{tinrelayOwners44273}from'../patches/tinrelay-pointer-presentation/profiles/build44273.mjs';
export function probeClassification44273(root,item,acceptance){
 probeTranscript44273(root);
 const o=tinrelayOwners44273(root),shape=(item,kind)=>({item,kind}),identity=e=>e,ordinary={LS:()=>false};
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
 const registrations=[];walk(parse(turn,{ecmaVersion:'latest',sourceType:'module'}),n=>{if(n.type==='CallExpression'&&n.callee.name==='ow'&&n.arguments[0]?.value==='mtk-tinrelay-outgoing-turn-presentations')registrations.push(n)});
 assert.equal(registrations.length,1);
 const call=registrations[0],program=turn.slice(call.start,call.end);
 assert.ok(call.end<turn.indexOf('let oS=om.length,')&&turn.indexOf('let oS=om.length,')<turn.indexOf('for(let{unit:s,role:r}of ek.k('),'radio presentation precedes activity and deferred response rows');
 const register=Function('ow','s','MTKtinrelayOutgoingTurnPresentations','tb','tO','s_','tF','rj','t_','tE','MTKtinrelayCaptureSourceTurn',program);
 for(const active of[true,false]){const rows=[];register((key,node,options)=>rows.push({key,node,options}),jsx,()=>{},'source-task','source-turn',active,{items:[item],status:active?'inProgress':'completed'},{completed:!active,phase:'final_answer'},'local','history',()=>{});
  assert.equal(rows[0].node.props.children[0].props.historyEntityKey,'history');assert.equal(rows[0].node.props.children[1].props.turnFinished,!active);assert.deepEqual(rows[0].node.props.children[1].props.items,[item],'actual turn registration supplies canonical commands without mounting activity');assert.deepEqual(rows[0].options,{canFollow:false});
 }
}
function walk(n,f){if(!n||typeof n!=='object')return;if(typeof n.type==='string')f(n);for(const x of Object.values(n)){if(Array.isArray(x)){for(const y of x)walk(y,f);}else if(x&&typeof x==='object')walk(x,f)}}
