#!/usr/bin/env node
import {matchesBuild33106} from "../runtime-json-reload/profiles/build33106.mjs";
import {runIncoming33106} from "./profiles/build33106.mjs";
import fs from "node:fs";
import {mainProcessAsset, mainMessageAnchor, mainLoggerOwner, isWebpackMain} from "../../src/main-process-asset.mjs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { mainMessageBinding } from "./main-message-binding.mjs";
import { incomingBuild9647, incomingBuild9771, incomingBuild10954 } from "./profiles/linux.mjs";
import { incomingBuild9922 } from "./profiles/build9922.mjs";
import { incomingBuild10789 } from "./profiles/build10789.mjs";
import { incomingBuild11645 } from "./profiles/build11645.mjs";
import { incomingBuild22943 } from "./profiles/build22943.mjs";

const VISUAL_CSS = '@keyframes mtk-tinrelay-signal{0%{transform:scale(1);opacity:0}15%{opacity:.28}50%{opacity:.52}85%{opacity:.28}100%{transform:scale(1.12);opacity:0}}[data-mtk-tinrelay-pointer].mtk-tinrelay-signal{width:100%}[data-mtk-tinrelay-pointer][data-mtk-tinrelay-outgoing].mtk-tinrelay-signal>.group{align-items:flex-start}[data-mtk-tinrelay-pointer].mtk-tinrelay-signal [data-user-message-bubble]{position:relative;overflow:hidden;isolation:isolate;background:#050607!important;box-shadow:inset 0 0 0 1px #34383D;color:#F1F3F5!important}[data-mtk-tinrelay-pointer].mtk-tinrelay-signal [data-user-message-bubble] *{color:#F1F3F5!important}[data-mtk-tinrelay-pointer].mtk-tinrelay-signal [data-user-message-bubble]::before,[data-mtk-tinrelay-pointer].mtk-tinrelay-signal [data-user-message-bubble]::after{content:"";position:absolute;z-index:0;inset:-38%;transform-origin:14% 82%;pointer-events:none;background:repeating-radial-gradient(circle at 14% 82%,transparent 0 35px,rgba(190,196,204,.34) 35px 37px,transparent 37px 78px);animation:mtk-tinrelay-signal 6s linear infinite;will-change:transform,opacity}[data-mtk-tinrelay-pointer][data-mtk-tinrelay-outgoing].mtk-tinrelay-signal [data-user-message-bubble]{background:#303438!important;box-shadow:inset 0 0 0 1px #626971}[data-mtk-tinrelay-pointer][data-mtk-tinrelay-outgoing].mtk-tinrelay-signal [data-user-message-bubble]::before,[data-mtk-tinrelay-pointer][data-mtk-tinrelay-outgoing].mtk-tinrelay-signal [data-user-message-bubble]::after{inset:0;transform-origin:7% 72%;background:repeating-radial-gradient(circle at 7% 72%,transparent 0 35px,rgba(11,12,14,.52) 35px 37px,transparent 37px 78px)}[data-mtk-tinrelay-pointer].mtk-tinrelay-signal [data-user-message-bubble]::after{animation-delay:-3s}[data-mtk-tinrelay-pointer].mtk-tinrelay-signal [data-user-message-bubble]>*{position:relative;z-index:1}[data-mtk-tinrelay-pointer].mtk-tinrelay-signal .whitespace-pre-wrap{white-space:normal}@media (prefers-reduced-motion:reduce){[data-mtk-tinrelay-pointer].mtk-tinrelay-signal [data-user-message-bubble]::before{animation:none;transform:scale(1);opacity:.58}[data-mtk-tinrelay-pointer].mtk-tinrelay-signal [data-user-message-bubble]::after{display:none}}html.electron-light [data-mtk-tinrelay-pointer].mtk-tinrelay-signal [data-user-message-bubble]{background:#F7F8FA!important;box-shadow:inset 0 0 0 1px #C9D0D7;color:#1B1F23!important}html.electron-light [data-mtk-tinrelay-pointer].mtk-tinrelay-signal [data-user-message-bubble] *{color:inherit!important}html.electron-light [data-mtk-tinrelay-pointer].mtk-tinrelay-signal [data-user-message-bubble]::before,html.electron-light [data-mtk-tinrelay-pointer].mtk-tinrelay-signal [data-user-message-bubble]::after{background:repeating-radial-gradient(circle at 14% 82%,transparent 0 35px,rgba(69,78,88,.24) 35px 37px,transparent 37px 78px)}html.electron-light [data-mtk-tinrelay-pointer][data-mtk-tinrelay-outgoing].mtk-tinrelay-signal [data-user-message-bubble]{background:#E3E7EB!important;box-shadow:inset 0 0 0 1px #B5BEC7;color:#171B1F!important}html.electron-light [data-mtk-tinrelay-pointer][data-mtk-tinrelay-outgoing].mtk-tinrelay-signal [data-user-message-bubble]::before,html.electron-light [data-mtk-tinrelay-pointer][data-mtk-tinrelay-outgoing].mtk-tinrelay-signal [data-user-message-bubble]::after{background:repeating-radial-gradient(circle at 7% 72%,transparent 0 35px,rgba(52,62,72,.28) 35px 37px,transparent 37px 78px)}';

const OUTGOING_ALIGNMENT_CSS = '[data-mtk-tinrelay-pointer][data-mtk-tinrelay-outgoing].mtk-tinrelay-signal>[class~="group/user-message"]{align-items:flex-start}';



const command = process.argv[2];
const root = path.resolve(process.argv[3] ?? "");
const configPath = readOption("--config");
if (!new Set(["check", "apply"]).has(command) || !process.argv[3]) {
  throw new Error("usage: tinrelay-pointer-presentation/incoming-transform.mjs check|apply EXTRACTED_ASAR_ROOT [--config TOOLKIT_CONFIG]");
}

if(matchesBuild33106(root)){console.log(JSON.stringify(runIncoming33106({root,command,rendererHelpers,patchMain,getConfig:configuredTinrelay})));process.exit(0);}

const assets = path.join(root, "webview/assets");
const renderer = uniqueFile(/^(?:subagent-activity-chip-group|conversation-blocks|sites-end-resource)-.*\.js$/);
const main = mainProcessAsset(root);
let rendererSource = fs.readFileSync(renderer, "utf8");
let mainSource = fs.readFileSync(main, "utf8");
let state = inspectState();

if (command === "apply" && state === "needs-apply") {
  const config = configuredTinrelay();
  rendererSource = patchRenderer(rendererSource);
  mainSource = patchMain(mainSource, config);
  fs.writeFileSync(renderer, rendererSource);
  fs.writeFileSync(main, mainSource);
  moduleSyntaxCheck(renderer);
  moduleSyntaxCheck(main);
  state = inspectState();
  if (state !== "applied") throw new Error("Tinrelay pointer transform did not verify");
}

const installed = state === "applied" ? installedConfiguration() : null;

