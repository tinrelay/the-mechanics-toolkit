#!/usr/bin/env node
import assert from "node:assert/strict";
import fs from "node:fs";
import {mainProcessAsset, mainLoggerOwner, mainMessageAnchor} from "../src/main-process-asset.mjs";
import net from "node:net";
import os from "node:os";
import path from "node:path";

const windows = process.platform === "win32";
import {matchesBuild49173} from "../patches/runtime-json-reload/profiles/build49173.mjs";
import {tinrelayOwners49173} from "../patches/tinrelay-pointer-presentation/profiles/build49173.mjs";
import {readRendererModule} from "../src/renderer-module.mjs";
import {parse} from "acorn";
import {probeClassification49173} from "./tinrelay-classification-49173.mjs";
const root = path.resolve(process.argv[2] ?? "");
if (!process.argv[2]) throw new Error("usage: tinrelay-presentation-outgoing.test.mjs EXTRACTED_ASAR_ROOT");

const assets = path.join(root, "webview/assets");
const current=matchesBuild49173(root), moduleOwners=current?tinrelayOwners49173(root):null;
const renderer = current?moduleOwners.renderer.file:unique(fs.readdirSync(assets).filter(name =>
  /^(?:subagent-activity-chip-group|conversation-blocks|sites-end-resource)-.*\.js$/.test(name)
).map(name => path.join(assets, name)), "conversation renderer");
const activity = current?moduleOwners.classifiers[0].file:unique(fs.readdirSync(assets).filter(name => /^agent-activity-item-(?!row-).*\.js$/.test(name))
  .map(name => path.join(assets, name)), "activity classifier");
const main = mainProcessAsset(root);
const rendererSource = current?readRendererModule(moduleOwners.renderer):fs.readFileSync(renderer, "utf8");
const activitySource = current?readRendererModule(moduleOwners.classifiers[0]):fs.readFileSync(activity, "utf8");
const mainSource = fs.readFileSync(main, "utf8");
const turnCallSources = current?[readRendererModule(moduleOwners.turn)]: fs.readdirSync(assets).filter(name => name.endsWith(".js")).map(name =>
  fs.readFileSync(path.join(assets, name), "utf8")
).filter(value => value.includes("(MTKtinrelayOutgoingTurnPresentations,{conversationId:"));
assert.equal(turnCallSources.length, 1, "one turn renderer owns outgoing TinRelay promotion");
const turnCallSource = turnCallSources[0];
const localShip = "sample-ship";
assert.ok(!rendererSource.includes("MTKtinrelayLocalShip"), "renderer contains no build-time ship identity");

