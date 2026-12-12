import assert from 'node:assert/strict';import{parse}from'acorn';import{readRendererModule}from'../src/renderer-module.mjs';import{probeTranscript38863}from'./tinrelay-transcript-38863.mjs';import{tinrelayOwners38863}from'../patches/tinrelay-pointer-presentation/profiles/build38863.mjs';
export function probeClassification38863(root,item,acceptance){
 probeTranscript38863(root);
 const o=tinrelayOwners38863(root),shape=(item,kind)=>({item,kind}),identity=e=>e,ordinary={LS:()=>false};
 const bindings=[{u:shape,d:identity,o:{QY:()=>false,Lp:()=>false}}];
 for(const[index,target]of o.classifiers.entries()){
  const source=readRendererModule(target),nodes=[];walk(parse(source,{ecmaVersion:'latest',sourceType:'module'}),n=>{if(['FunctionDeclaration','FunctionExpression'].includes(n.type)&&source.slice(n.start,n.end).includes('case"exec":return'))nodes.push(n)});const node=nodes.at(-1);assert.ok(node);
  const values=bindings[index],api=Function('MTKtinrelayOutgoingAcceptance',...Object.keys(values),'return ('+source.slice(node.start,node.end)+');')(acceptance,...Object.values(values));
  assert.equal(api(item).kind,'standalone');assert.equal(api({...item,output:'not a receipt'}).kind,'groupable');
 }
 const source=readRendererModule(o.activity);let node;walk(parse(source,{ecmaVersion:'latest',sourceType:'module'}),x=>{if(x.type==='FunctionExpression'&&source.slice(x.start,x.end).includes('return{collapsibleUnits:s,expandedUnits:r,persistentUnits:o,'))node=x});assert.ok(node);
 const partition=Function('MTKtinrelayOutgoingAcceptance','h','x','g','return ('+source.slice(node.start,node.end)+');')(acceptance,{HC:()=>false,Gx:()=>false},{Q1:()=>false},{Yr:()=>false});
 const unit=item=>({kind:'standalone',item:{item}}),options={hasFollowingFinalAnswer:true,keepMcpAppEntriesPersistent:false};
 assert.deepEqual(partition([unit(item)],options).persistentUnits,[unit(item)]);
 assert.deepEqual(partition([unit({...item,output:'not a receipt'})],options).persistentUnits,[]);
 const history=readRendererModule({file:o.renderer.file,id:'fw8Z',parameters:['e','t','n']});let wrapper;
 walk(parse(history,{ecmaVersion:'latest',sourceType:'module'}),n=>{if(n.type==='FunctionDeclaration'&&n.id?.name==='M')wrapper=n});assert.ok(wrapper);
 const jsx={jsx:(type,props)=>({type,props}),jsxs:(type,props)=>({type,props}),Fragment:'fragment'},native=()=>{},outgoing=()=>{},original={...item,callId:'send-call'};
 const render=Function('l','a','C','unused','MTKtinrelayNativeHistoryItem','return ('+history.slice(wrapper.start,wrapper.end)+');')(jsx,{c:n=>Array(n).fill(Symbol.for('react.memo_cache_sentinel'))},{F:native,MTKtinrelayOutgoingExec:outgoing},native,native);
 const input={conversationId:'source-task',historyEntityKey:'history',toolActivityTurnKey:'source-task'+String.fromCharCode(0)+'source-turn',item:original,isReadOnly:false};
 const result=render(input);assert.equal(result.type,outgoing,'the original command output reaches presentation before native deferral');
 assert.equal(result.props.item,original);assert.deepEqual(acceptance(result.props.item),acceptance(item));
 assert.equal(result.props.sourceThreadId,'source-task');assert.equal(result.props.sourceTurnId,'source-turn','derive the actual missing turnId from the native activity key');
 assert.equal(result.props.Component,native);assert.equal(render({...input,item:{type:'reasoning'}}).type,native);
 assert.equal(render({...input,toolActivityTurnKey:'another-task'+String.fromCharCode(0)+'turn'}).props.sourceTurnId,undefined,'a foreign activity key supplies no source turn');
 const turn=readRendererModule(o.turn);assert.ok(turn.includes('turnFinished:!tT&&(M.status==="cancelled"||lv?.completed===!0&&lv?.phase==="final_answer")'));
 const registrations=[];walk(parse(turn,{ecmaVersion:'latest',sourceType:'module'}),n=>{if(n.type==='CallExpression'&&n.callee.name==='ry'&&(['mtk-tinrelay-outgoing-turn-presentations','agent-activity'].includes(n.arguments[0]?.value)||turn.slice(n.arguments[0]?.start,n.arguments[0]?.end).includes('"assistant-item"')))registrations.push(n)});
 assert.equal(registrations.length,3,'native activity, reply and outgoing-card registrations');registrations.sort((a,b)=>a.start-b.start);
 const program=registrations.map(n=>'ry('+turn.slice(n.arguments[0].start,n.arguments[0].end)+','+(n.arguments[0].value==='mtk-tinrelay-outgoing-turn-presentations'?turn.slice(n.arguments[1].start,n.arguments[1].end)+','+turn.slice(n.arguments[2].start,n.arguments[2].end):'null')+');').join('');
 const register=Function('ry','l','MTKtinrelayOutgoingTurnPresentations','I','A','tT','M','lv','nJ','e','x','b','MTKtinrelayCaptureSourceTurn',program);
 for(const active of[true,false]){const rows=[];register((key,node,options)=>rows.push({key,node,options}),{jsx:(type,props)=>({type,props}),jsxs:(type,props)=>({type,props}),Fragment:'fragment'},()=>{},'source-task','source-turn',active,{items:[item],status:active?'inProgress':'completed'},{completed:!active,phase:'final_answer'},false,'final','local','history',()=>{});
  assert.deepEqual(rows.map(r=>r.key),['mtk-tinrelay-outgoing-turn-presentations','agent-activity','assistant-item'],'collapsing activity keeps sends before incoming activity and the assistant reply');
  assert.equal(rows[0].node.props.children[0].props.historyEntityKey,'history');assert.equal(rows[0].node.props.children[1].props.turnFinished,!active);assert.deepEqual(rows[0].node.props.children[1].props.items,[item],'actual turn registration supplies canonical commands without mounting activity');assert.deepEqual(rows[0].options,{canOwnLatestTurnFollowContent:false,isResponseContent:false});
 }
}
function walk(n,f){if(!n||typeof n!=='object')return;if(typeof n.type==='string')f(n);for(const x of Object.values(n)){if(Array.isArray(x)){for(const y of x)walk(y,f);}else if(x&&typeof x==='object')walk(x,f)}}