process.stdout.write(`${JSON.stringify({
  state,
  contract: "tinrelay-local-pointer-v1",
  source: "any-delegated-message-with-exact-pointer-shape",
  client: installed?.client ?? null,
  localShip: null,
  shipResolution: state === "applied" ? "runtime-message-and-observer-config" : null,
  targets: [renderer, main].map(file => path.relative(root, file))
}, null, 2)}\n`);

function inspectState() {
  const rendererBaseMarkers = [
    "function MTKtinrelayPointerFromMessage(",
    "function MTKtinrelayPointerView(",
    "messageNode:MTKtinrelayPointerNode(",
    "data-mtk-tinrelay-pointer",
    '.dispatchMessage("mtk-tinrelay-pointer-inspect"',
    '.subscribe("mtk-tinrelay-pointer-result"'
  ];
  const mainBaseMarkers = [
    "const MTKtinrelayClient=",
    "function MTKtinrelayMainPointer(",
    "async function MTKtinrelayInspect(",
    "case`mtk-tinrelay-pointer-inspect`:",
    "type:`mtk-tinrelay-pointer-result`"
  ];
  const rendererPatched = rendererBaseMarkers.every(marker => rendererSource.includes(marker));
  const mainPatched = mainBaseMarkers.every(marker => mainSource.includes(marker));
  if (rendererPatched && mainPatched) {
    inspectAppliedRenderer(rendererSource);
    inspectAppliedMain(mainSource);
    installedConfiguration();
    return "applied";
  }
  if (rendererBaseMarkers.some(marker => rendererSource.includes(marker)) ||
      mainBaseMarkers.some(marker => mainSource.includes(marker))) {
    throw new Error("Upstream changed: Tinrelay pointer patch is partial");
  }
  inspectPristineRenderer(rendererSource);
  inspectPristineMain(mainSource);
  return "needs-apply";
}

function inspectPristineRenderer(source) {
  const profile = incomingRendererProfile(source);
  const message = functionAt(source, source.indexOf(`function ${profile.message}(`));
  const delegation = functionAt(source, source.indexOf(`function ${profile.delegation}(`));
  if (profile === incomingBuild22943) {
    const paletteProps = "compactActions:u,onLabelClick:d,paletteSourceTitle:MTKsourceTitle,paletteSourceId:MTKsourceId}=e";
    const composedPalette = message.text.includes(paletteProps);
    const props = composedPalette ? paletteProps : "compactActions:u,onLabelClick:d}=e";
    const cache = composedPalette ? "function rx(e){let t=(0,ix.c)(23)," : "function rx(e){let t=(0,ix.c)(21),";
    for (const contract of [cache, "collapsedLineCount:ox", props, "threadId:a", "t[15]!==h?(y=h?"]) {
      if (!message.text.includes(contract)) throw new Error(`Upstream changed: build-22943 delegated bubble ${contract}`);
    }
    if (composedPalette && !message.text.includes("t[21]!==MTKsourceTitle||t[22]!==MTKsourceId?")) {
      throw new Error("Upstream changed: build-22943 palette cache owner is missing");
    }
    for (const contract of ["sourceThreadId:r", "message:i", "(0,zw.jsx)(rx,"]) {
      if (!delegation.text.includes(contract)) throw new Error(`Upstream changed: build-22943 delegation ${contract}`);
    }
    if (!source.includes(profile.moduleBefore)) throw new Error("Upstream changed: build-22943 delegated module");
    resolveHostBus(source);
    return;
  }
  if (!message.text.includes(`collapsedLineCount:${profile.collapsedLines}`) || !message.text.includes("threadId:r") ||
      !delegation.text.includes("sourceThreadId:r") || !delegation.text.includes("message:i") ||
      count(delegation.text, `(0,${profile.delegationJsx}.jsx)(${profile.message},`) !== 1) {
    throw new Error("Upstream changed: delegated message renderer contract is not recognized");
  }
  if (!source.includes(profile.moduleBefore)) {
    throw new Error("Upstream changed: delegated message renderer module owner is not recognized");
  }
  resolveHostBus(source);
}

function inspectAppliedRenderer(source) {
  inspectAppliedRendererBase(source);
  const helpers = helperSlice(source);
  const profile = incomingRendererProfile(source);
  const hostBus = resolveHostBus(source);
  if (!helpers.includes(`const MTKtinrelayHostBus=${hostBus};`)) {
    throw new Error("Tinrelay renderer host bus is not captured outside component-local bindings");
  }
  for (const contract of [
    "function MTKtinrelayShip(",
    "!MTKtinrelayShip(r.local_ship)",
    "function MTKtinrelayAddress(",
    'function MTKtinrelayEnvelope(e,t){if(typeof e!=="string"',
    'function MTKtinrelayPointerFromMessage(e)',
    'return{contract:r.contract,kind:r.kind,local_id:r.local_id,local_ship:r.local_ship,sender_ship:r.sender_ship,attention_label:r.attention_label}',
    'function MTKtinrelayDeliveryFromMessage(e)',
    'r.contract!=="tinrelay-message-delivery-v2"',
    'typeof r.transmission_id!=="string"',
    'receivedAtMs:r.received_at*1000',
    'children:["📡 ",u]',
    'MTKtinrelayAddress(r.transmission.authorLabel,r.transmission.senderShip)',
    'MTKtinrelayAddress(r.transmission.attentionLabel,r.transmission.localShip)',
    'MTKtinrelayAddress(null,n.sender_ship)',
    'function MTKtinrelayMessageView(',
    'function MTKtinrelayDeliveryView(',
    `(0,${profile.helperJsx}.jsx)(${profile.messageComponent},{message:e,alignment:"end",sentAtMs:r,collapsedLineCount:6,compactActions:!1,cwd:null,hostId:"local"})`,
    "function MTKtinrelayPointerNode(e,t)",
    "MTKtinrelayPointerView,{pointerText:e,sentAtMs:t}",
    "MTKtinrelayDeliveryView,{delivery:n,sentAtMs:Number.isSafeInteger(t)&&t>0?t:n.receivedAtMs??null}",
    'data-user-message-bubble',
    'function MTKtinrelayEnsureStyle()',
    'mtk-tinrelay-signal',
    '@media (prefers-reduced-motion:reduce)',
    'background:#050607!important',
    'box-shadow:inset 0 0 0 1px #34383D',
    'repeating-radial-gradient',
    'circle at 14% 82%',
    'circle at 7% 72%',
    'transparent 0 35px,rgba(11,12,14,.52) 35px 37px,transparent 37px 78px',
    'rgba(190,196,204,.34) 35px 37px',
    '@keyframes mtk-tinrelay-signal{0%{transform:scale(1);opacity:0}15%{opacity:.28}50%{opacity:.52}85%{opacity:.28}100%{transform:scale(1.12);opacity:0}}',
    'animation:mtk-tinrelay-signal 6s linear infinite',
    'mtk-tinrelay-signal [data-user-message-bubble]::after{animation-delay:-3s}',
    'will-change:transform,opacity',
    'transform-origin:14% 82%',
    'transform-origin:7% 72%',
    'background:#303438!important',
    '.mtk-tinrelay-signal .whitespace-pre-wrap{white-space:normal}',
    'color:#F1F3F5',
    'mtk-tinrelay-signal [data-user-message-bubble] *{color:#F1F3F5!important}',
    '[class~=\\"group/user-message\\"]{align-items:flex-start}',
    'function MTKtinrelayScrollSnapshot()',
    'function MTKtinrelayScrollBottom(e)',
    'Math.abs(e.scrollTop-MTKtinrelayScrollBottom(e))<=Math.max(1,e.clientHeight)',
    'setTimeout(()=>{let t=e.element',
    'MTKtinrelayScheduleScroll(d.current)',
    `(0,${profile.helperJsx}.jsx)(MTKtinrelayMessageView,{body:`
  ]) {
    if (!helpers.includes(contract)) throw new Error(`Tinrelay renderer postcondition missing: ${contract}`);
  }
  if (helpers.includes("MTKtinrelayLocalShip")) {
    throw new Error("Tinrelay renderer retains a build-time ship identity");
  }
  if (!source.includes(profile.moduleAfter)) {
    throw new Error("Tinrelay renderer React owner is not initialized");
  }
  if (source.includes("dangerouslySetInnerHTML") &&
      helperSlice(source).includes("dangerouslySetInnerHTML")) {
    throw new Error("Tinrelay body must not use an HTML injection surface");
  }
  for (const forbidden of [
    "MTKoutboundFormattedText",
    "markdown",
    "innerHTML",
    "window.open",
    "eval(",
    "From: ",
    "To: ",
    "Attention: ",
    "Local ID: "
  ]) {
    if (helpers.includes(forbidden)) throw new Error(`Tinrelay renderer uses forbidden surface: ${forbidden}`);
  }
  for (const retired of ["Hide transmission", "Show transmission", "aria-expanded", "bg-surface-secondary/50", "linear-gradient(110deg"]) {
    if (helpers.includes(retired)) throw new Error(`Tinrelay renderer retains retired disclosure surface: ${retired}`);
  }
}

