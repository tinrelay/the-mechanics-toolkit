import assert from 'node:assert/strict';
import {MTKmergeOutboundTimelineRows as merge, MTKoutboundTranscriptSend as project} from '../patches/outgoing-message-receipt/timeline.mjs';
const request = id => ({key: id, role: 'keep', MTKsource: {type: 'user-message', searchItemId: id}, node: id});
const send = (callId, completed = true) => ({type: 'dynamic-tool-call', namespace: 'codex_app',
  tool: 'send_message_to_thread', callId, arguments: {threadId: 'recipient', prompt: 'reply'}, completed, success: completed});
const rows = [request('request-one'), {key: 'working', role: 'work', node: 'collapsed'},
  request('request-two'), {key: 'final', role: 'final', node: 'final'}];
const order = ['request-one', 'send-one', 'request-two', 'send-two'];
const output = merge(rows, {items: [send('send-two'), send('send-one')], order}, item => item.callId);
assert.deepEqual(output.map(row => row.key), ['request-one', 'working', 'mtk-outgoing-send-one',
  'request-two', 'mtk-outgoing-send-two', 'final']);
assert.equal(output.find(row => row.key === 'working'), rows[1], 'native collapsed activity is preserved');
for (const completed of [false, true]) {
  const result = merge(rows, {items: [send('send-two', completed)], order}, item => item);
  const row = result.find(row => row.key === 'mtk-outgoing-send-two');
  assert.equal(row.role, 'bubble', 'pending and completed sends stay outside work');
  assert.equal(row.kind, 'bubble', 'the native turn keeps the card outside collapsed work');
  assert.equal(row.canFollow, false, 'the card cannot become the current scroll target');
  assert.equal(row.node.completed, completed);
  assert.ok(result.indexOf(row) > result.indexOf(rows[2]), 'the reply follows the request');
}
const nativeRows = [{key:'work',kind:'work'}, {key:'answer',kind:'final'}];
assert.deepEqual(merge(nativeRows,{items:[send('saved')],order:[]},item=>item).map(row=>row.key),
  ['work','mtk-outgoing-saved','answer'],'a receipt without a transcript position precedes the final native row');
const raw = {type: 'mcpToolCall', id: 'send-one', server: 'codex_app', tool: 'send_message_to_thread',
  arguments: {threadId: 'recipient', prompt: 'reply'}, status: 'inProgress'};
assert.equal(project(raw).completed, false);
assert.equal(project({...raw, status: 'completed'}).success, true);
assert.equal(project({...raw, status: 'completed', error: {message: 'failed'}}).success, false);
assert.equal(project({...raw, server: 'unrelated'}), null);
assert.equal(project({...raw, tool: 'read_thread'}), null);
assert.equal(project({...raw, type: 'dynamicToolCall', namespace: 'other'}), null);
const sparse = Array(5); sparse[1] = 'request-one'; sparse[4] = 'send-one';
assert.deepEqual(merge([request('request-one')], {items: [send('send-one')], order: sparse}, item => item).map(row => row.key),
  ['request-one', 'mtk-outgoing-send-one'], 'native pagination gaps do not crash ordering');
const lateRequest=request('late-request');
for(const final of [{key:'earlier-answer',role:'final',MTKsource:{searchItemId:'earlier-answer'}}, {key:'earlier-answer',role:'final'}]) {
  assert.deepEqual(merge([final,lateRequest], {items:[send('late-send')],order:['earlier-answer','late-request','late-send']}, item=>item).map(row=>row.key),
    ['earlier-answer','late-request','mtk-outgoing-late-send'],'a reply after a later incoming request must not jump before an earlier final answer');
}
console.log('outgoing timeline live/settled ordering probe passed');

