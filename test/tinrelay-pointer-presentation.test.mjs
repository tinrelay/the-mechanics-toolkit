#!/usr/bin/env node
import assert from "node:assert/strict";
import fs from "node:fs";
import {mainProcessAsset} from "../src/main-process-asset.mjs";
import path from "node:path";

import {matchesBuild47485} from "../patches/runtime-json-reload/profiles/build47485.mjs";
import {tinrelayOwners47485} from "../patches/tinrelay-pointer-presentation/profiles/build47485.mjs";
import {readRendererModule} from "../src/renderer-module.mjs";
import {parse} from "acorn";
const root = path.resolve(process.argv[2] ?? "");
if (!process.argv[2]) throw new Error("usage: tinrelay-pointer-presentation.test.mjs EXTRACTED_ASAR_ROOT");

const assets = path.join(root, "webview/assets");
const current=matchesBuild47485(root), moduleOwners=current?tinrelayOwners47485(root):null;
const renderer = current?moduleOwners.renderer.file:unique(fs.readdirSync(assets).filter(name =>
  /^(?:subagent-activity-chip-group|conversation-blocks|sites-end-resource)-.*\.js$/.test(name)
).map(name => path.join(assets, name)), "delegated message renderer");
const build = path.join(root, ".vite/build");
const main = mainProcessAsset(root);
const rendererSource = current?readRendererModule(moduleOwners.renderer):fs.readFileSync(renderer, "utf8");
if(current){
  // Initialize the actual injected bindings; helper-only probes otherwise hide missing modules.
  const tree=parse(rendererSource,{ecmaVersion:"latest",sourceType:"module"});
  const imports=tree.body.filter(node=>node.type==="VariableDeclaration").flatMap(node=>node.declarations);
  const nativeBubble=imports.find(node=>node.id.name==="U");
  assert.equal(rendererSource.slice(nativeBubble.init.start,nativeBubble.init.end),'n("rjw8")');
  assert.ok(rendererSource.includes('(0,r.jsx)(U.R,{isFromDot:y,message:f,'));
  // A left-aligned label and column are insufficient when Codex puts the
  // controls before the message inside a second, full-width flex row.
  const bubbleSource=readRendererModule({...moduleOwners.renderer,id:"rjw8"});
  assert.ok(bubbleSource.includes('tU="inline"===(0,d.useContext)(ew.r)'));
  assert.ok(bubbleSource.includes('tU&&null!=t4?(0,r.jsxs)("div",{className:l.A("flex w-full items-center gap-1",tt?"flex-row-reverse justify-end":"justify-end"),children:[t4,t5]}):t5'),
    "the inline controls still precede the bubble on the native end-aligned row");
  const style=tree.body.find(n=>n.type==="FunctionDeclaration"&&n.id.name==="MTKtinrelayEnsureStyle");
  const css=JSON.parse(rendererSource.slice(style.start,style.end).match(/e\.textContent=(.*?),document\.head/)[1]);
  const group='[data-mtk-tinrelay-pointer][data-mtk-tinrelay-outgoing].mtk-tinrelay-signal>[class~="group/user-message"]';
  assert.ok(css.includes(group+"{align-items:flex-start}"),"footer placement aligns outgoing bubbles left");
  assert.ok(css.includes(group+">.flex.w-full.justify-end:has([data-user-message-bubble]){flex-direction:row-reverse}"),
    "only the outgoing inline bubble row mirrors the native left-hand layout");
  function NativeMessageBubble(){}
  const modules={PsLZ:{},Kkz8:{},iQ1J:{O:{}},rjw8:{R:NativeMessageBubble}};
  const declaration=tree.body.find(node=>node.type==="VariableDeclaration"&&node.declarations.some(d=>d.id.name==="MTKtinrelayMessageComponent"));
  assert.ok(declaration,"incoming renderer binding declaration");
  const component=Function("n","U",rendererSource.slice(declaration.start,declaration.end)+";return MTKtinrelayMessageComponent;")(
    id=>{assert.ok(modules[id],"injected binding resolves a current native module: "+id);return modules[id]},modules.rjw8
  );
  assert.equal(component,NativeMessageBubble,"radio uses the stock delegated-message bubble");
  const wrapper=tree.body.find(node=>node.type==="FunctionDeclaration"&&node.id.name==="ed");
  const cache=Array(26).fill(Symbol.for("react.memo_cache_sentinel"));let bubbleRenders=0;
  const jsx={jsx:(type,props)=>{if(type===NativeMessageBubble)bubbleRenders++;return{type,props}},jsxs:(type,props)=>({type,props})};
  const render=Function("i","r","s","U","unused","return ("+rendererSource.slice(wrapper.start,wrapper.end)+")")(
    {c:()=>cache},jsx,{A:(...values)=>values.join(" ")},{R:NativeMessageBubble},{a:()=>""}
  );
  const props={label:"Sender",message:"hello",compactActions:false};
  const first=render(props);
  assert.match(first.props.className,/\bitems-end\b/,"actual delegated row stays on the right");
  assert.equal(first.props.children[1].props.isFromDot,false);
  render(props);
  assert.equal(bubbleRenders,1,"identical delegated messages reuse the native bubble memo");
  const card={type:"radio"};
  const replaced=render({...props,messageNode:card});
  assert.deepEqual(replaced.props.children,[null,card],"radio card replaces both the native label and bubble");
  assert.equal(render(props).props.children[1].type,NativeMessageBubble,"clearing the card restores an ordinary bubble");
  render({...props,message:""});
  assert.equal(cache[16],false,"empty-message state updates its matching memo dependency");
}
const mainSource = fs.readFileSync(main, "utf8");
const stringLiteral = '"(?:\\\\.|[^"\\\\])*"';
const mainConfig = uniqueMatch(
  mainSource,
  new RegExp(`const MTKtinrelayClient=(?<client>${stringLiteral});function MTKtinrelayMainPointer\\(`, "g"),
  "installed main configuration"
).groups;
const client = JSON.parse(mainConfig.client);
const localShip = "sample-ship";
assert.ok(!rendererSource.includes("MTKtinrelayLocalShip"), "renderer contains no build-time ship identity");