function inspectAppliedRendererBase(source) {
  const profile = incomingRendererProfile(source);
  const message = functionAt(source, source.indexOf(`function ${profile.message}(`));
  const delegation = functionAt(source, source.indexOf(`function ${profile.delegation}(`));
  if (profile === incomingBuild22943) {
    const composedPalette = message.text.includes("paletteSourceTitle:MTKsourceTitle,paletteSourceId:MTKsourceId");
    const cache = composedPalette ? [23, 24] : [21, 22];
    for (const contract of ["messageNode:MTKmessageNode}=e", "MTKmessageNode??(h?", "MTKmessageNode?null:d?",
      `t[${cache[0]}]=MTKmessageNode`, `t[${cache[1]}]=MTKmessageNode`]) {
      if (!message.text.includes(contract)) throw new Error(`Tinrelay build-22943 postcondition missing: ${contract}`);
    }
    if (!delegation.text.includes("messageNode:MTKtinrelayPointerNode(i,a)")) {
      throw new Error("Tinrelay build-22943 pointer presentation is missing");
    }
    resolveHostBus(source);
    return;
  }
  for (const contract of ["messageNode:MTKmessageNode", "MTKmessageNode??(f?"]) {
    if (!message.text.includes(contract) && !delegation.text.includes(contract)) {
      throw new Error(`Tinrelay renderer postcondition missing: ${contract}`);
    }
  }
  if (!delegation.text.includes("messageNode:MTKtinrelayPointerNode(")) {
    throw new Error("Tinrelay renderer postcondition missing: pointer presentation call");
  }
  resolveHostBus(source);
}

function inspectPristineMain(source) {
  mainMessageBinding(source);
  mainProcessProfile(source);
  for (const contract of [
    isWebpackMain(source) ? 'case"show-plan-summary":case"update-diff-if-open":case"view-focused":case"quit-app":case"tray-menu-threads-changed":case"worker-request":case"worker-request-cancel":break;' : "case`show-plan-summary`:break;case`update-diff-if-open`:break;",
    mainMessageAnchor(source)
  ]) {
    if (count(source, contract) !== 1) {
      throw new Error(`Upstream changed: Tinrelay main-process contract is not unique: ${contract}`);
    }
  }
}

function inspectAppliedMain(source) {
  if (!source.includes(mainPointerHandler(mainMessageBinding(source)))) {
    throw new Error("Upstream changed: Tinrelay pointer handler does not use its request owner");
  }
  inspectAppliedMainBase(source);
  const helpers = mainHelperSlice(source);
  for (const contract of [
    'typeof a==="string"&&a.length>0&&typeof o==="string"&&o===a',
    'a===null&&(o===void 0||o===null)',
    "authorLabel:a",
    'return{contract:r.contract,kind:r.kind,local_id:r.local_id,local_ship:r.local_ship,sender_ship:r.sender_ship,attention_label:r.attention_label}'
  ]) {
    if (!helpers.includes(contract)) throw new Error(`Tinrelay main postcondition missing: ${contract}`);
  }
}

function inspectAppliedMainBase(source) {
  const helpers = mainHelperSlice(source);
  const mainProfile = mainProcessProfile(source);
  for (const contract of [
    `${mainProfile.childProcess}.execFile(MTKtinrelayClient,["--ship",e.local_ship,"inbox","show",e.local_id]`,
    "shell:!1",
    "timeout:8e3",
    "maxBuffer:1048576",
    "signed_transmission",
    "recipient_ship!==t.local_ship",
    "sender_ship!==t.sender_ship",
    "attention_label!==t.attention_label"
  ]) {
    if (!helpers.includes(contract)) throw new Error(`Tinrelay main base postcondition missing: ${contract}`);
  }
  if (helpers.includes("MTKtinrelayLocalShip") ||
      !helpers.includes('typeof r.local_ship!=="string"') ||
      !helpers.includes('test(r.local_ship)')) {
    throw new Error("Tinrelay main helper does not resolve ship identity from the runtime pointer");
  }
  for (const forbidden of ["execSync", "spawn(", "shell:!0", "stderr", "process.env["]) {
    if (helpers.includes(forbidden)) throw new Error(`Tinrelay main helper uses forbidden surface: ${forbidden}`);
  }
  if (count(source, "case`mtk-tinrelay-pointer-inspect`:") !== 1) {
    throw new Error("Tinrelay main message handler is not unique");
  }
}

