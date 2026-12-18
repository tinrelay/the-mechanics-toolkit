// Current Desktop keeps tool details outside its lightweight turn projection. Read only native
// task-message metadata; the existing per-item reader owns detail hydration and cleanup.
export function MTKisOutboundTaskCall(item) {
  return item?.type === 'dynamic-tool-call' &&
    (item.namespace == null || item.namespace === 'codex_app') &&
    item.tool === 'send_message_to_thread';
}

export function MTKoutboundTranscriptSend(item) {
  if (item == null || item.tool !== 'send_message_to_thread') return null;
  if (item.type === 'mcpToolCall' ? item.server !== 'codex_app' :
      item.type !== 'dynamicToolCall' || item.namespace != null && item.namespace !== 'codex_app') return null;
  return {
    type: 'dynamic-tool-call', callId: item.id, namespace: 'codex_app', tool: item.tool,
    arguments: item.arguments, completed: item.status === 'completed' || item.status === 'failed',
    success: item.type === 'mcpToolCall' ? item.status === 'completed' && item.error == null :
      item.status !== 'failed' && item.success
  };
}

export function MTKuseOutboundTimeline({conversationId, turnId, hostId = 'local', historyEntityKey, items}) {
  const react = MTKOutboundReceiptReact;
  const scope = MTKoutboundTranscriptHooks.g(MTKoutboundTranscriptScope);
  const key = react.useMemo(() => historyEntityKey == null ? null :
    {hostId, threadId: conversationId, entityKey: historyEntityKey},
    [hostId, conversationId, historyEntityKey]);
  const projected = MTKoutboundTranscriptHooks._(MTKoutboundTranscriptSends, key);
  const order = MTKoutboundTranscriptHooks._(MTKoutboundTranscript.h, key);
  const calls = new Map;
  for (const item of [...items ?? [], ...projected ?? []]) {
    if (MTKisOutboundTaskCall(item)) calls.set(item.callId, item);
  }
  const retainedIds = JSON.stringify([...calls.keys()]);
  react.useEffect(() => {
    if (key == null) return;
    const ids = JSON.parse(retainedIds);
    if (ids.length === 0) return;
    return scope.watch(({get}) => {
      for (const itemId of ids) get(MTKoutboundTranscript.Q, {...key, itemId});
    });
  }, [scope, key, retainedIds]);
  const state = MTKoutboundReceiptState(conversationId);
  const [saved, setSaved] = react.useState(() => MTKoutboundReceiptValues(state));
  react.useEffect(() => {
    const update = values => setSaved(values);
    state.listeners.add(update);
    MTKoutboundLoad(conversationId);
    update(MTKoutboundReceiptValues(state));
    return () => state.listeners.delete(update);
  }, [conversationId, state]);
  react.useEffect(() => {
    MTKoutboundCaptureTurn(conversationId, turnId, [...calls.values()]);
  }, [conversationId, turnId, items, projected]);
  const visible = new Map;
  for (const record of saved) if (record.sourceTurnId === turnId) visible.set(record.callId, {
    type: 'dynamic-tool-call', callId: record.callId, namespace: 'codex_app',
    tool: 'send_message_to_thread', arguments: {
      threadId: record.targetThreadId, hostId: record.targetHostId, prompt: record.prompt
    }, completed: true, success: true, recordedAtMs: record.recordedAtMs
  });
  for (const call of calls.values()) if (!visible.has(call.callId) && typeof call.arguments?.threadId === 'string' &&
      call.arguments.threadId.length > 0 && typeof call.arguments?.prompt === 'string') visible.set(call.callId, call);
  return {items: [...visible.values()], order: order ?? (items ?? []).map(MTKoutboundItemId)};
}

export function MTKoutboundItemId(item) {
  return item?.callId ?? item?.searchItemId ?? item?.sourceItemId ?? item?.steeringItemId ?? item?.id;
}

// Preserve native rows. Interleave sends by transcript position, before the next message from
// that transcript. An ID alone never suppresses the card. No timestamp or DOM placement guess.
export function MTKmergeOutboundTimelineRows(rows, timeline, render = item =>
  MTKReceiptJsx.jsx(MTKoutboundReceipt, {item, Actions: MTKReceiptActions})) {
  if (timeline.items.length === 0) return rows;
  const positions = new Map;
  timeline.order.forEach((id, index) => { if (typeof id === 'string') positions.set(id, index); });
  const result = rows.filter(row => !MTKisOutboundTaskCall(row.MTKsource));
  const calls = timeline.items.slice().sort((a, b) =>
    (positions.get(a.callId) ?? Infinity) - (positions.get(b.callId) ?? Infinity));
  for (const item of calls) {
    const position = positions.get(item.callId);
    let before = position == null ? -1 : result.findIndex(row => {
      const sourcePosition = positions.get(MTKoutboundItemId(row.MTKsource));
      return sourcePosition != null && sourcePosition > position;
    });
    if (before < 0) {
      let preceding = -1;
      if (position != null) result.forEach((row, index) => {
        const sourcePosition = positions.get(MTKoutboundItemId(row.MTKsource));
        if (sourcePosition != null && sourcePosition <= position) preceding = index;
      });
      const final = result.findIndex(row => row.kind === 'final' || row.role === 'final');
      before = final > preceding ? final : preceding >= 0 ? preceding + 1 : result.length;
    }
    result.splice(before, 0, {key: 'mtk-outgoing-' + item.callId, kind: 'bubble', role: 'bubble',
      userBubble: false, MTKsource: item, node: render(item),
      canFollow: false, canOwnLatestTurnFollowContent: false, isResponseContent: false});
  }
  return result;
}

export function timelineHelpers() {
  return ';const MTKoutboundTranscript=n("RzUI"),MTKoutboundTranscriptHooks=n("fo2r"),MTKoutboundTranscriptScope=n("OWtl").u;' +
    [MTKisOutboundTaskCall, MTKoutboundTranscriptSend, MTKoutboundItemId,
      MTKuseOutboundTimeline, MTKmergeOutboundTimelineRows].map(fn => fn.toString()).join(';') +
    ';const MTKoutboundTranscriptSends=MTKoutboundTranscript.e(e=>e==="dynamicToolCall"||e==="mcpToolCall",MTKoutboundTranscriptSend);';
}