const rendererStart = rendererSource.indexOf("function MTKtinrelayShip(");
const rendererEnd = rendererSource.indexOf("function MTKtinrelayPointerNode(", rendererStart);
assert.ok(rendererStart >= 0 && rendererEnd > rendererStart, "localized renderer pointer parser");
const outgoingHelpersStart = rendererSource.indexOf("function MTKtinrelayOutgoingAcceptance(", rendererStart);
assert.ok(outgoingHelpersStart > rendererEnd, "localized outgoing renderer helpers");
const incomingHostBus = uniqueMatch(
  rendererSource.slice(rendererStart, outgoingHelpersStart),
  /(?<bus>[$A-Z_a-z][$\w]*)\.subscribe\("mtk-tinrelay-pointer-result"/g,
  "incoming renderer host bus"
).groups.bus;
const incomingHostBusOwner = uniqueMatch(
  rendererSource.slice(rendererStart, outgoingHelpersStart),
  /const MTKtinrelayHostBus=(?<bus>[$A-Z_a-z][$\w]*);/g,
  "incoming renderer host bus capture"
).groups.bus;
const parsers = Function(
  `${rendererSource.slice(rendererStart, rendererEnd)};return {pointer:MTKtinrelayPointerFromMessage,delivery:MTKtinrelayDeliveryFromMessage}`
)();
const parsePointer = parsers.pointer;

const pointer = {
  contract: "tinrelay-local-pointer-v1",
  kind: "transmission",
  local_id: "tr_0123456789abcdef0123456789abcdef",
  local_ship: localShip,
  sender_ship: "friendly-ship",
  attention_label: "Engine room"
};
const pointerText = `TINRELAY LOCAL POINTER\n${JSON.stringify(pointer)}`;
assert.deepEqual(parsePointer(pointerText), pointer);
assert.deepEqual(parsePointer(`${pointerText}\n`), pointer, "one final LF is allowed");
assert.deepEqual(parsePointer(`TINRELAY LOCAL POINTER\n${JSON.stringify({...pointer, future_metadata: {version: 2}})}`),
  pointer, "additive pointer fields are ignored after required fields are validated");
for (const [label, text] of [
  ["CRLF", pointerText.replace("\n", "\r\n")],
  ["third line", `${pointerText}\nprose`],
  ["two final LFs", `${pointerText}\n\n`],
  ["markdown fence", `TINRELAY LOCAL POINTER\n\`${JSON.stringify(pointer)}\``],
  ["bad local id", `TINRELAY LOCAL POINTER\n${JSON.stringify({...pointer, local_id: "tr_BAD"})}`],
  ["bad sender ship", `TINRELAY LOCAL POINTER\n${JSON.stringify({...pointer, sender_ship: "Bad Ship"})}`],
  ["non-string label", `TINRELAY LOCAL POINTER\n${JSON.stringify({...pointer, attention_label: null})}`]
]) assert.equal(parsePointer(text), null, label);
assert.deepEqual(parsePointer(`TINRELAY LOCAL POINTER\n${JSON.stringify({...pointer, local_ship: "other-ship"})}`),
  {...pointer, local_ship: "other-ship"}, "pointer identity comes from the runtime message");

const receivedAt = 1_789_605_582;
const delivery = {
  contract: "tinrelay-message-delivery-v2",
  kind: "transmission",
  transmission_id: "11111111-1111-4111-8111-111111111111",
  local_ship: localShip,
  received_at: receivedAt,
  sender_ship: pointer.sender_ship,
  attention_label: pointer.attention_label,
  author_label: "aster",
  body: "Exact message text.\nSecond line."
};
const normalizedDelivery = {
  contract: delivery.contract,
  kind: delivery.kind,
  transmission_id: delivery.transmission_id,
  local_ship: delivery.local_ship,
  receivedAtMs: receivedAt * 1000,
  sender_ship: delivery.sender_ship,
  attention_label: delivery.attention_label,
  author_label: delivery.author_label,
  body: delivery.body
};
const deliveryText = `TINRELAY MESSAGE DELIVERY\n${JSON.stringify(delivery)}`;
assert.deepEqual(parsers.delivery(deliveryText), normalizedDelivery);
assert.deepEqual(parsers.delivery(`${deliveryText}\n`), normalizedDelivery, "one final LF is allowed");
assert.equal(parsePointer(deliveryText), null, "a delivery is not a local pointer");
assert.deepEqual(parsers.delivery(`TINRELAY MESSAGE DELIVERY\n${JSON.stringify({...delivery, future_metadata: {version: 3}})}`),
  normalizedDelivery, "additive delivery fields are ignored after required fields are validated");
for (const [label, text] of [
  ["pointer presented as delivery", pointerText.replace("LOCAL POINTER", "MESSAGE DELIVERY")],
  ["old local identity", `TINRELAY MESSAGE DELIVERY\n${JSON.stringify({...delivery,
    contract: "tinrelay-message-delivery-v1", local_id: pointer.local_id, transmission_id: undefined})}`],
  ["missing receive time", `TINRELAY MESSAGE DELIVERY\n${JSON.stringify((({received_at, ...rest}) => rest)(delivery))}`],
  ["bad transmission id", `TINRELAY MESSAGE DELIVERY\n${JSON.stringify({...delivery, transmission_id: "tr_BAD"})}`],
  ["empty author", `TINRELAY MESSAGE DELIVERY\n${JSON.stringify({...delivery, author_label: ""})}`],
  ["non-string body", `TINRELAY MESSAGE DELIVERY\n${JSON.stringify({...delivery, body: null})}`],
  ["zero receive time", `TINRELAY MESSAGE DELIVERY\n${JSON.stringify({...delivery, received_at: 0})}`],
  ["fractional receive time", `TINRELAY MESSAGE DELIVERY\n${JSON.stringify({...delivery, received_at: 1.5})}`],
  ["string receive time", `TINRELAY MESSAGE DELIVERY\n${JSON.stringify({...delivery, received_at: "1789605582"})}`],
  ["overflowing receive time", `TINRELAY MESSAGE DELIVERY\n${JSON.stringify({
    ...delivery,
    received_at: Math.floor(Number.MAX_SAFE_INTEGER / 1000) + 1
  })}`],
  ["literal extra line", `${deliveryText}\nnot-json`]
]) assert.equal(parsers.delivery(text), null, `delivery ${label}`);
assert.deepEqual(parsers.delivery(`TINRELAY MESSAGE DELIVERY\n${JSON.stringify({...delivery, local_ship: "other-ship"})}`),
  {...normalizedDelivery, local_ship: "other-ship"}, "delivery identity comes from the runtime message");
assert.deepEqual(parsers.delivery(`TINRELAY MESSAGE DELIVERY\n${JSON.stringify({...delivery, author_label: null})}`),
  {...normalizedDelivery, author_label: null}, "an unlabeled delivery is valid");

const pointerNodeStart = rendererEnd;
const pointerNodeEnd = rendererSource.indexOf("function MTKtinrelayAddress(", pointerNodeStart);
assert.ok(pointerNodeEnd > pointerNodeStart, "localized renderer pointer node");
const pointerNodeSource = rendererSource.slice(pointerNodeStart, pointerNodeEnd);
const pointerNodeJsx = uniqueMatch(
  pointerNodeSource,
  /\(0,(?<jsx>[$A-Z_a-z][$\w]*)\.jsx\)\(MTKtinrelayDeliveryView/g,
  "renderer pointer-node jsx runtime"
).groups.jsx;
const pointerNode = Function(
  `${rendererSource.slice(rendererStart, rendererEnd)};
   const ${pointerNodeJsx}={jsx:(type,props)=>({type,props})};
   function MTKtinrelayPointerView(){} function MTKtinrelayDeliveryView(){}
   ${pointerNodeSource};return MTKtinrelayPointerNode`
)();
assert.equal(pointerNode(deliveryText, null).props.sentAtMs, receivedAt * 1000,
  "receipt time supplies the stock timestamp when the native time is absent");
assert.equal(pointerNode(deliveryText, 1_789_605_296_000).props.sentAtMs, 1_789_605_296_000,
  "a valid native timestamp remains authoritative");

if (current) {
  // Exercise the native delegation owner, not just the injected parser. A valid helper
  // wired into another message component cannot replace the received task message.
  const tree = parse(rendererSource, {ecmaVersion: "latest", sourceType: "module"});
  const owner = tree.body.find(node => node.type === "FunctionDeclaration" && node.id.name === "tv");
  assert.ok(owner, "native delegated-message owner");
  const cache = Array(19).fill(Symbol.for("react.memo_cache_sentinel"));
  const state = {_: () => null};
  const jsx = {Fragment: "fragment", jsx: (type, props) => ({type, props}), jsxs: (type, props) => ({type, props})};
  const bindings = {
    i:{c:size=>{assert.equal(size,cache.length);return cache}},r:jsx,MTKcrossTaskState:state,
    MTKtitleAtom:{},MTKsourceThreadAtom:{},MTKsenderFromSource:()=>null,
    MTKdelegatedAccentColor:"accent",MTKtinrelayPointerNode:pointerNode,
    m:{Ic:()=>()=>{}},tr:{C:"Codex"},F:{b:"app"},tc:{A:"app"},tn:{B:"asset"},tu:{A:"app"},f:{A:"label"},
    p:{uL:id=>id,cb:id=>id},ty:"stock-label",ed:"bubble-wrapper",d:{N:()=>null},a:{W:()=>null},tg:"native-label"
  };
  const render = Function(...Object.keys(bindings),
    rendererSource.slice(owner.start, owner.end) + ";return tv;")(...Object.values(bindings));
  const props = {conversationId: "receiver", sourceThreadId: "receiver", hostId: "local",
    cwd: "/projects/receiver", sentAtMs: 1_789_605_296_000};
  const unlabeledText = `TINRELAY MESSAGE DELIVERY\n${JSON.stringify({...delivery, author_label: null})}`;
  const result = render({...props, message: unlabeledText});
  assert.ok(result.props.messageNode, "a received TinRelay envelope reaches the radio renderer");
  assert.deepEqual(result.props.messageNode.props.delivery, {...normalizedDelivery, author_label: null});
  assert.equal(result.props.messageNode.props.sentAtMs, props.sentAtMs);
  assert.equal(render({...props, message: pointerText}).props.messageNode.props.pointerText, pointerText,
    "legacy pointers reach the same delegated-message hook");
  assert.equal(render({...props, message: "Ordinary task message"}).props.messageNode, null,
    "ordinary delegated messages keep the native bubble");
}

const helpersStart = mainSource.indexOf("const MTKtinrelayClient=");
const helpersEnd = [
  "const MTKtinrelayOutgoingContract=",
  "const MTKoutboundReceiptContract=",
  "var mQ=i.i(`electron-message-handler`)",
  "var pQ=i.i(`electron-message-handler`)"
]
  .map(marker => mainSource.indexOf(marker, helpersStart))
  .filter(index => index >= 0)
  .sort((a, b) => a - b)[0] ?? -1;
assert.ok(helpersStart >= 0 && helpersEnd > helpersStart, "localized main-process helpers");
const helperSource = mainSource.slice(helpersStart, helpersEnd);
assert.ok(!helperSource.includes("MTKtinrelayLocalShip"), "incoming main helpers contain no build-time ship identity");
const execBinding = uniqueMatch(
  helperSource,
  /(?<exec>[$A-Z_a-z][$\w]*)\.execFile\(MTKtinrelayClient/g,
  "incoming Tinrelay exec binding"
).groups.exec;
const calls = [];
let executorResult;
const x = {execFile(...args) {
  calls.push(args.slice(0, 3));
  const callback = args.at(-1);
  if (executorResult instanceof Error) callback(executorResult, "", "secret stderr");
  else callback(null, JSON.stringify(executorResult), "");
}};
const mainHelpers = Function(execBinding, `${helperSource};return {parse:MTKtinrelayMainPointer,inspect:MTKtinrelayInspect}`)(x);
const request = {
  requestId: "01234567-89ab-4cde-8fab-0123456789ab",
  pointerText
};
assert.deepEqual(mainHelpers.parse({...request,
  pointerText: `TINRELAY LOCAL POINTER\n${JSON.stringify({...pointer, future_metadata: true})}`}), pointer,
"main-process pointer parsing also ignores additive fields");
executorResult = {
  contract: "tinrelay-inspected-inbox-v1",
  kind: "transmission",
  local_id: pointer.local_id,
  recipient_ship: pointer.local_ship,
  sender_ship: pointer.sender_ship,
  attention_label: pointer.attention_label,
  author_label: "aster",
  signed_transmission: {
    sender_ship: pointer.sender_ship,
    recipient_ship: pointer.local_ship,
    from_label: "aster",
    to_label: pointer.attention_label,
    body: "<img src=x onerror=alert(1)>\n**rendered Markdown**",
    secret: "not returned"
  },
  certificate: {secret: true},
  path: "/private/never-return"
};
assert.deepEqual(await mainHelpers.inspect(request), {
  localId: pointer.local_id,
  localShip: pointer.local_ship,
  senderShip: pointer.sender_ship,
  attentionLabel: pointer.attention_label,
  authorLabel: executorResult.author_label,
  body: executorResult.signed_transmission.body
}, "only validated display fields cross back to the renderer");

async function verifyPointerMainHandler() {
  const pointerCaseStart = mainSource.indexOf("case`mtk-tinrelay-pointer-inspect`:");
  const pointerCaseEnd = mainSource.indexOf("case`", pointerCaseStart + 5);
  const pointerOwner = [...mainSource.slice(0, pointerCaseStart).matchAll(
    /async (?:handleMessage|function handler)\(([$\w]+),([$\w]+)\)\{/g
  )].at(-1);
  assert.ok(pointerOwner, "legacy pointer probe uses the enclosing main handler arguments");
  const pointerHandler = Function("MTKtinrelayInspect",
    `return async function(${pointerOwner[1]},${pointerOwner[2]}){switch(${pointerOwner[2]}.type){${mainSource.slice(pointerCaseStart, pointerCaseEnd)}}}`
  )(mainHelpers.inspect);
  const pointerResponses = [];
  await pointerHandler.call({windowManager: {sendMessageToWebContents(target, response) {
    assert.equal(target, "source-window");
    pointerResponses.push(response);
  }}}, "source-window", {...request, type: "mtk-tinrelay-pointer-inspect"});
  assert.deepEqual(pointerResponses[0], {
    type: "mtk-tinrelay-pointer-result", requestId: request.requestId, ok: true,
    transmission: await mainHelpers.inspect(request)
  }, "legacy pointer inspection preserves request identity through the real main handler");
}

const unlabeledInspection = {
  contract: "tinrelay-inspected-inbox-v1",
  kind: "transmission",
  local_id: pointer.local_id,
  recipient_ship: pointer.local_ship,
  sender_ship: pointer.sender_ship,
  attention_label: pointer.attention_label,
  author_label: null,
  signed_transmission: {
    sender_ship: pointer.sender_ship,
    recipient_ship: pointer.local_ship,
    to_label: pointer.attention_label,
    body: "Untouched unlabeled Tinrelay inspection"
  }
};
executorResult = unlabeledInspection;
assert.deepEqual(await mainHelpers.inspect(request), {
  localId: pointer.local_id,
  localShip: pointer.local_ship,
  senderShip: pointer.sender_ship,
  attentionLabel: pointer.attention_label,
  authorLabel: null,
  body: unlabeledInspection.signed_transmission.body
}, "a valid unlabeled inspection normalizes the absent author to null");
executorResult = {
  ...unlabeledInspection,
  signed_transmission: {...unlabeledInspection.signed_transmission, from_label: null}
};
assert.equal((await mainHelpers.inspect(request)).authorLabel, null,
  "an explicitly null signed author is also unlabeled");
assert.equal(calls.length, 3);
for (const call of calls) {
  assert.equal(call[0], client);
  assert.deepEqual(call[1], ["--ship", localShip, "inbox", "show", pointer.local_id]);
  assert.deepEqual(call[2], {
    encoding: "utf8",
    maxBuffer: 1048576,
    shell: false,
    timeout: 8000,
    windowsHide: true
  });
}

await verifyPointerMainHandler();
executorResult = {...unlabeledInspection, sender_ship: "wrong-ship"};
await assert.rejects(mainHelpers.inspect(request), /did not match this pointer/);
for (const [label, inspection] of [
  ["unequal labels", {...executorResult, sender_ship: pointer.sender_ship, author_label: "imposter",
    signed_transmission: {...unlabeledInspection.signed_transmission, from_label: "aster"}}],
  ["empty labels", {...unlabeledInspection, author_label: "",
    signed_transmission: {...unlabeledInspection.signed_transmission, from_label: ""}}],
  ["top null but signed string", {...unlabeledInspection,
    signed_transmission: {...unlabeledInspection.signed_transmission, from_label: "aster"}}],
  ["top string but signed absent", {...unlabeledInspection, author_label: "aster"}],
  ["top author absent", (() => { const copy = {...unlabeledInspection}; delete copy.author_label; return copy; })()]
]) {
  executorResult = inspection;
  await assert.rejects(mainHelpers.inspect(request), /did not match this pointer/, label);
}
const callsBeforeInvalid = calls.length;
await assert.rejects(mainHelpers.inspect({...request, pointerText: "ordinary delegated message"}), /Invalid local Tinrelay pointer/);
assert.equal(calls.length, callsBeforeInvalid, "invalid messages never reach the process bridge");
const missing = new Error("spawn failure with private details");
missing.code = "ENOENT";
executorResult = missing;
await assert.rejects(mainHelpers.inspect(request), {message: "Tinrelay client is unavailable."});

const outgoingViewStart = rendererSource.indexOf("function MTKtinrelayOutgoingView(", rendererStart);
const rendererHelpersEnd = current?parse(rendererSource,{ecmaVersion:"latest",sourceType:"module"}).body.find(x=>x.type==="FunctionDeclaration"&&x.id.name==="MTKtinrelayOutgoingView").end:rendererSource.indexOf("function ", outgoingViewStart + "function ".length);
assert.ok(outgoingViewStart > rendererStart && rendererHelpersEnd > outgoingViewStart,
  "localized Tinrelay presentation helpers");
const rendererHelpers = rendererSource.slice(rendererStart, rendererHelpersEnd);
const messageComponent = uniqueMatch(rendererHelpers,
  /\.jsx\)\((?<component>[$A-Z_a-z][$\w]*),\{message:e,(?:alignment:"end",)?sentAtMs:r,/g,
  "stock radio message component").groups.component;
const radioViews = Function("document", pointerNodeJsx, messageComponent,
  `${rendererHelpers.slice(rendererHelpers.indexOf("function MTKtinrelayEnsureStyle("), rendererHelpers.indexOf("function MTKtinrelayDeliveryView("))};return {message:MTKtinrelayMessageView,incoming:MTKtinrelayIncomingView}`
)({getElementById: () => ({})}, {jsx:(type,props)=>({type,props}),jsxs:(type,props)=>({type,props})}, "stock-bubble");
const incomingRadio = radioViews.incoming("Sender → Receiver", "Incoming radio message", 123);
assert.ok(incomingRadio.props.className.includes("items-end"), "incoming radio sender label is right-aligned");
const radioBubble = radioViews.message(incomingRadio.props.children[1].props).props.children[1];
assert.equal(radioBubble.props.alignment, "end", "incoming radio explicitly uses the native narrow right-aligned bubble");
const deliveryViewOwner = parse(rendererHelpers, {ecmaVersion: "latest"}).body.find(
  node => node.type === "FunctionDeclaration" && node.id.name === "MTKtinrelayDeliveryView");
const addressOwner = parse(rendererHelpers, {ecmaVersion: "latest"}).body.find(
  node => node.type === "FunctionDeclaration" && node.id.name === "MTKtinrelayAddress");
const deliveryView = Function("MTKtinrelayIncomingView",
  rendererHelpers.slice(addressOwner.start, addressOwner.end) +
  rendererHelpers.slice(deliveryViewOwner.start, deliveryViewOwner.end) + ";return MTKtinrelayDeliveryView;")(
  radioViews.incoming);
const unlabeledRadio = deliveryView({delivery: {...normalizedDelivery, author_label: null}, sentAtMs: 123});
assert.equal(unlabeledRadio.props.children[0].props.children[1],
  `@${delivery.sender_ship} → ${delivery.attention_label}@${delivery.local_ship}`,
  "a null author renders the ship-wide address in the radio label");
const outgoingHostBus = unique([...new Set([...rendererHelpers.matchAll(
  /(?<bus>[$A-Z_a-z][$\w]*)\.subscribe\("mtk-tinrelay-outgoing-result"/g
)].map(match => match.groups.bus))], "outgoing renderer host bus");
assert.equal(incomingHostBus, "MTKtinrelayHostBus",
  "incoming renderer reads the captured host bus rather than a component-local minified binding");
assert.equal(outgoingHostBus, incomingHostBusOwner,
  "incoming and outgoing Tinrelay presentation share Codex's renderer host bridge");
const scrollHelpersEnd = rendererHelpers.indexOf("function MTKtinrelayEnsureStyle(");
assert.ok(scrollHelpersEnd > 0, "localized Tinrelay scroll helpers");
let queuedScroll = null;
const nearScroller = {
  direction: "column-reverse",
  clientHeight: 600,
  scrollTop: -590,
  isConnected: true,
  getClientRects: () => [{}],
  scrollTo(options) { this.lastScroll = options; }
};
const hiddenScroller = {...nearScroller, clientHeight: 0, getClientRects: () => []};
let visibleScroller = nearScroller;
const scrollApi = Function(
  "document",
  "setTimeout",
  "getComputedStyle",
  incomingHostBusOwner,
  `${rendererHelpers.slice(0, scrollHelpersEnd)};return {snapshot:MTKtinrelayScrollSnapshot,schedule:MTKtinrelayScheduleScroll}`
)(
  {querySelectorAll: () => [hiddenScroller, visibleScroller]},
  (callback, delay) => { queuedScroll = {callback, delay}; },
  element => ({flexDirection: element.direction}),
  {}
);
const nearSnapshot = scrollApi.snapshot();
assert.equal(nearSnapshot.follow, true, "one viewport from the bottom remains eligible for settled scrolling");
scrollApi.schedule(nearSnapshot);
assert.equal(queuedScroll.delay, 32, "settled scrolling waits for the hoisted card layout");
queuedScroll.callback();
assert.deepEqual(nearScroller.lastScroll, {behavior: "instant", top: 0}, "settled scrolling uses the thread's bottom origin");
nearScroller.lastScroll = null;
nearScroller.scrollTop = -590;
queuedScroll = null;
scrollApi.schedule(scrollApi.snapshot());
nearScroller.scrollTop = -601;
queuedScroll.callback();
assert.equal(nearScroller.lastScroll, null, "scrolling away during the layout delay cancels the snap to bottom");
nearScroller.scrollTop = -601;
queuedScroll = null;
scrollApi.schedule(scrollApi.snapshot());
assert.equal(queuedScroll, null, "reading more than one viewport up is never disturbed");
const forwardScroller = {
  ...nearScroller, direction: "column", scrollHeight: 41047, clientHeight: 969,
  scrollTop: 40078, lastScroll: null
};
visibleScroller = forwardScroller;
scrollApi.schedule(scrollApi.snapshot());
queuedScroll.callback();
assert.deepEqual(forwardScroller.lastScroll, {behavior: "instant", top: 40078},
  "current Codex's forward scroller stays at the bottom, not at the start of history");
forwardScroller.lastScroll = null;
forwardScroller.scrollTop = 0;
queuedScroll = null;
assert.equal(scrollApi.snapshot().follow, false, "top of forward history is not near the bottom");
scrollApi.schedule(scrollApi.snapshot());
assert.equal(queuedScroll, null, "reading old forward history does not schedule a scroll");
forwardScroller.scrollTop = 40078;
scrollApi.schedule(scrollApi.snapshot());
forwardScroller.scrollHeight += 100;
queuedScroll.callback();
assert.deepEqual(forwardScroller.lastScroll, {behavior: "instant", top: 40178},
  "the settled destination follows forward content growth");
forwardScroller.lastScroll = null;
scrollApi.schedule(scrollApi.snapshot());
forwardScroller.scrollTop = 30000;
queuedScroll.callback();
assert.equal(forwardScroller.lastScroll, null, "moving into forward history cancels the pending snap");
for (const forbidden of ["dangerouslySetInnerHTML", "innerHTML", "MTKoutboundFormattedText", "window.open"])
  assert.ok(!rendererHelpers.includes(forbidden), `renderer omits ${forbidden}`);
assert.match(rendererHelpers,
  /\(0,[A-Za-z_$][\w$]*\.jsx\)\([A-Za-z_$][\w$]*,\{message:e,alignment:"end",sentAtMs:r,collapsedLineCount:6,compactActions:!1,cwd:null,hostId:"local"\}\)/,
  "incoming and outgoing bodies reuse Codex's stock user-message hover actions");
assert.ok(!rendererHelpers.includes('maxWidth:"min(38rem,86%)"'),
  "Tinrelay does not maintain a competing message-width rule");
assert.equal((rendererSource.match(current?/messageNode:MTKtinrelayPointerNode\(t\.message,t\.sentAtMs\)/g:/messageNode:MTKtinrelayPointerNode\(i,a\)/g) ?? []).length, 1,
  "only delegated messages receive the pointer presentation seam and native event time");
assert.ok(rendererHelpers.includes("function MTKtinrelayPointerNode(e,t)") &&
  rendererHelpers.includes("MTKtinrelayPointerView,{pointerText:e,sentAtMs:t}"),
"incoming pointers preserve their native delegation time");
assert.ok(rendererHelpers.includes("function MTKtinrelayDeliveryFromMessage(e)") &&
  rendererHelpers.includes("MTKtinrelayDeliveryView,{delivery:n,sentAtMs:Number.isSafeInteger(t)&&t>0?t:n.receivedAtMs??null}"),
"full deliveries prefer a valid native time and otherwise use authoritative receipt time");
assert.ok(rendererHelpers.includes('MTKtinrelayAddress(e.author_label,e.sender_ship)+" → "+MTKtinrelayAddress(e.attention_label,e.local_ship)'),
  "full deliveries render their exact sender and recipient attribution");
assert.ok(rendererHelpers.includes('useState({status:"loading"})'),
  "valid pointers enter automatic inspection state");
assert.ok(rendererHelpers.includes('useRef(!1)') && rendererHelpers.includes('if(!o.current){o.current=!0'),
  "mounted pointer dispatch is one-shot");
assert.ok(rendererHelpers.includes("d.current=MTKtinrelayScrollSnapshot()"),
  "incoming inspection snapshots scroll position before replacing the pointer body");
assert.ok(rendererHelpers.includes("MTKtinrelayScheduleScroll(d.current)"),
  "a matching incoming transmission schedules settled scrolling");
assert.ok(rendererHelpers.includes('children:["📡 ",u]'), "compact radio marker is visible");
assert.ok(rendererHelpers.includes('text-size-chat-sm flex items-center gap-1 px-1 py-0.5 text-codex-description'),
  "remote address occupies the native delegated-attribution position");
assert.ok(rendererSource.includes("MTKmessageNode?null:"),
  "a Tinrelay message suppresses the misleading local source-task attribution");
assert.ok(rendererHelpers.includes('MTKtinrelayAddress(r.transmission.authorLabel,r.transmission.senderShip)'),
  "sender uses local@ship address");
assert.ok(rendererHelpers.includes('MTKtinrelayAddress(null,n.sender_ship)'),
  "an unlabeled sender retains the canonical @ship address while loading");
assert.ok(rendererHelpers.includes('MTKtinrelayAddress(r.transmission.attentionLabel,r.transmission.localShip)'),
  "recipient uses local@ship address");
for (const transportLabel of ["From: ", "To: ", "Attention: ", "Local ID: "])
  assert.ok(!rendererHelpers.includes(transportLabel), `renderer hides ${transportLabel}`);
assert.ok(!rendererHelpers.includes("Inspect locally"), "inspection does not wait for a click");
for (const retired of ["Hide transmission", "Show transmission", "aria-expanded", "bg-surface-secondary/50", "linear-gradient(110deg"])
  assert.ok(!rendererHelpers.includes(retired), `renderer omits retired disclosure surface ${retired}`);
assert.ok(rendererHelpers.includes('className:"mtk-tinrelay-signal'), "radio surface owns a distinct signal treatment");
assert.ok(rendererHelpers.includes("repeating-radial-gradient"), "radio surface carries faint emission rings");
assert.ok(rendererHelpers.includes("circle at 14% 82%"), "radio wake enters from a diagonal lower-left origin");
assert.ok(rendererHelpers.includes("circle at 7% 72%"), "outgoing radio wake exposes its source on the left edge");
assert.ok(rendererHelpers.includes("rgba(190,196,204,.34) 35px 37px"),
  "incoming radio wake uses one clearly visible crisp two-pixel light ring");
assert.ok(rendererHelpers.includes("@keyframes mtk-tinrelay-signal{0%{transform:scale(1);opacity:0}15%{opacity:.28}50%{opacity:.52}85%{opacity:.28}100%{transform:scale(1.12);opacity:0}}"),
  "each radio wave resets only while transparent");
assert.ok(rendererHelpers.includes("animation:mtk-tinrelay-signal 6s linear infinite"),
  "radio wake remains continuously active");
assert.ok(rendererHelpers.includes("mtk-tinrelay-signal [data-user-message-bubble]::after{animation-delay:-3s}"),
  "a staggered second wave remains visible across the first wave reset");
assert.ok(!rendererHelpers.includes("animation:mtk-tinrelay-signal 1.6s ease-out 1 both"),
  "radio wake does not stop after one cycle");
assert.ok(rendererHelpers.includes("will-change:transform,opacity"),
  "radio animation stays on compositor-friendly properties");
assert.ok(rendererHelpers.includes("transform-origin:14% 82%"),
  "incoming waves expand from their visible source");
assert.ok(rendererHelpers.includes("transform-origin:7% 72%"),
  "outgoing waves expand from their visible source");
assert.ok(!rendererHelpers.includes("transform:scale(.82)"),
  "radio geometry never contracts below the card and leaves an expanded edge unpainted");
assert.ok(rendererHelpers.includes("@media (prefers-reduced-motion:reduce)"),
  "radio signal respects reduced motion");
assert.ok(rendererHelpers.includes("background:#050607!important"),
  "incoming radio surface overrides the stock blue user-message field with opaque near-black");
assert.ok(rendererHelpers.includes("background:#303438!important"),
  "outgoing surface overrides the stock field with its directional gray");
assert.ok(!rendererHelpers.includes("rgba(11,12,14,.68) 0 5px"),
  "outgoing radio wake does not add a competing animated transmitter core");
assert.ok(rendererHelpers.includes("transparent 0 35px,rgba(11,12,14,.52) 35px 37px,transparent 37px 78px"),
  "outgoing radio wake mirrors the incoming surface with one crisp two-pixel dark ring");
assert.ok(rendererHelpers.includes('className:"flex w-full flex-col items-end justify-end gap-1"'),
  "incoming radio surface remains on the receiving side");
assert.ok(rendererHelpers.includes("box-shadow:inset 0 0 0 1px #34383D"), "radio surface has a dark-gray inset edge");
assert.ok(rendererHelpers.includes("color:#F1F3F5"),
  "message body remains high contrast without an opaque slab over the signal rings");
assert.ok(rendererHelpers.includes("mtk-tinrelay-signal [data-user-message-bubble] *{color:#F1F3F5!important}"),
  "dark-mode Markdown descendants remain white");
assert.ok(rendererHelpers.includes("html.electron-light [data-mtk-tinrelay-pointer].mtk-tinrelay-signal [data-user-message-bubble]{background:#F7F8FA!important;box-shadow:inset 0 0 0 1px #C9D0D7;color:#1B1F23!important}"),
  "incoming light-mode transmissions use a porcelain surface with dark text");
assert.ok(rendererHelpers.includes("html.electron-light [data-mtk-tinrelay-pointer][data-mtk-tinrelay-outgoing].mtk-tinrelay-signal [data-user-message-bubble]{background:#E3E7EB!important;box-shadow:inset 0 0 0 1px #B5BEC7;color:#171B1F!important}"),
  "outgoing light-mode transmissions use a distinct mist-gray surface");
assert.ok(rendererHelpers.includes("rgba(69,78,88,.24) 35px 37px"),
  "incoming light-mode radio waves are crisp dark hairlines");
assert.ok(rendererHelpers.includes("rgba(52,62,72,.28) 35px 37px"),
  "outgoing light-mode radio waves remain directionally distinct");
assert.ok(rendererHelpers.includes("html.electron-light [data-mtk-tinrelay-pointer].mtk-tinrelay-signal [data-user-message-bubble] *{color:inherit!important}"),
  "light-mode Markdown inherits the card's dark foreground");
assert.ok(!rendererHelpers.includes("padding-top:"),
  "Tinrelay adds no independent vertical-padding correction to the stock bubble");
assert.ok(!rendererHelpers.includes("mtk-tinrelay-body"),
  "Tinrelay does not wrap the stock bubble in a second padded body");
assert.ok(rendererHelpers.includes(".mtk-tinrelay-signal .whitespace-pre-wrap{white-space:normal}"),
  "Markdown soft line breaks collapse while block-level paragraph boundaries remain intact");
assert.ok(rendererHelpers.includes("mtk-tinrelay-signal>.group{align-items:flex-start}"),
  "outgoing transmission alignment mirrors the stock bubble without rebuilding it");
assert.equal((mainSource.match(/case`mtk-tinrelay-pointer-inspect`:/g) ?? []).length, 1,
  "one main-process bridge owner");

process.stdout.write(`${JSON.stringify({
  state: "green",
  sourceGate: "any-delegated-message-with-exact-pointer-shape",
  exactPointerGrammar: true,
  fixedArgv: true,
  metadataEquality: true,
  bodyRendering: "stock-safe-markdown",
  longBodyDisclosure: "stock-six-line-collapse",
  disclosure: "automatic-one-shot",
  retries: false
}, null, 2)}\n`);

function unique(values, label) {
  assert.equal(values.length, 1, label);
  return values[0];
}

function uniqueMatch(value, pattern, label) {
  const matches = [...value.matchAll(pattern)];
  assert.equal(matches.length, 1, label);
  return matches[0];
}