function incomingRendererProfile(value) {
  if (value.includes(`function ${incomingBuild22943.delegation}(`) &&
      value.includes(`function ${incomingBuild22943.message}(`) &&
      (value.includes(incomingBuild22943.moduleBefore) || value.includes(incomingBuild22943.moduleAfter))) {
    return incomingBuild22943;
  }
  if (value.includes(`function ${incomingBuild11645.delegation}(`) &&
      value.includes(`function ${incomingBuild11645.message}(`) &&
      (value.includes(incomingBuild11645.moduleBefore) || value.includes(incomingBuild11645.moduleAfter))) {
    return incomingBuild11645;
  }
  if (value.includes(`function ${incomingBuild10789.delegation}(`) &&
      value.includes(`function ${incomingBuild10789.message}(`) &&
      (value.includes(incomingBuild10789.moduleBefore) || value.includes(incomingBuild10789.moduleAfter))) {
    return incomingBuild10789;
  }
  if (value.includes(`function ${incomingBuild9922.delegation}(`) &&
      value.includes(`function ${incomingBuild9922.message}(`) &&
      (value.includes(incomingBuild9922.moduleBefore) || value.includes(incomingBuild9922.moduleAfter))) {
    return incomingBuild9922;
  }
  for (const profile of [incomingBuild10954, incomingBuild9771, incomingBuild9647]) {
    if (value.includes(`function ${profile.delegation}(`) &&
        value.includes(`function ${profile.message}(`) &&
        (value.includes(profile.moduleBefore) || value.includes(profile.moduleAfter))) {
      return profile;
    }
  }
  throw new Error("Upstream changed: delegated message renderer profile is not recognized");
}

function patchRenderer(value) {
  const hostBus = resolveHostBus(value);
  const profile = incomingRendererProfile(value);
  let patched = replaceOnce(value, profile.moduleBefore, profile.moduleAfter, "delegated message module owner");
  if (profile.hostBus?.newImport) {
    const imported = uniqueMatch(patched,
      new RegExp(`import\\{(?<specifiers>[^}]+)\\}from"(?<relative>\\./${escapeRegExp(profile.hostBus.module)}[^"]+\\.js)";`, "g"),
      "Tinrelay app-shared import");
    patched = replaceOnce(patched, imported[0],
      `import{${imported.groups.specifiers},${profile.hostBus.exported} as ${hostBus}}from"${imported.groups.relative}";`,
      "Tinrelay host-bus import");
  }
  if (profile === incomingBuild22943) return patch22943Renderer(patched, hostBus, profile);

  const messageStart = patched.indexOf(`function ${profile.message}(`);
  const message = functionAt(patched, messageStart);
  const cache = new RegExp(`let t=\\(0,${escapeRegExp(profile.cache)}\\.c\\)\\((?<size>\\d+)\\)`).exec(message.text);
  if (cache == null) throw new Error("Upstream changed: delegated message cache owner is missing");
  const cacheSize = Number(cache.groups.size);
  let messageAfter = message.text.replace(cache[0], `let t=(0,${profile.cache}.c)(${cacheSize + 1})`);
  if (messageAfter.includes("paletteSourceId:MTKsourceId}=e")) {
    messageAfter = replaceOnce(
      messageAfter,
      "paletteSourceId:MTKsourceId}=e",
      "paletteSourceId:MTKsourceId,messageNode:MTKmessageNode}=e",
      "composed delegated message-node property"
    );
  } else {
    messageAfter = replaceOnce(
      messageAfter,
      "compactActions:c,onLabelClick:l}=e",
      "compactActions:c,onLabelClick:l,messageNode:MTKmessageNode}=e",
      "stock delegated message-node property"
    );
  }
  messageAfter = replaceOnce(
    messageAfter,
      `?(m=f?(0,${profile.jsx}.jsx)(${profile.messageComponent},{`,
    `||t[${cacheSize}]!==MTKmessageNode?(m=MTKmessageNode??(f?(0,${profile.jsx}.jsx)(${profile.messageComponent},{`,
    "delegated message-node branch"
  );
  messageAfter = replaceOnce(
    messageAfter,
    "):null,t[5]=u",
    `):null),t[${cacheSize}]=MTKmessageNode,t[5]=u`,
    "delegated message-node cache"
  );
  patched = patched.slice(0, message.start) + messageAfter + patched.slice(message.end);

  const delegationStart = patched.indexOf(`function ${profile.delegation}(`);
  const delegation = functionAt(patched, delegationStart);
  const delegationAfter = replaceOnce(
    delegation.text,
    `(${profile.message},{conversationId:n,label:${profile.labelVar ?? "p"},message:i,`,
    `(${profile.message},{conversationId:n,label:${profile.labelVar ?? "p"},message:i,messageNode:MTKtinrelayPointerNode(i,a),`,
    "Tinrelay pointer presentation"
  );
  patched = patched.slice(0, delegation.start) + delegationAfter + patched.slice(delegation.end);
  patched = patched.slice(0, delegation.start) + rendererHelpers(hostBus, profile) + patched.slice(delegation.start);
  patched = patchTinrelayLabelOwner(patched, profile);
  return patched;
}

function patch22943Renderer(value, hostBus, profile) {
  let patched = value;
  const start = patched.indexOf("function rx(e){");
  const message = functionAt(patched, start);
  const composedPalette = message.text.includes("compactActions:u,onLabelClick:d,paletteSourceTitle:MTKsourceTitle,paletteSourceId:MTKsourceId}=e,");
  const cache = composedPalette ? [23, 24] : [21, 22];
  let after = replaceOnce(message.text, `function rx(e){let t=(0,ix.c)(${cache[0]}),`,
    `function rx(e){let t=(0,ix.c)(${cache[0] + 2}),`, "build-22943 delegated cache size");
  after = replaceOnce(after, composedPalette
    ? "compactActions:u,onLabelClick:d,paletteSourceTitle:MTKsourceTitle,paletteSourceId:MTKsourceId}=e,"
    : "compactActions:u,onLabelClick:d}=e,",
    composedPalette
      ? "compactActions:u,onLabelClick:d,paletteSourceTitle:MTKsourceTitle,paletteSourceId:MTKsourceId,messageNode:MTKmessageNode}=e,"
      : "compactActions:u,onLabelClick:d,messageNode:MTKmessageNode}=e,", "build-22943 delegated message node");
  after = replaceOnce(after, "t[15]!==h?(y=h?(0,ax.jsx)(Pv,",
    `t[15]!==h||t[${cache[0]}]!==MTKmessageNode?(y=MTKmessageNode??(h?(0,ax.jsx)(Pv,`, "build-22943 bubble cache dependency");
  after = replaceOnce(after, "):null,t[7]=i,t[8]=f,t[9]=p,t[10]=a,t[11]=c,t[12]=l,t[13]=o,t[14]=s,t[15]=h,t[16]=y):y=t[16]",
    `):null),t[7]=i,t[8]=f,t[9]=p,t[10]=a,t[11]=c,t[12]=l,t[13]=o,t[14]=s,t[15]=h,t[${cache[0]}]=MTKmessageNode,t[16]=y):y=t[16]`, "build-22943 bubble cache storage");
  after = replaceOnce(after, "t[4]!==n||t[5]!==d?(v=d?",
    `t[4]!==n||t[5]!==d||t[${cache[1]}]!==MTKmessageNode?(v=MTKmessageNode?null:d?`, "build-22943 label cache dependency");
  after = replaceOnce(after, "t[4]=n,t[5]=d,t[6]=v):v=t[6]",
    `t[4]=n,t[5]=d,t[${cache[1]}]=MTKmessageNode,t[6]=v):v=t[6]`, "build-22943 label cache storage");
  patched = patched.slice(0, message.start) + after + patched.slice(message.end);
  const delegation = functionAt(patched, patched.indexOf("function Lw(e){"));
  const delegated = replaceOnce(delegation.text, "(rx,{conversationId:n,label:p,message:i,",
    "(rx,{conversationId:n,label:p,message:i,messageNode:MTKtinrelayPointerNode(i,a),",
    "build-22943 pointer presentation");
  patched = patched.slice(0, delegation.start) + rendererHelpers(hostBus, profile) + delegated + patched.slice(delegation.end);
  return patched;
}

