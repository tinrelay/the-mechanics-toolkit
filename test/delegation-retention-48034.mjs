import assert from 'node:assert/strict';
import path from 'node:path';
import {readRendererModule} from '../src/renderer-module.mjs';

// Exercise the packaged sender and its real capability/version comparator. No model call.
export function probeDelegationRetention48034(root) {
  const factories = new Map();
  const file = path.join(root, 'webview/assets/async/509236.9d5822ab29.js');
  for (const id of ['Df1Y', 'TLDQ', 'NLzZ', 'l3Vm', 'IMCl']) factories.set(id, readRendererModule({file:id==='Df1Y'?file:id==='NLzZ'?path.join(root,'webview/assets/async/182679.127b0c668f.js'):path.join(root,'webview/assets/446058.9c86ee8e7d.js'), id, parameters:['e','t','n']}));
  const cache = new Map([['yEyV', {iw:'remote'}], ['zi5V', {}]]);
  const load = id => {
    if (cache.has(id)) return cache.get(id);
    assert.ok(factories.has(id), 'known dependency of the packaged sender: '+id);
    const exports = {}; cache.set(id, exports);
    Function('e','t','n', factories.get(id))({exports}, exports, load);
    return exports;
  };
  load.j = '348410';
  load.d = (target, getters, values) => {
    for (const [key,get] of Object.entries(getters)) Object.defineProperty(target,key,{get,enumerable:true});
    Object.assign(target,values);
  };
  const sender = load('Df1Y');
  for (const toolName of ['send_message_to_thread','create_thread']) {
    const request=sender.o({appServerVersion:'0.180.0-alpha.5.1',sourceThreadId:'source',input:'current <task>',toolName});
    assert.deepEqual(request.input,[]);
    assert.equal(request.toolOutput.retain,true);
    assert.equal(request.toolOutput.kind,'delegation');
    const prior=sender.o({appServerVersion:'0.179.0',sourceThreadId:'source',input:'current',toolName});
    assert.equal(prior.toolOutput.retain,true);
    assert.equal(prior.toolOutput.kind,undefined);
    assert.equal(request.toolOutput.name,toolName);
    assert.equal(request.toolOutput.namespace,'codex_app');
    assert.match(request.toolOutput.output,/<source_thread_id>source<\/source_thread_id>/);
    assert.match(request.toolOutput.output,/current &lt;task&gt;/);
  }
  const older=sender.o({appServerVersion:'0.162.0',input:'task',toolName:'send_message_to_thread'});
  assert.equal(older.toolOutput.retain,undefined,'retention is gated by the actual server version');
  console.log('packaged Desktop delegation retention contract passed');
}