if (process.argv[2]) {
  const {receiptOwners48034} = await import('../patches/outgoing-message-receipt/profiles/build48034.mjs');
  const {readRendererModule} = await import('../src/renderer-module.mjs');
  const {parse} = await import('acorn');
  const owners = receiptOwners48034(process.argv[2]);
  const source = readRendererModule(owners.conversation), turn = readRendererModule(owners.turn);
  const tree = parse(source, {ecmaVersion: 'latest'});
  const hook = tree.body.find(node => node.id?.name === 'MTKuseOutboundTimeline');
  assert.ok(hook, 'the current turn reads task-message metadata before any activity child mounts');
  const actualNames=['MTKisOutboundTaskCall','MTKoutboundItemId','MTKmergeOutboundTimelineRows'];
  const actualFunctions=actualNames.map(name=>{const fn=tree.body.find(node=>node.id?.name===name);assert.ok(fn);return source.slice(fn.start,fn.end)}).join(';');
  const actualMerge=Function(actualFunctions+';return MTKmergeOutboundTimelineRows')();
  assert.deepEqual(actualMerge(rows,{items:[send('send-two'),send('send-one')],order},item=>item).map(row=>row.key),output.map(row=>row.key),'the actual injected helper preserves request/reply order');
  assert.doesNotThrow(()=>actualMerge([request('request-one')],{items:[send('send-one')],order:sparse},item=>item),'the injected helper tolerates sparse native history');
  assert.deepEqual(actualMerge([{key:'answer',role:'final',MTKsource:{searchItemId:'answer'}},lateRequest],{items:[send('late-send')],order:['answer','late-request','late-send']},item=>item).map(row=>row.key),['answer','late-request','mtk-outgoing-late-send'],'the injected helper keeps a later reply after its request, even after an earlier final answer');

  assert.ok(turn.includes('MTKoutboundTimeline=MTKuseOutboundTimeline('));
  assert.ok(turn.includes('MTKbodyLength=oC.length,oB=MTKmergeOutboundTimelineRows(oC.slice(),MTKoutboundTimeline)'));
  assert.ok(turn.includes('...a,MTKsource:r,node:t'), 'native incoming rows retain transcript identity for ordering');
  // When the conversation folds, the host drops ordinary MCP calls from the
  // item slots. Exercise the actual subscription and host predicate before merging.
  const {readFileSync} = await import('node:fs');
  const {join} = await import('node:path');
  const {parseExpressionAt} = await import('acorn');
  const transcript = readRendererModule({...owners.turn, id:'Udxq'});
  const declarations = parse(transcript,{ecmaVersion:'latest'}).body.flatMap(n=>n.declarations??[]);
  const initializer = name => {
    const node = declarations.find(d=>d.id.name===name).init;
    return transcript.slice(node.start,node.end);
  };
  const tools = Function('r','I','k','v','u','d','l','const eV={},g='+initializer('g')+';return '+initializer('P'))(
    {Q:(_scope,build)=>build}, {}, 'loaded', {k:'tools'}, {G:'codex_app'}, {F:'automation_update'}, ()=>undefined);
  const host = readFileSync(join(process.argv[2],'.vite/build/app-server-host.js'),'utf8');
  const policy = host.match(/case"mcpToolCall":return (t\?\.has\(e\)\|\|K\(e\)\?"keep":"work")}}class Y\{/);
  assert.ok(policy,'native completed-turn MCP retention policy');
  const start = host.indexOf('class Y{',policy.index);
  const end = parseExpressionAt(host,start,{ecmaVersion:'latest'}).end;
  const retain = Function('tools','K',host.slice(start,end)+';const t=new Y(tools);return e=>'+policy[1]);
  for (const loaded of [false,true]) {
    const catalog = tools({derived$:(_initial,get)=>get()},'chat',{get:key=>key==='loaded'?loaded:[{server:'other',tool:'custom'}]});
    const role = retain(catalog,()=>false);
    assert.equal(role({server:'other',tool:'custom'}),loaded?'keep':'work');
    assert.equal(role({...raw,server:'other'}),'work');
    assert.equal(role({...raw,tool:'read_thread'}),'work');
    const slots = ['request',...(role(raw)==='keep'?[raw.id]:[]),'ack'];
    const settled = actualMerge([request('request'),request('ack')],{items:[send(raw.id)],order:slots},item=>item);
    assert.deepEqual(settled.map(row=>row.key),['request','mtk-outgoing-send-one','ack'],
      'the completed transcript keeps the send before its acknowledgment');
  }
  console.log('packaged outgoing timeline ownership probe passed');
}