function rendererHelpers(hostBus, profile = {jsx:"Tb", messageComponent:"Eg"}) {
  const jsx = profile.helperJsx ?? profile.jsx;
  return `${pointerHelpers(jsx)}${scrollHelpers()}${presentationHelpers(hostBus, jsx, profile.messageComponent)}`;
}

function pointerHelpers(jsx = "Tb") {
  return String.raw`function MTKtinrelayShip(e){return typeof e==="string"&&/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(e)}function MTKtinrelayEnvelope(e,t){if(typeof e!=="string"||e.includes("\r"))return null;let n=e.endsWith("\n")?e.slice(0,-1):e,r=n.indexOf("\n");if(r<0||n.indexOf("\n",r+1)>=0||n.slice(0,r)!==t)return null;let i;try{i=JSON.parse(n.slice(r+1))}catch{return null}return i==null||typeof i!=="object"||Array.isArray(i)?null:i}function MTKtinrelayPointerFromMessage(e){let r=MTKtinrelayEnvelope(e,"TINRELAY LOCAL POINTER");if(r==null||r.contract!=="tinrelay-local-pointer-v1"||r.kind!=="transmission"||typeof r.local_id!=="string"||!/^tr_[0-9a-f]{32}$/.test(r.local_id)||!MTKtinrelayShip(r.local_ship)||!MTKtinrelayShip(r.sender_ship)||typeof r.attention_label!=="string")return null;return{contract:r.contract,kind:r.kind,local_id:r.local_id,local_ship:r.local_ship,sender_ship:r.sender_ship,attention_label:r.attention_label}}function MTKtinrelayDeliveryFromMessage(e){let r=MTKtinrelayEnvelope(e,"TINRELAY MESSAGE DELIVERY");if(r==null||r.contract!=="tinrelay-message-delivery-v2"||r.kind!=="transmission"||typeof r.transmission_id!=="string"||!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(r.transmission_id)||!MTKtinrelayShip(r.local_ship)||!MTKtinrelayShip(r.sender_ship)||typeof r.attention_label!=="string"||r.author_label!==null&&(typeof r.author_label!=="string"||r.author_label.length===0)||typeof r.body!=="string"||!Number.isSafeInteger(r.received_at)||r.received_at<=0||r.received_at>Math.floor(Number.MAX_SAFE_INTEGER/1000))return null;return{contract:r.contract,kind:r.kind,transmission_id:r.transmission_id,local_ship:r.local_ship,receivedAtMs:r.received_at*1000,sender_ship:r.sender_ship,attention_label:r.attention_label,author_label:r.author_label,body:r.body}}function MTKtinrelayPointerNode(e,t){let n=MTKtinrelayDeliveryFromMessage(e);return n==null?MTKtinrelayPointerFromMessage(e)==null?null:(0,${jsx}.jsx)(MTKtinrelayPointerView,{pointerText:e,sentAtMs:t}):(0,${jsx}.jsx)(MTKtinrelayDeliveryView,{delivery:n,sentAtMs:Number.isSafeInteger(t)&&t>0?t:n.receivedAtMs??null})}function MTKtinrelayAddress(e,t){return(typeof e==="string"&&e.length>0?e:"")+"@"+t}`;
}

function scrollHelpers() {
  return 'function MTKtinrelayScrollBottom(e){return getComputedStyle(e).flexDirection==="column-reverse"?0:Math.max(0,e.scrollHeight-e.clientHeight)}function MTKtinrelayScrollSnapshot(){let e=[...document.querySelectorAll(".thread-scroll-container")].find(e=>e.clientHeight>0&&e.getClientRects().length>0);return e==null?null:{element:e,follow:Math.abs(e.scrollTop-MTKtinrelayScrollBottom(e))<=Math.max(1,e.clientHeight)}}function MTKtinrelayScheduleScroll(e){e?.follow===!0&&setTimeout(()=>{let t=e.element;if(!t.isConnected||t.clientHeight<=0)return;let n=MTKtinrelayScrollBottom(t);Math.abs(t.scrollTop-n)<=Math.max(1,t.clientHeight)&&t.scrollTo({behavior:"instant",top:n})},32)}';
}