const rendererStart = rendererSource.indexOf("function MTKtinrelayOutgoingAcceptance(");
const outgoingViewStart = rendererSource.indexOf("function MTKtinrelayOutgoingView(", rendererStart);
const rendererEnd = current?parse(rendererSource,{ecmaVersion:"latest",sourceType:"module"}).body.find(x=>x.type==="FunctionDeclaration"&&x.id.name==="MTKtinrelayOutgoingView").end:rendererSource.indexOf("function ", outgoingViewStart + "function ".length);
assert.ok(rendererStart >= 0 && rendererEnd > rendererStart, "outgoing renderer helpers are localized");
const helper = rendererSource.slice(rendererStart, rendererEnd);
const jsxName = uniqueMatch(helper, /\(0,(?<jsx>[$A-Z_a-z][$\w]*)\.jsx\)\("div",\{"data-mtk-tinrelay-outgoing-turn":!0/g,
  "outgoing renderer JSX runtime").groups.jsx;
const busName = unique([...new Set([...helper.matchAll(
  /(?<bus>[$A-Z_a-z][$\w]*)\.subscribe\("mtk-tinrelay-outgoing-result"/g
)].map(match => match.groups.bus))], "outgoing renderer host bus");
const jsx = {
  jsx(type, props) { return {type, props}; },
  jsxs(type, props) { return {type, props}; }
};
const hookSlots = new Map();
let activeSlots = null;
let hookIndex = 0;
const subscriptions = new Map();
const dispatches = [];
const scrollToken = {follow: true};
const scrollSnapshots = [];
const scheduledScrolls = [];
const react = {
  useState(initial) {
    const index = hookIndex++;
    if (!(index in activeSlots)) activeSlots[index] = typeof initial === "function" ? initial() : initial;
    return [activeSlots[index], value => {
      activeSlots[index] = typeof value === "function" ? value(activeSlots[index]) : value;
    }];
  },
  useEffect(effect) { effect(); },
  useRef(value) {
    const index = hookIndex++;
    if (!(index in activeSlots)) activeSlots[index] = {current: value};
    return activeSlots[index];
  },
  useSyncExternalStore(_subscribe, getSnapshot) {
    hookIndex++;
    return getSnapshot();
  }
};
function StockMessageBubble() {}
const bus = {
  subscribe(type, callback) {
    let listeners = subscriptions.get(type);
    if (listeners == null) subscriptions.set(type, listeners = new Set());
    listeners.add(callback);
    return () => listeners.delete(callback);
  },
  dispatchMessage(type, value) { dispatches.push({type, value}); }
};
const rendererApiFactory = () => Function(
    jsxName, "MTKtinrelayReact", "MTKtinrelayAddress",
    "MTKtinrelayScrollSnapshot", "MTKtinrelayScheduleScroll", "MTKtinrelayMessageView", busName,
    `${helper};return {acceptance:MTKtinrelayOutgoingAcceptance,matches:MTKtinrelayOutgoingMatches,exec:MTKtinrelayOutgoingExec,turn:MTKtinrelayOutgoingTurnPresentations,view:MTKtinrelayOutgoingView}`
  )(
    jsx,
    react,
    (label, ship) => `${label || ""}@${ship}`,
    () => { scrollSnapshots.push(scrollToken); return scrollToken; },
    value => scheduledScrolls.push(value),
    StockMessageBubble,
    bus
  );
const rendererApi = rendererApiFactory();

const liveAnchorListeners = [...(subscriptions.get("mtk-tinrelay-outgoing-result") ?? [])];
assert.equal(liveAnchorListeners.length, 1,
  "a module-lived listener reconciles durable anchors after their source exec unmounts");
const detachedTransmissionId = "10101010-1010-4010-8010-101010101010";
const detachedEvent = {
  contract: "tinrelay-outgoing-observer-v1",
  kind: "transmission",
  transmission_id: detachedTransmissionId,
  sender_ship: localShip,
  recipient_ship: "friendly-ship",
  attention_label: "aster",
  author_label: "mechanic",
  body: "The source command has already left the activity tree."
};
const detachedRecordedAtMs = Date.now();
liveAnchorListeners[0]({
  type: "mtk-tinrelay-outgoing-result",
  requestId: "detached-source-exec",
  ok: true,
  event: detachedEvent,
  anchor: {
    contract: "tinrelay-outgoing-anchor-v1",
    sourceThreadId: "detached-source-task",
    sourceTurnId: "detached-source-turn",
    transmissionId: detachedTransmissionId,
    recordedAtMs: detachedRecordedAtMs,
    event: detachedEvent
  }
});
const detachedTurn = renderWithHooks("detached-turn", rendererApi.turn,
  {conversationId: "detached-source-task", turnId: "detached-source-turn", turnFinished: true});
assert.equal(detachedTurn.props.children[0].props.event, detachedEvent,
  "the turn receives a persisted outgoing card even when its request-scoped listener is gone");
assert.equal(detachedTurn.props.children[0].props.sentAtMs,
  detachedRecordedAtMs,
  "the detached presentation retains its stable recorded time");
dispatches.length = 0;

const transmissionId = "11111111-1111-4111-8111-111111111111";
const acceptance = {
  recipient_ship: "friendly-ship",
  sender_ship: localShip,
  state: "accepted",
  transmission_id: transmissionId
};
const event = {
  contract: "tinrelay-outgoing-observer-v1",
  kind: "transmission",
  transmission_id: transmissionId,
  sender_ship: localShip,
  recipient_ship: "friendly-ship",
  attention_label: "aster",
  author_label: "mechanic",
  body: "Hello from below deck.\n<em>This stays text.</em>"
};
const unlabeledEvent = {
  contract: "tinrelay-outgoing-observer-v1",
  kind: "transmission",
  transmission_id: "66666666-6666-4666-8666-666666666666",
  sender_ship: localShip,
  recipient_ship: "friendly-ship",
  attention_label: "aster",
  body: "Observer events may omit their optional author label.\r\n"
};
const normalizedUnlabeledEvent = {...unlabeledEvent, author_label: null};
const item = execItem(acceptance);
assert.deepEqual(rendererApi.acceptance(item), acceptance);
assert.equal(rendererApi.matches(event, acceptance), true);
if (current) {
  const coldAcceptance = {...acceptance,transmission_id:"90909090-9090-4090-8090-909090909090"};
  const coldEvent = {...event,transmission_id:coldAcceptance.transmission_id};
  const coldProps = {conversationId:"cold-source",turnId:"cold-turn",turnFinished:true,
    items:[execItem(coldAcceptance),execItem(acceptance,{exitCode:1}),
      {type:"exec",output:null},{...execItem(acceptance),type:"dynamic-tool-call"}]};
  dispatches.length = 0;
  renderWithHooks("cold-collapsed-turn",rendererApi.turn,coldProps);
  const lookup = dispatches.find(e => e.type === "mtk-tinrelay-outgoing-lookup");
  assert.ok(lookup,"cold collapsed history resolves a TinRelay send without mounting its command row");
  assert.equal(lookup.value.sourceThreadId,"cold-source");
  assert.equal(lookup.value.sourceTurnId,"cold-turn");
  assert.equal(lookup.value.transmissionId,coldAcceptance.transmission_id);
  liveAnchorListeners[0]({type:"mtk-tinrelay-outgoing-result",requestId:lookup.value.requestId,ok:true,
    event:coldEvent,anchor:{contract:"tinrelay-outgoing-anchor-v1",sourceThreadId:"cold-source",
      sourceTurnId:"cold-turn",transmissionId:coldAcceptance.transmission_id,recordedAtMs:Date.now(),event:coldEvent}});
  const saved = renderWithHooks("cold-collapsed-turn",rendererApi.turn,coldProps);
  assert.equal(saved.props.children[0].props.event,coldEvent);
  assert.equal(renderWithHooks("cold-collapsed-turn",rendererApi.turn,
    {...coldProps,turnId:"another-turn",items:[]}),null,"recycled turn has no prior card, even before effects run");
  assert.equal(dispatches.filter(e => e.type === "mtk-tinrelay-outgoing-lookup").length,1,
    "rerendering the same source turn does not repeat observer lookups");
  dispatches.length = 0;
}

function Stock() {}
const componentProps = {Component: Stock, item, hostId: "local", isTurnInProgress: false,
  sourceThreadId: "source-task", sourceTurnId: "source-turn"};
const pending = renderWithHooks("exec", rendererApi.exec, componentProps);
assert.equal(pending.type, Stock, "ordinary command rendering remains until matching observer evidence arrives");
assert.deepEqual(scrollSnapshots, [scrollToken], "outgoing lookup snapshots the pre-hoist scroll position");
assert.equal(dispatches.length, 1);
assert.equal(dispatches[0].type, "mtk-tinrelay-outgoing-lookup");
assert.deepEqual({...dispatches[0].value, requestId: "ignored"}, {
  requestId: "ignored",
  transmissionId,
  senderShip: localShip,
  recipientShip: "friendly-ship",
  sourceThreadId: "source-task",
  sourceTurnId: "source-turn"
});
const rendererAnchor = {
  contract: "tinrelay-outgoing-anchor-v1",
  sourceThreadId: "source-task",
  sourceTurnId: "source-turn",
  transmissionId,
  recordedAtMs: Date.now(),
  event
};
for (const callback of subscriptions.get("mtk-tinrelay-outgoing-result") ?? []) callback({
  type: "mtk-tinrelay-outgoing-result",
  requestId: dispatches[0].value.requestId,
  ok: true,
  event,
  anchor: rendererAnchor
});
assert.deepEqual(scheduledScrolls, [scrollToken], "a matching outgoing transmission schedules settled scrolling");
assert.equal(dispatches.filter(entry => entry.type === "mtk-tinrelay-outgoing-anchor-remember").length, 0,
  "the successful lookup returns the main-process anchor instead of relying on a second silent IPC write");
const observed = renderWithHooks("exec", rendererApi.exec, componentProps);
assert.equal(observed?.type.name, "MTKtinrelayOutgoingView",
  "the accepted radio card remains visible in reasoning until its turn-owned presentation can be promoted");
assert.equal(observed.props.event, event,
  "the active reasoning slot renders the accepted outgoing transmission");
assert.equal(observed.props.sentAtMs, rendererAnchor.recordedAtMs,
  "the active radio card uses the main-process anchor time");
assert.equal(renderWithHooks("active-turn", rendererApi.turn, {
  conversationId: "source-task", turnId: "source-turn", turnFinished: false
}), null, "an anchored outgoing transmission does not hoist above its source turn while that turn is active");
const turn = renderWithHooks("turn", rendererApi.turn, {
  conversationId: "source-task", turnId: "source-turn", turnFinished: true
});
assert.equal(turn.props["data-mtk-tinrelay-outgoing-turn"], true);
assert.equal(renderWithHooks("exec", rendererApi.exec, componentProps), null,
  "the source exec disappears after the completed turn promotes its durable presentation");
const anchored = turn.props.children[0];
assert.equal(anchored.type.name, "MTKtinrelayOutgoingView");
assert.equal(anchored.props.sentAtMs, rendererAnchor.recordedAtMs,
  "the promoted radio card keeps the same stable time");
const rendered = anchored.type(anchored.props);
const restartedRenderer = rendererApiFactory();
assert.equal(renderWithHooks("restarted-turn", restartedRenderer.turn,
  {conversationId: "source-task", turnId: "source-turn", turnFinished: true}), null,
"a fresh renderer waits for its private source-task anchor bucket");
const anchorRequest = dispatches.findLast(entry => entry.type === "mtk-tinrelay-outgoing-anchors-list");
assert.ok(anchorRequest, "fresh renderer requests source-task anchors");
for (const callback of subscriptions.get("mtk-tinrelay-outgoing-anchors-result") ?? []) callback({
  type: "mtk-tinrelay-outgoing-anchors-result",
  requestId: anchorRequest.value.requestId,
  ok: true,
  records: [{
    contract: "tinrelay-outgoing-anchor-v1",
    sourceThreadId: "source-task",
    sourceTurnId: "source-turn",
    transmissionId,
    recordedAtMs: rendererAnchor.recordedAtMs,
    event
  }]
});
const reconstructed = renderWithHooks("restarted-turn", restartedRenderer.turn,
  {conversationId: "source-task", turnId: "source-turn", turnFinished: true});
assert.equal(reconstructed.props.children[0].props.event, event,
  "a fresh renderer rebuilds the card without the original command activity");
assert.equal(reconstructed.props.children[0].props.sentAtMs, rendererAnchor.recordedAtMs,
  "a fresh renderer reconstructs the persisted event time");
assert.match(turnCallSource, /(?:MTKuseTinrelayPresentations\(|MTKtinrelayOutgoingTurnPresentations,)\{conversationId:[$A-Z_a-z][$\w]*,turnId:[$A-Z_a-z][$\w]*,turnFinished:/,
  "the turn renderer passes an explicit source-turn completion decision to outgoing hoisting");
assert.ok(turnCallSource.includes("?.completed===!0") && (turnCallSource.includes("?.phase===`final_answer`")||current&&turnCallSource.includes('?.phase==="final_answer"')) &&
  (turnCallSource.includes(".status===`cancelled`")||current&&turnCallSource.includes('.status==="cancelled"')),
"the source-turn completion decision waits for a completed final answer or terminal cancellation");
assert.equal(rendered.props.className, "flex w-full flex-col items-start justify-start gap-1",
  "outgoing card mirrors the incoming card across the conversation");
assert.ok(rendererSource.includes("circle at 7% 72%"),
  "outgoing emission rings expose their source along the left edge");
assert.ok(rendererSource.includes("background:#303438!important"),
  "outgoing surface uses a slightly darker inverted palette");
assert.ok(rendererSource.includes("mtk-tinrelay-signal [data-user-message-bubble] *{color:#F1F3F5!important}"),
  "outgoing Markdown descendants remain white in dark mode");
assert.ok(rendererSource.includes("html.electron-light [data-mtk-tinrelay-pointer][data-mtk-tinrelay-outgoing].mtk-tinrelay-signal [data-user-message-bubble]{background:#E3E7EB!important;box-shadow:inset 0 0 0 1px #B5BEC7;color:#171B1F!important}"),
  "outgoing light-mode transmissions have their own mist-gray palette");
assert.ok(rendererSource.includes("html.electron-light [data-mtk-tinrelay-pointer].mtk-tinrelay-signal [data-user-message-bubble] *{color:inherit!important}"),
  "outgoing light-mode Markdown inherits the card's dark foreground");
assert.ok(rendererSource.includes("transparent 0 35px,rgba(11,12,14,.52) 35px 37px,transparent 37px 78px"),
  "outgoing wake implies its left-edge source with sparse crisp rings rather than a solid core");
const [route, card] = rendered.props.children;
assert.deepEqual(route.props.children, ["📡 ", `mechanic@${localShip} → aster@friendly-ship`]);
assert.equal(card.type, StockMessageBubble, "outgoing cards use the shared Tinrelay stock-bubble presentation");
assert.deepEqual(card.props, {
  body: event.body,
  outgoing: true,
  screenReaderStatus: "Accepted by Tinrelay",
  sentAtMs: rendererAnchor.recordedAtMs
}, "outgoing direction changes only presentation metadata around the shared bubble");

const unlabeled = {...event, author_label: null, attention_label: ""};
const unlabeledRoute = rendererApi.view({event: unlabeled}).props.children[0].props.children[1];
assert.equal(unlabeledRoute, `@${localShip} → @friendly-ship`, "ship-wide endpoints retain canonical @ship addresses");

for (const [label, extended] of [
  ["local identity", {...acceptance, local_id: "tr_0123456789abcdef0123456789abcdef"}],
  ["unrelated additive metadata", {...acceptance, future_metadata: {version: 2}}]
]) assert.deepEqual(rendererApi.acceptance(execItem(extended)), acceptance,
  `${label} is ignored after the required acceptance fields are validated`);

for (const [label, candidate] of [
  ["nonzero exit", execItem(acceptance, {exitCode: 2})],
  ["invalid sender", execItem({...acceptance, sender_ship: "Bad Ship"})],
  ["wrong state", execItem({...acceptance, state: "delivered"})],
  ["empty id", execItem({...acceptance, transmission_id: ""})],
  ["non-UUID id", execItem({...acceptance, transmission_id: "tr-outgoing-test-1"})],
  ["extra output", execItem(acceptance, {suffix: "noise\n"})],
  ["carriage return", execItem(acceptance, {prefix: "\r"})]
]) assert.equal(rendererApi.acceptance(candidate), null, label);
assert.deepEqual(rendererApi.acceptance(execItem({...acceptance, sender_ship: "other-ship"})),
  {...acceptance, sender_ship: "other-ship"}, "accepted-send identity comes from Tinrelay stdout");

const activityStart = activitySource.indexOf("function MTKtinrelayOutgoingAcceptance(");
const activityEnd = current?activitySource.length:Math.min(...["function dr(", "function an(", "function ln("]
  .map(marker => activitySource.indexOf(marker, activityStart))
  .filter(index => index >= 0));
assert.ok(activityStart >= 0 && activityEnd > activityStart, "outgoing activity parser is localized");
const activityApi = Function(`${activitySource.slice(activityStart, activityEnd)};return MTKtinrelayOutgoingAcceptance`)();
assert.deepEqual(activityApi(item), acceptance, "activity classifier recognizes ordinary Tinrelay acceptance");
assert.equal((activitySource.match(/MTKtinrelayOutgoingAcceptance\(e\)!=null\?[`"]standalone[`"]/g) ?? []).length, 1,
  "recognized sends are first-class standalone conversation items");
if(!current)assert.equal((rendererSource.match(/\(MTKtinrelayOutgoingExec,\{Component:/g) ?? []).length, 1,
  "one exec renderer owns the outgoing card");

if(current){probeClassification49173(root,item,activityApi);}else{
const collapseMarker = rendererSource.search(/([ia])\.type===`exec`&&MTKtinrelayOutgoingAcceptance\(\1\)!=null\|\|/);
const collapseStart = rendererSource.lastIndexOf("function ", collapseMarker);
const collapseEndMarker = rendererSource.indexOf("}function ", collapseMarker);
const collapseEnd = collapseEndMarker < 0 ? -1 : collapseEndMarker + 1;
assert.ok(collapseStart >= 0 && collapseEnd > collapseStart, "collapsed activity classifier is localized");
const collapseSource = rendererSource.slice(collapseStart, collapseEnd);
const collapseFunction = collapseSource.match(/^function (?<name>[$A-Z_a-z][$\w]*)\(/)?.groups.name;
const collapseAggregateStart = rendererSource.lastIndexOf("function ", collapseStart - 1);
const collapseAggregateSource = rendererSource.slice(collapseAggregateStart, collapseEnd);
const collapseAggregate = collapseAggregateSource.match(/^function (?<name>[$A-Z_a-z][$\w]*)\(/)?.groups.name;
const dynamicPredicate = collapseSource.match(/([ia])\.type===`dynamic-tool-call`&&(?<name>[$A-Z_a-z][$\w]*)\(\1\)/)?.groups.name;
const mcpPredicate = collapseSource.match(/([ia])\.type===`mcp-tool-call`&&(?<name>[$A-Z_a-z][$\w]*)\(\{item:\1,mcpServerStatuses:[nr]\}\)/)?.groups.name;
assert.ok(collapseFunction && collapseAggregate && dynamicPredicate && mcpPredicate, "collapsed activity classifier dependencies");
const collapseApi = Function(
  dynamicPredicate, mcpPredicate, "MTKtinrelayOutgoingAcceptance",
  `${collapseAggregateSource};return ${collapseAggregate}`
)(
  () => false,
  () => null,
  activityApi
);
const unit = {kind: "standalone", item: {item}};
const collapsed = collapseApi([unit]);
assert.deepEqual(collapsed.persistentUnits, [unit],
  "an accepted outgoing transmission remains hoisted when its activity turn is collapsed");
assert.deepEqual(collapsed.collapsibleUnits, [],
  "the hoisted transmission is not duplicated inside the collapsed activity body");

for (const forbidden of ["dangerouslySetInnerHTML", "innerHTML", "markdown", "eval(", "window.open", "TINRELAY OUTGOING RECEIPT"])
  assert.ok(!helper.includes(forbidden), `renderer omits ${forbidden}`);

}
const mainStart = mainSource.indexOf("const MTKtinrelayOutgoingContract=");
const mainOwner = mainLoggerOwner(mainSource);
const mainEnd = mainOwner == null ? -1 : mainOwner.index;
assert.ok(mainStart >= 0 && mainEnd > mainStart, "outgoing main helpers are localized");
assert.ok(mainSource.slice(mainStart, mainEnd).includes('process.platform==="win32"'),
  "the outgoing observer carries its explicit Windows transport and ACL boundary");
const localRequire = await import("node:module").then(({createRequire}) => createRequire(import.meta.url));
const mainApiFactory = () => Function("require", `${mainSource.slice(mainStart, mainEnd)};return {event:MTKtinrelayOutgoingEvent,remember:MTKtinrelayRememberOutgoing,read:MTKtinrelayReadOutgoing,lookup:MTKtinrelayOutgoingLookup,anchorRemember:MTKtinrelayOutgoingAnchorRemember,anchorsList:MTKtinrelayOutgoingAnchorsList,start:MTKtinrelayStartOutgoingObserver}`)(localRequire);
const mainApi = mainApiFactory();
const mainHandlerStart = mainSource.indexOf("case`mtk-tinrelay-outgoing-lookup`:");
const mainHandlerEnd = mainSource.indexOf(mainMessageAnchor(mainSource), mainHandlerStart);
assert.ok(mainHandlerStart >= 0 && mainHandlerEnd > mainHandlerStart,
  "outgoing main request handlers are localized");
// Simulate opening the source chat several minutes after the observer saw the send.
const mainHandlerFactory = api => Function(
  "Date",
  "MTKtinrelayOutgoingLookup", "MTKtinrelayOutgoingAnchorRemember", "MTKtinrelayOutgoingAnchorsList",
  "MTKtinrelayOutgoingAnchorContract",
  `return async function(type,request,target){return (async function(${mainHandlerBindings()}){switch(${mainHandlerBindings().split(",")[1]}.type){${mainSource.slice(mainHandlerStart, mainHandlerEnd)}default:break}}).call(this,target,{...request,type})}`
)({now: () => Date.now() + 240_000}, api.lookup, api.anchorRemember, api.anchorsList, "tinrelay-outgoing-anchor-v1");

function mainHandlerBindings() {
  const owners = [...mainSource.slice(0, mainHandlerStart).matchAll(
    /async (?:handleMessage|function handler)\(([$\w]+),([$\w]+)\)\{/g
  )];
  assert.ok(owners.length > 0, "probe uses the actual enclosing main handler arguments");
  return `${owners.at(-1)[1]},${owners.at(-1)[2]}`;
}

assert.equal(mainApi.event(event), null, "observer accepts no ship before runtime configuration");

const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "mechanics-toolkit-outgoing-observer-test-"));
const socketDir = fs.mkdtempSync(path.join(os.tmpdir(), "mtko-"));
const originalHome = process.env.HOME;
const originalUserProfile = process.env.USERPROFILE;
try {
  process.env.HOME = scratch;
  if (windows) process.env.USERPROFILE = scratch;
  const appUserData = path.join(scratch, "app-user-data");
  const cacheDirectory = path.join(appUserData, "mechanics-toolkit", "tinrelay", localShip,
    "outgoing-presentations");
  const configDir = path.join(scratch, ".config", "tinrelay", localShip);
  fs.mkdirSync(configDir, {recursive: true, mode: 0o700});
  fs.chmodSync(configDir, 0o700);
  const publicSocketDir = path.join(scratch, "public-socket");
  fs.mkdirSync(publicSocketDir, {mode: 0o755});
  fs.chmodSync(publicSocketDir, 0o755);
  const publicSocketPath = path.join(publicSocketDir, "observer.sock");
  const configPath = path.join(configDir, "outgoing-observer.json");
  fs.writeFileSync(configPath, JSON.stringify({socket_path: publicSocketPath}), {mode: 0o600});
  if (!windows) fs.chmodSync(configPath, 0o600);
  const disposeDisabled = await mainApi.start(appUserData);
  assert.equal(fs.existsSync(publicSocketPath), false, "observer rejects a group/world-accessible parent");
  assert.equal(fs.existsSync(cacheDirectory), false,
    "an invalid observer config creates no runtime-ship cache");
  disposeDisabled();

  if (!windows) fs.chmodSync(socketDir, 0o700);
  const socketPath = windows
    ? `\\\\.\\pipe\\mtk-outgoing-${process.pid}-${Date.now()}`
    : path.join(socketDir, "observer.sock");
  fs.writeFileSync(configPath, JSON.stringify({socket_path: socketPath, future_metadata: {version: 2}}));
  if (!windows) fs.chmodSync(configPath, 0o600);
  const dispose = await mainApi.start(appUserData);
  if (windows) {
    assert.equal(await canConnect(socketPath), true, "observer binds the configured Windows named pipe");
  } else {
    assert.equal(fs.lstatSync(socketPath).isSocket(), true, "observer binds the configured Unix socket");
    assert.equal(fs.lstatSync(socketPath).mode & 0o777, 0o600,
      "observer socket is accessible only to its owning user");
  }

  assert.deepEqual(mainApi.event({...event, extra: true}), event,
    "additive observer fields are ignored after required fields are validated");
  assert.equal(mainApi.event({...event, sender_ship: "other-ship"}), null, "observer is runtime-ship scoped");
  assert.equal(mainApi.event({...event, transmission_id: "not-a-uuid"}), null,
    "observer transmission IDs use Tinrelay's exact UUID grammar");
  assert.equal(mainApi.event(event)?.body, event.body);
  assert.deepEqual(mainApi.event(unlabeledEvent), normalizedUnlabeledEvent,
    "an omitted optional author label is normalized to null");
  for (const candidate of [
    {...unlabeledEvent, author_label: ""},
    {...unlabeledEvent, author_label: 42},
    {...unlabeledEvent, author_label: undefined},
    {...unlabeledEvent, attention_label: null}
  ]) assert.equal(mainApi.event(candidate), null,
    "optional-author normalization preserves strict event validation");

  await send(socketPath, `${JSON.stringify(unlabeledEvent)}\n`);
  const unlabeledCache = path.join(cacheDirectory, `${unlabeledEvent.transmission_id}.json`);
  await eventually(() => fs.existsSync(unlabeledCache),
    "the unlabeled event is persisted by the outgoing listener");
  assert.deepEqual(JSON.parse(fs.readFileSync(unlabeledCache, "utf8")),
    normalizedUnlabeledEvent,
    "the unlabeled event is normalized before persistence");

  const delayedId = "22222222-2222-4222-8222-222222222222";
  const delayed = mainApi.lookup({requestId: "request-1", transmissionId: delayedId,
    senderShip: localShip, recipientShip: "friendly-ship"});
  const delayedEvent = {...event, transmission_id: delayedId};
  await send(socketPath, `${JSON.stringify(delayedEvent)}\n`, 2);
  assert.deepEqual(await delayed, delayedEvent, "lookup bridges the socket/stdout event-order race");
  const delayedCache = path.join(cacheDirectory, `${delayedId}.json`);
  if (!windows) {
    assert.equal(fs.statSync(delayedCache).mode & 0o777, 0o600, "accepted event cache file is private");
  }
  assert.deepEqual(JSON.parse(fs.readFileSync(delayedCache, "utf8")), delayedEvent,
    "accepted event is durably cached without changing Tinrelay output");
  const responses = [];
  const mainHandler = mainHandlerFactory(mainApi);
  await mainHandler.call({windowManager: {sendMessageToWebContents(_webContents, response) {
    responses.push(response);
  }}}, "mtk-tinrelay-outgoing-lookup", {
    requestId: "request-with-anchor",
    transmissionId: delayedId,
    senderShip: localShip,
    recipientShip: "friendly-ship",
    sourceThreadId: "source-task",
    sourceTurnId: "source-turn"
  }, {});
  const anchor = responses[0].anchor;
  assert.equal(anchor.recordedAtMs, Math.trunc(fs.statSync(delayedCache).mtimeMs),
    "a late first render uses the original observation time, even on a memory hit");
  assert.deepEqual(responses[0], {
    type: "mtk-tinrelay-outgoing-result",
    requestId: "request-with-anchor",
    ok: true,
    event: delayedEvent,
    anchor
  });
  assert.deepEqual(anchor, {
    contract: "tinrelay-outgoing-anchor-v1",
    sourceThreadId: "source-task",
    sourceTurnId: "source-turn",
    transmissionId: delayedId,
    recordedAtMs: anchor.recordedAtMs,
    event: delayedEvent
  }, "the successful lookup durably anchors the observed event before acknowledging the renderer");
  const failedAnchorResponses = [];
  const failedAnchorHandler = mainHandlerFactory({...mainApi, anchorRemember() { return null; }});
  await failedAnchorHandler.call({windowManager: {sendMessageToWebContents(_webContents, response) {
    failedAnchorResponses.push(response);
  }}}, "mtk-tinrelay-outgoing-lookup", {
    requestId: "request-with-failed-anchor",
    transmissionId: delayedId,
    senderShip: localShip,
    recipientShip: "friendly-ship",
    sourceThreadId: "source-task",
    sourceTurnId: "source-turn"
  }, {});
  assert.equal(failedAnchorResponses[0].ok, false,
    "the main process does not acknowledge a turn-owned presentation whose durable anchor failed");
  assert.deepEqual(mainApi.anchorsList("source-task"), [anchor]);
  await mainHandler.call({windowManager: {sendMessageToWebContents(_webContents, response) {
    responses.push(response);
  }}}, "mtk-tinrelay-outgoing-anchors-list", {
    requestId: "restore-anchors", sourceThreadId: "source-task"
  }, {});
  assert.deepEqual(responses.at(-1), {
    type: "mtk-tinrelay-outgoing-anchors-result", requestId: "restore-anchors",
    ok: true, records: [anchor]
  }, "turn reconstruction uses the actual main request argument too");
  const anchorInput = {
    contract: anchor.contract,
    sourceThreadId: anchor.sourceThreadId,
    sourceTurnId: anchor.sourceTurnId,
    transmissionId: anchor.transmissionId,
    recordedAtMs: anchor.recordedAtMs
  };
  const anchorDirectory = path.join(appUserData, "mechanics-toolkit", "tinrelay", localShip,
    "outgoing-anchors");
  if (!windows) {
    assert.equal(fs.statSync(anchorDirectory).mode & 0o777, 0o700, "turn-anchor directory is private");
    assert.equal(fs.statSync(path.join(anchorDirectory, fs.readdirSync(anchorDirectory)[0])).mode & 0o777, 0o600,
      "turn-anchor bucket is private");
  }

  // A failed best-effort cache write still leaves a timed observation in memory.
  const memoryId = "88888888-8888-4888-8888-888888888889";
  const beforeReceipt = Date.now();
  fs.renameSync(cacheDirectory, cacheDirectory + ".offline");
  try {
    mainApi.remember({...event, transmission_id: memoryId});
  } finally {
    fs.renameSync(cacheDirectory + ".offline", cacheDirectory);
  }
  const afterReceipt = Date.now();
  const memoryAnchor = mainApi.anchorRemember({...anchorInput, transmissionId: memoryId,
    sourceThreadId: "memory-task", recordedAtMs: afterReceipt + 240_000});
  assert.ok(memoryAnchor.recordedAtMs >= beforeReceipt && memoryAnchor.recordedAtMs <= afterReceipt,
    "a memory-only send keeps its observation time, independent of the caller's clock");

  const duplicate = {...delayedEvent, body: "conflicting duplicate"};
  await send(socketPath, `${JSON.stringify(duplicate)}\n`);
  assert.deepEqual(await mainApi.lookup({requestId: "request-2", transmissionId: delayedId,
    senderShip: localShip, recipientShip: "friendly-ship"}), delayedEvent, "first valid event wins by transmission ID");

  const extendedId = "33333333-3333-4333-8333-333333333333";
  const extendedEvent = {...event, transmission_id: extendedId, extra: true};
  await send(socketPath, `${JSON.stringify(extendedEvent)}\n`);
  assert.deepEqual(await mainApi.lookup({requestId: "request-3", transmissionId: extendedId,
    senderShip: localShip, recipientShip: "friendly-ship"}),
  {...event, transmission_id: extendedId}, "additive socket-event fields are ignored");

  const oversizedId = "44444444-4444-4444-8444-444444444444";
  const oversized = {...event, transmission_id: oversizedId, body: "x".repeat(21 * 1024)};
  await send(socketPath, `${JSON.stringify(oversized)}\n`);
  assert.equal(await mainApi.lookup({requestId: "request-4", transmissionId: oversizedId,
    senderShip: localShip, recipientShip: "friendly-ship"}), null, "events larger than 20 KiB are ignored");

  const hotSocketPath = windows
    ? `\\\\.\\pipe\\mtk-outgoing-hot-${process.pid}-${Date.now()}`
    : path.join(socketDir, "hot-observer.sock");
  fs.writeFileSync(configPath, JSON.stringify({socket_path: hotSocketPath}));
  if (!windows) fs.chmodSync(configPath, 0o600);
  await eventually(async () => !await canConnect(socketPath) && await canConnect(hotSocketPath),
    "changing outgoing-observer.json rebinds without restarting Codex");

  const hotId = "88888888-8888-4888-8888-888888888888";
  const hotEvent = {...event, transmission_id: hotId};
  await send(hotSocketPath, `${JSON.stringify(hotEvent)}\n`);
  assert.deepEqual(await mainApi.lookup({requestId: "request-after-hot-rebind", transmissionId: hotId,
    senderShip: localShip, recipientShip: "friendly-ship"}), hotEvent,
  "the hot-rebound observer accepts the selected ship's next event");

  const secondShipDir = path.join(scratch, ".config", "tinrelay", "second-ship");
  fs.mkdirSync(secondShipDir, {recursive: true, mode: 0o700});
  if (!windows) fs.chmodSync(secondShipDir, 0o700);
  const secondSocketPath = windows
    ? `\\\\.\\pipe\\mtk-outgoing-second-${process.pid}-${Date.now()}`
    : path.join(socketDir, "second-observer.sock");
  const secondConfigPath = path.join(secondShipDir, "outgoing-observer.json");
  fs.writeFileSync(secondConfigPath, JSON.stringify({socket_path: secondSocketPath}), {mode: 0o600});
  if (!windows) fs.chmodSync(secondConfigPath, 0o600);
  await eventually(async () => !await canConnect(hotSocketPath) && !await canConnect(secondSocketPath),
    "a second observer config hot-unbinds the ambiguous selection");
  fs.rmSync(secondShipDir, {recursive: true, force: true});
  await eventually(() => canConnect(hotSocketPath),
    "removing the ambiguity hot-rebinds the sole valid observer config");

  dispose();
  await tick();
  if (windows) {
    assert.equal(await canConnect(hotSocketPath), false, "observer closes only its named pipe on disposal");
  } else {
    assert.equal(fs.existsSync(hotSocketPath), false, "observer removes only its socket on disposal");
  }

  // Another send was observed before shutdown but its source chat never mounted.
  const originalTime = new Date("2026-05-01T10:11:12Z");
  fs.utimesSync(unlabeledCache, originalTime, originalTime);
  const restarted = mainApiFactory();
  const disposeRestarted = await restarted.start(appUserData);
  const coldResponses = [];
  await mainHandlerFactory(restarted).call({windowManager: {sendMessageToWebContents(_target, response) {
    coldResponses.push(response);
  }}}, "mtk-tinrelay-outgoing-lookup", {
    requestId: "first-open-after-restart", transmissionId: unlabeledEvent.transmission_id,
    senderShip: localShip, recipientShip: unlabeledEvent.recipient_ship,
    sourceThreadId: "cold-task", sourceTurnId: "cold-turn"
  }, {});
  assert.equal(coldResponses[0].anchor.recordedAtMs, originalTime.getTime(),
    "first open after restart recovers the observer cache time");
  assert.deepEqual(restarted.anchorsList("cold-task"), [coldResponses[0].anchor]);
  assert.deepEqual(await restarted.lookup({requestId: "request-after-restart", transmissionId: delayedId,
    senderShip: localShip, recipientShip: "friendly-ship"}), delayedEvent,
  "a historical task reconstructs its outgoing presentation after app restart");
  assert.deepEqual(restarted.anchorsList("source-task"), [anchor],
    "turn ownership reconstructs independently of the original exec activity after restart");
  assert.equal(restarted.anchorRemember({...anchorInput, transmissionId: "77777777-7777-4777-8777-777777777777"}), null,
    "renderer claims cannot attach an event that the observer never accepted");

  for (let index = 0; index < 257; index += 1) {
    const id = `70000000-0000-4000-8000-${String(index).padStart(12, "0")}`;
    const busyEvent = {...event, transmission_id: id};
    restarted.remember(busyEvent);
    restarted.anchorRemember({...anchorInput, sourceThreadId: "busy-task", sourceTurnId: `turn-${index}`,
      transmissionId: id, recordedAtMs: anchor.recordedAtMs + index + 1});
  }
  assert.equal(restarted.anchorsList("busy-task").length, 256,
    "one busy task retains at most 256 outgoing transmission anchors");
  assert.equal(restarted.anchorsList("source-task").length, 1,
    "a busy task does not consume another task's turn-anchor allowance");
  for (let index = 0; index < 65; index += 1) {
    const id = `71000000-0000-4000-8000-${String(index).padStart(12, "0")}`;
    restarted.remember({...event, transmission_id: id});
    restarted.anchorRemember({...anchorInput, sourceThreadId: `bucket-task-${index}`, sourceTurnId: "turn",
      transmissionId: id, recordedAtMs: anchor.recordedAtMs + 1000 + index});
  }
  assert.ok(fs.readdirSync(anchorDirectory).filter(name => /^[0-9a-f]{64}\.json$/.test(name)).length <= 64,
    "abandoned source-task anchor buckets have a global safety ceiling");
  assert.equal(restarted.anchorsList("bucket-task-64").length, 1,
    "the currently written source-task bucket survives global pruning");

  const corruptId = "55555555-5555-4555-8555-555555555555";
  fs.writeFileSync(path.join(cacheDirectory, `${corruptId}.json`), "not json\n", {mode: 0o600});
  assert.equal(restarted.read(corruptId), null, "corrupt presentation cache data is ignored");

  const mismatchedId = "55555555-5555-4555-8555-555555555556";
  fs.writeFileSync(path.join(cacheDirectory, `${mismatchedId}.json`), `${JSON.stringify({
    ...event, transmission_id: mismatchedId, recipient_ship: "other-ship"
  })}\n`, {mode: 0o600});
  assert.equal(await restarted.lookup({requestId: "request-mismatched-cache", transmissionId: mismatchedId,
    senderShip: localShip, recipientShip: "friendly-ship"}), null,
  "cached routing must match the ordinary acceptance result");

  for (let index = 0; index < 257; index += 1) {
    const id = `60000000-0000-4000-8000-${String(index).padStart(12, "0")}`;
    restarted.remember({...event, transmission_id: id});
  }
  const cacheFiles = fs.readdirSync(cacheDirectory).filter(name => /^[0-9a-f-]{36}\.json$/.test(name));
  assert.equal(cacheFiles.length, 256, "presentation cache retains at most 256 events across restarts");
  assert.ok(cacheFiles.includes("60000000-0000-4000-8000-000000000256.json"),
    "the newest accepted event survives pruning");
  assert.equal(fs.readdirSync(cacheDirectory).some(name => name.endsWith(".tmp")), false,
    "atomic cache writes leave no temporary residue");
  disposeRestarted();
  await tick();
} finally {
  if (originalHome == null) delete process.env.HOME;
  else process.env.HOME = originalHome;
  if (originalUserProfile == null) delete process.env.USERPROFILE;
  else process.env.USERPROFILE = originalUserProfile;
  fs.rmSync(scratch, {recursive: true, force: true});
  fs.rmSync(socketDir, {recursive: true, force: true});
}

process.stdout.write(`${JSON.stringify({
  state: "green",
  contract: "tinrelay-outgoing-observer-v1",
  cli: "ordinary-tinrelay-send-stdout-unchanged",
  observer: windows ? "private-configured-windows-named-pipe" : "private-configured-unix-socket",
  observerConfiguration: "native-watch-hot-reload",
  restartContinuity: "bounded-private-source-task-turn-anchors",
  correlation: "transmission-id",
  acceptedState: "relay-accepted-not-delivered",
  grouping: "standalone-persistent",
  bodyRendering: "stock-safe-markdown",
  longBodyDisclosure: "stock-six-line-collapse",
  styling: "shared-radio-wake"
}, null, 2)}\n`);

function execItem(value, {exitCode = 0, prefix = "", suffix = ""} = {}) {
  return {
    type: "exec",
    output: {
      exitCode,
      aggregatedOutput: `${prefix}${JSON.stringify(value)}\n${suffix}`
    }
  };
}

function send(socketPath, text, splitAt = null) {
  return new Promise((resolve, reject) => {
    const socket = net.createConnection(socketPath, () => {
      if (splitAt == null) socket.end(text);
      else {
        socket.write(text.slice(0, splitAt));
        socket.end(text.slice(splitAt));
      }
    });
    socket.on("error", reject);
    socket.on("close", resolve);
  });
}

function canConnect(socketPath) {
  return new Promise(resolve => {
    let complete = false;
    const finish = value => {
      if (complete) return;
      complete = true;
      clearTimeout(timer);
      socket.destroy();
      resolve(value);
    };
    const socket = net.createConnection(socketPath, () => finish(true));
    socket.once("error", () => finish(false));
    const timer = setTimeout(() => finish(false), 250);
  });
}

function tick() {
  return new Promise(resolve => setTimeout(resolve, 20));
}

async function eventually(test, label) {
  const deadline = Date.now() + 5000;
  while (Date.now() < deadline) {
    if (await test()) return;
    await tick();
  }
  assert.fail(label);
}

function renderWithHooks(key, component, props) {
  activeSlots = hookSlots.get(key);
  if (activeSlots == null) hookSlots.set(key, activeSlots = []);
  hookIndex = 0;
  return component(props);
}

function unique(values, label) {
  assert.equal(values.length, 1, label);
  return values[0];
}

function uniqueMatch(value, pattern, label) {
  const matches = [...value.matchAll(pattern)];
  assert.equal(matches.length, 1, label);
  return matches[0];
}