function presentationHelpers(hostBus, jsx = "Tb", messageComponent = "Eg") {
  return `const MTKtinrelayHostBus=${hostBus};function MTKtinrelayEnsureStyle(){if(document.getElementById("mtk-tinrelay-signal-style"))return;let e=document.createElement("style");e.id="mtk-tinrelay-signal-style",e.textContent=${JSON.stringify(VISUAL_CSS + OUTGOING_ALIGNMENT_CSS)},document.head.appendChild(e)}function MTKtinrelayMessageView({body:e,outgoing:t,screenReaderStatus:n,sentAtMs:r}){MTKtinrelayEnsureStyle();return(0,${jsx}.jsxs)("div",{"data-mtk-tinrelay-pointer":!0,"data-mtk-tinrelay-outgoing":t||void 0,className:"mtk-tinrelay-signal w-full",children:[n==null?null:(0,${jsx}.jsx)("span",{"aria-label":n,className:"sr-only",children:n}),(0,${jsx}.jsx)(${messageComponent},{message:e,alignment:"end",sentAtMs:r,collapsedLineCount:6,compactActions:!1,cwd:null,hostId:"local"})]})}function MTKtinrelayIncomingView(e,t,n){return(0,${jsx}.jsxs)("div",{className:"flex w-full flex-col items-end justify-end gap-1",children:[(0,${jsx}.jsxs)("div",{className:"text-size-chat-sm flex items-center gap-1 px-1 py-0.5 text-codex-description",children:["📡 ",e]}),(0,${jsx}.jsx)(MTKtinrelayMessageView,{body:t,outgoing:!1,sentAtMs:n})]})}function MTKtinrelayDeliveryView({delivery:e,sentAtMs:t}){let n=MTKtinrelayAddress(e.author_label,e.sender_ship)+" → "+MTKtinrelayAddress(e.attention_label,e.local_ship);return MTKtinrelayIncomingView(n,e.body,t)}function MTKtinrelayPointerView({pointerText:e,sentAtMs:t}){let n=MTKtinrelayPointerFromMessage(e),[r,i]=MTKtinrelayReact.useState({status:"loading"}),a=MTKtinrelayReact.useRef(null),o=MTKtinrelayReact.useRef(!1),d=MTKtinrelayReact.useRef(null);MTKtinrelayReact.useEffect(()=>{let s=MTKtinrelayHostBus.subscribe("mtk-tinrelay-pointer-result",e=>{if(e?.requestId!==a.current)return;a.current=null;if(e.ok!==!0||e.transmission==null){i({status:"error",error:typeof e.error==="string"?e.error:"Tinrelay inspection failed."});return}let t=e.transmission;t.localId===n.local_id&&t.localShip===n.local_ship&&t.senderShip===n.sender_ship&&t.attentionLabel===n.attention_label&&(t.authorLabel===null||typeof t.authorLabel==="string"&&t.authorLabel.length>0)&&typeof t.body==="string"?(i({status:"ready",transmission:t}),MTKtinrelayScheduleScroll(d.current)):i({status:"error",error:"Tinrelay inspection did not match this pointer."})});if(!o.current){o.current=!0,d.current=MTKtinrelayScrollSnapshot();let c=crypto.randomUUID();a.current=c,MTKtinrelayHostBus.dispatchMessage("mtk-tinrelay-pointer-inspect",{requestId:c,pointerText:e})}return s},[n.local_id,n.local_ship,n.sender_ship,n.attention_label]);let u=r.status==="ready"?MTKtinrelayAddress(r.transmission.authorLabel,r.transmission.senderShip)+" → "+MTKtinrelayAddress(r.transmission.attentionLabel,r.transmission.localShip):"Tinrelay transmission from "+MTKtinrelayAddress(null,n.sender_ship),c=r.status==="ready"?r.transmission.body:r.status==="error"?r.error:"Inspecting…",l=r.status==="error"?"Tinrelay inspection failed":null;return l==null?MTKtinrelayIncomingView(u,c,t):(0,${jsx}.jsxs)("div",{className:"flex w-full flex-col items-end justify-end gap-1",children:[(0,${jsx}.jsxs)("div",{className:"text-size-chat-sm flex items-center gap-1 px-1 py-0.5 text-codex-description",children:["📡 ",u]}),(0,${jsx}.jsx)(MTKtinrelayMessageView,{body:c,outgoing:!1,screenReaderStatus:l,sentAtMs:t})]})}`;
}


function patchMain(value, config) {
  const profile = mainProcessProfile(value);
  const helperOwner = profile.helperOwner;
  let patched = replaceOnce(
    value,
    helperOwner,
    `${mainHelpers(config, profile.childProcess)}${helperOwner}`,
    "Tinrelay main helper owner"
  );
  patched = replaceOnce(
    patched,
    mainMessageAnchor(value),
    `${mainPointerHandler(mainMessageBinding(value))}${mainMessageAnchor(value)}`,
    "Tinrelay main message handler"
  );
  return patched;
}

function mainPointerHandler(request) {
  return `case\`mtk-tinrelay-pointer-inspect\`:{let MTKresult;try{let MTKtransmission=await MTKtinrelayInspect(${request});MTKresult={type:\`mtk-tinrelay-pointer-result\`,requestId:${request}.requestId,ok:!0,transmission:MTKtransmission}}catch(MTKerror){MTKresult={type:\`mtk-tinrelay-pointer-result\`,requestId:typeof ${request}.requestId===\`string\`?${request}.requestId:\`\`,ok:!1,error:MTKerror instanceof Error?MTKerror.message:\`Tinrelay inspection failed.\`}}this.windowManager.sendMessageToWebContents(e,MTKresult);break}`;
}

function mainHelpers(config, childProcess) {
  return String.raw`const MTKtinrelayClient=${JSON.stringify(config.client)};function MTKtinrelayMainPointer(e){if(typeof e?.requestId!=="string"||!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(e.requestId)||typeof e.pointerText!=="string"||e.pointerText.includes("\r"))throw Error("Invalid local Tinrelay pointer.");let t=e.pointerText.endsWith("\n")?e.pointerText.slice(0,-1):e.pointerText,n=t.split("\n");if(n.length!==2||n[0]!=="TINRELAY LOCAL POINTER")throw Error("Invalid local Tinrelay pointer.");let r;try{r=JSON.parse(n[1])}catch{throw Error("Invalid local Tinrelay pointer.")}if(r==null||typeof r!=="object"||Array.isArray(r)||r.contract!=="tinrelay-local-pointer-v1"||r.kind!=="transmission"||typeof r.local_id!=="string"||!/^tr_[0-9a-f]{32}$/.test(r.local_id)||typeof r.local_ship!=="string"||!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(r.local_ship)||typeof r.sender_ship!=="string"||!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(r.sender_ship)||typeof r.attention_label!=="string")throw Error("Invalid local Tinrelay pointer.");return{contract:r.contract,kind:r.kind,local_id:r.local_id,local_ship:r.local_ship,sender_ship:r.sender_ship,attention_label:r.attention_label}}function MTKtinrelayExec(e){return new Promise((t,n)=>{${childProcess}.execFile(MTKtinrelayClient,["--ship",e.local_ship,"inbox","show",e.local_id],{encoding:"utf8",maxBuffer:1048576,shell:!1,timeout:8e3,windowsHide:!0},(r,i)=>{if(r){n(Error(r.code==="ENOENT"?"Tinrelay client is unavailable.":"Tinrelay could not inspect this transmission."));return}t(i)})})}async function MTKtinrelayInspect(e){let t=MTKtinrelayMainPointer(e),n=await MTKtinrelayExec(t),r;try{r=JSON.parse(n)}catch{throw Error("Tinrelay returned an invalid inspection.")}if(r==null||typeof r!=="object"||Array.isArray(r)||r.contract!=="tinrelay-inspected-inbox-v1"||r.kind!=="transmission"||r.signed_transmission==null||typeof r.signed_transmission!=="object"||Array.isArray(r.signed_transmission))throw Error("Tinrelay inspection did not match this pointer.");let i=r.signed_transmission,a=r.author_label,o=i.from_label,s=typeof a==="string"&&a.length>0&&typeof o==="string"&&o===a||a===null&&(o===void 0||o===null);if(r.local_id!==t.local_id||r.recipient_ship!==t.local_ship||r.sender_ship!==t.sender_ship||r.attention_label!==t.attention_label||!s||r.sender_ship!==i.sender_ship||r.recipient_ship!==i.recipient_ship||r.attention_label!==i.to_label||typeof i.body!=="string")throw Error("Tinrelay inspection did not match this pointer.");return{localId:r.local_id,localShip:r.recipient_ship,senderShip:r.sender_ship,attentionLabel:r.attention_label,authorLabel:a,body:i.body}}`;
}

function mainProcessProfile(source) {
  if(source.includes('let egm=(0,ty.vB9)("electron-message-handler")')) {
    const entry=fs.readFileSync(path.join(root,".vite/build/early-bootstrap.js"),"utf8");
    if(count(source,'var rE=r(95398),rR=r(78335)')!==1||count(entry,'95398(e){"use strict";e.exports=require("node:child_process")}')!==1)throw Error("Upstream changed: build-33106 child-process binding");
    return {childProcess:"rE",helperOwner:mainLoggerOwner(source)[0]};
  }
  if(source.includes('ep=new ty.kec;ep.add(G),ep.add(ea)')) {
    const entry=fs.readFileSync(path.join(root,".vite/build/early-bootstrap.js"),"utf8");
    if(count(source,'var rA=r(95398),rE=r(78335)')!==1||count(entry,'95398(e){"use strict";e.exports=require("node:child_process")}')!==1)throw Error("Upstream changed: build-33106 child-process binding");
    return {childProcess:"rA",helperOwner:mainLoggerOwner(source)[0]};
  }
  if (isWebpackMain(source)) {
    const entry = fs.readFileSync(path.join(root, ".vite/build/early-bootstrap.js"), "utf8");
    if (count(source, 'var ty=r(50596),tv=r(95398),tb=r(78335)') !== 1 ||
        count(entry, '95398(e){"use strict";e.exports=require("node:child_process")}') !== 1) {
      throw new Error("Upstream changed: bootstrap child-process binding is unknown");
    }
    return {childProcess: "tv", helperOwner: mainLoggerOwner(source)[0]};
  }
  const child = uniqueMatch(
    source,
    /(?:let |,)(?<child>[$A-Z_a-z][$\w]*)=require\("node:child_process"\)/g,
    "Tinrelay child-process owner"
  ).groups.child;
  const helper = uniqueMatch(
    source,
    /var (?<helper>[$A-Z_a-z][$\w]*)=[$A-Z_a-z][$\w]*\.(?:i|Lt|a)\(`electron-message-handler`\)/g,
    "Tinrelay main helper owner"
  );
  return {childProcess: child, helperOwner: helper[0]};
}

function patchTinrelayLabelOwner(value, profile = incomingRendererProfile(value)) {
  const start = value.indexOf(`function ${profile.message}(`);
  const message = functionAt(value, start);
  if (message.text.includes("MTKmessageNode?null:")) return value;
  const cache = new RegExp(`let t=\\(0,${escapeRegExp(profile.cache)}\\.c\\)\\((?<size>\\d+)\\)`).exec(message.text);
  if (cache == null) throw new Error("Upstream changed: delegated message label cache owner is missing");
  const cacheSize = Number(cache.groups.size);
  let after = message.text.replace(cache[0], `let t=(0,${profile.cache}.c)(${cacheSize + 1})`);
  const labelClass = profile.labelClass ?? "text-size-chat-sm flex items-center gap-1 px-1 py-0.5 text-codex-description";
  const mergeMatch = new RegExp(`className:(?<merge>[$A-Z_a-z][$\\w]*)\\(${escapeRegExp("`" + labelClass + "`")}`).exec(message.text);
  if (mergeMatch == null) throw new Error("Upstream changed: delegated message class merge owner is missing");
  const merge = mergeMatch.groups.merge;
  const before = `t[2]!==n||t[3]!==l?(p=l?(0,${profile.jsx}.jsx)(\`button\`,{type:\`button\`,className:${merge}(\`${labelClass}\`,\`cursor-interaction rounded-md hover:text-default\`),onClick:l,children:n}):(0,${profile.jsx}.jsx)(\`div\`,{className:\`${labelClass}\`,children:n}),t[2]=n,t[3]=l,t[4]=p):p=t[4]`;
  const replacement = `t[2]!==n||t[3]!==l||t[${cacheSize}]!==MTKmessageNode?(p=MTKmessageNode?null:l?(0,${profile.jsx}.jsx)(\`button\`,{type:\`button\`,className:${merge}(\`${labelClass}\`,\`cursor-interaction rounded-md hover:text-default\`),onClick:l,children:n}):(0,${profile.jsx}.jsx)(\`div\`,{className:\`${labelClass}\`,children:n}),t[2]=n,t[3]=l,t[${cacheSize}]=MTKmessageNode,t[4]=p):p=t[4]`;
  after = replaceOnce(after, before, replacement, "Tinrelay stock delegated-label suppression");
  return value.slice(0, message.start) + after + value.slice(message.end);
}


function resolveHostBus(source) {
  const profile = incomingRendererProfile(source);
  if (profile.hostBus != null) {
    const imported = uniqueMatch(
      source,
      new RegExp(`import\\{(?<specifiers>[^}]+)\\}from"(?<relative>\\./${escapeRegExp(profile.hostBus.module)}[^"]+\\.js)";`, "g"),
      "profile host-bus import"
    );
    if (profile.hostBus.newImport) {
      const shared = fs.readFileSync(path.resolve(path.dirname(renderer), imported.groups.relative), "utf8");
      if (!shared.includes(`${profile.hostBus.internal ?? "ie"}=${profile.hostBus.constructor ?? "L"}.getInstance()`) ||
          !shared.includes(`${profile.hostBus.internal ?? "ie"} as ${profile.hostBus.exported}`)) {
        throw new Error("Upstream changed: Tinrelay host-bus singleton is missing");
      }
      const binding = `${profile.hostBus.exported} as MTKtinrelayBus`;
      if (imported.groups.specifiers.includes(binding)) return "MTKtinrelayBus";
      if (source.includes("function MTKtinrelayPointerFromMessage(")) {
        throw new Error("Tinrelay host-bus import is missing from applied renderer");
      }
      return "MTKtinrelayBus";
    }
    return uniqueMatch(
      imported.groups.specifiers,
      new RegExp(`(?:^|,)${escapeRegExp(profile.hostBus.exported)} as (?<local>[$A-Z_a-z][$\\w]*)(?=,|$)`, "g"),
      "profile host-bus binding"
    ).groups.local;
  }
  const busImports = [...source.matchAll(/import\{(?<specifiers>[^}]+)\}from"(?<relative>\.\/message-bus-[^"]+\.js)";/g)];
  if (busImports.length === 1) {
    const busSource = fs.readFileSync(path.resolve(path.dirname(renderer), busImports[0].groups.relative), "utf8");
    const singleton = uniqueMatch(busSource, /,(?<internal>[$A-Z_a-z][$\w]*)=[$A-Z_a-z][$\w]*\.getInstance\(\),/g, "message bus singleton").groups.internal;
    const exported = exportedAs(busSource, singleton);
    return uniqueMatch(
      busImports[0].groups.specifiers,
      new RegExp(`(?:^|,)${escapeRegExp(exported)} as (?<local>[$A-Z_a-z][$\\w]*)(?=,|$)`, "g"),
      "renderer message-bus import"
    ).groups.local;
  }
  const imported = uniqueMatch(
    source,
    /import\{(?<specifiers>[^}]+)\}from"(?<relative>\.\/app-initial-[^"]+\.js)";/g,
    "app-initial import"
  );
  const appInitial = fs.readFileSync(path.resolve(path.dirname(renderer), imported.groups.relative), "utf8");
  const exported = exportedAs(appInitial, appInitial.includes("function ALs(){") || appInitial.includes("function zLs(){") ? "H" : "U");
  const binding = uniqueMatch(
    imported.groups.specifiers,
    new RegExp(`(?:^|,)${escapeRegExp(exported)} as (?<local>[$A-Z_a-z][$\\w]*)(?=,|$)`, "g"),
    "renderer host-bus import"
  );
  return binding.groups.local;
}

function exportedAs(source, internal) {
  const exports = source.slice(source.lastIndexOf("export{"));
  return uniqueMatch(
    exports,
    new RegExp(`(?:^|,)${escapeRegExp(internal)} as (?<exported>[$A-Z_a-z][$\\w]*)(?=,|\\})`, "g"),
    `export for ${internal}`
  ).groups.exported;
}

function helperSlice(source) {
  const starts = [source.indexOf("function MTKtinrelayShip("),
    source.indexOf("const MTKtinrelayLocalShip=")].filter(index => index >= 0);
  const start = starts.length === 1 ? starts[0] : -1;
  const ends = [source.indexOf("function MTKtinrelayOutgoingAcceptance(", start),
    source.indexOf(`function ${incomingRendererProfile(source).delegation}(`, start)]
    .filter(index => index > start);
  const end = ends.length > 0 ? Math.min(...ends) : -1;
  if (start < 0 || end < 0) throw new Error("Tinrelay renderer helper boundary is missing");
  return source.slice(start, end);
}

function mainHelperSlice(source) {
  const start = source.indexOf("const MTKtinrelayClient=");
  const end = source.indexOf(mainProcessProfile(source).helperOwner, start);
  if (start < 0 || end < 0) throw new Error("Tinrelay main helper boundary is missing");
  return source.slice(start, end);
}

function functionAt(source, start) {
  if (start < 0) throw new Error("function owner is missing");
  const open = functionBodyStart(source, start);
  let depth = 0;
  let quote = null;
  let escaped = false;
  for (let index = open; index < source.length; index += 1) {
    const char = source[index];
    if (quote != null) {
      if (escaped) escaped = false;
      else if (char === "\\") escaped = true;
      else if (char === quote) quote = null;
      continue;
    }
    if (char === "`" || char === '"' || char === "'") {
      quote = char;
      continue;
    }
    if (char === "{") depth += 1;
    else if (char === "}" && --depth === 0) {
      return { start, end: index + 1, text: source.slice(start, index + 1) };
    }
  }
  throw new Error("unterminated function owner");
}

function functionBodyStart(source, start) {
  const parameters = source.indexOf("(", start);
  if (parameters < 0) throw new Error("function parameters are missing");
  let depth = 0;
  let quote = null;
  let escaped = false;
  for (let index = parameters; index < source.length; index += 1) {
    const char = source[index];
    if (quote != null) {
      if (escaped) escaped = false;
      else if (char === "\\") escaped = true;
      else if (char === quote) quote = null;
      continue;
    }
    if (char === "`" || char === '"' || char === "'") quote = char;
    else if (char === "(") depth += 1;
    else if (char === ")" && --depth === 0) {
      const body = source.indexOf("{", index + 1);
      if (body < 0) throw new Error("function body is missing");
      return body;
    }
  }
  throw new Error("unterminated function parameters");
}

function uniqueFile(pattern, directory = assets) {
  if (!fs.existsSync(directory) || !fs.statSync(directory).isDirectory()) {
    throw new Error(`missing extracted directory: ${directory}`);
  }
  const found = fs.readdirSync(directory).filter(name => pattern.test(name));
  if (found.length !== 1) throw new Error(`expected one ${pattern}, found ${found.length}`);
  return path.join(directory, found[0]);
}

function replaceOnce(value, before, after, label) {
  const first = value.indexOf(before);
  if (first < 0 || value.indexOf(before, first + before.length) >= 0) {
    throw new Error(`Upstream changed: ${label} is not unique`);
  }
  return value.slice(0, first) + after + value.slice(first + before.length);
}

function uniqueMatch(value, pattern, label) {
  const matches = [...value.matchAll(pattern)];
  if (matches.length !== 1) throw new Error(`Upstream changed: ${label} matches ${matches.length}`);
  return matches[0];
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function count(value, needle) {
  return value.split(needle).length - 1;
}

function readOption(name) {
  const index = process.argv.indexOf(name, 4);
  if (index < 0) return null;
  if (index !== process.argv.length - 2 || !process.argv[index + 1]) {
    throw new Error(`usage: ${name} must be followed by one value`);
  }
  return path.resolve(process.argv[index + 1]);
}

function configuredTinrelay() {
  if (configPath == null) throw new Error("tinrelay-pointer-presentation apply requires --config TOOLKIT_CONFIG");
  let config;
  try {
    config = JSON.parse(fs.readFileSync(configPath, "utf8"));
  } catch (error) {
    throw new Error(`Cannot read toolkit config: ${error.message}`);
  }
  if (config == null || typeof config !== "object" || Array.isArray(config)) {
    throw new Error("Toolkit config must be a JSON object");
  }
  const tinrelay = config.tinrelay;
  if (tinrelay == null || typeof tinrelay !== "object" || Array.isArray(tinrelay) ||
      Object.keys(tinrelay).some(key => key !== "client")) {
    throw new Error("Toolkit config tinrelay must contain only client");
  }
  const client = tinrelay.client;
  if (typeof client !== "string" || !path.isAbsolute(client) || path.parse(client).root === path.resolve(client)) {
    throw new Error("Toolkit config tinrelay.client must be an absolute non-root path");
  }
  return {client: path.resolve(client)};
}

function installedConfiguration() {
  const literal = '"(?:\\\\.|[^"\\\\])*"';
  const match = uniqueMatch(
    mainSource,
    new RegExp(`const MTKtinrelayClient=(?<client>${literal});function MTKtinrelayMainPointer\\(`, "g"),
    "installed Tinrelay configuration"
  ).groups;
  const client = JSON.parse(match.client);
  if (!path.isAbsolute(client)) throw new Error("Upstream changed: installed Tinrelay client is not absolute");
  return {client};
}

function moduleSyntaxCheck(file) {
  const result = spawnSync(process.execPath, ["--input-type=module", "--check"], {
    encoding: "utf8",
    input: fs.readFileSync(file),
    maxBuffer: 64 * 1024 * 1024
  });
  if (result.status !== 0) {
    const output = result.stderr || result.stdout;
    const summary = output.match(/SyntaxError:[^\n]*/)?.[0] ?? output.trim().slice(-1000);
    throw new Error(`module syntax check failed for ${path.relative(root, file)}: ${summary}`);
  }
}
