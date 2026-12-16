#!/usr/bin/env node
import fs from "node:fs";
import {mainProcessAsset} from "../../src/main-process-asset.mjs";
import path from "node:path";
import { spawnSync } from "node:child_process";

import {readRendererModule} from "../../src/renderer-module.mjs";

const command = process.argv[2];
const root = path.resolve(process.argv[3] ?? "");
if (!new Set(["check", "apply"]).has(command) || !process.argv[3]) {
  throw new Error("usage: safe-start-readiness/patch.mjs check|apply EXTRACTED_ASAR_ROOT");
}

const mainTarget = mainProcessAsset(root);
let mainSource = fs.readFileSync(mainTarget, "utf8");
const current42895 = mainSource.includes('ey=new tT.k;ey.add(ee),ey.add(eu)');
const rendererTarget = current42895 ? path.join(root,"webview/assets/async/832345.d5b6982085.js") : uniqueAsset(path.join(root, "webview/assets"), /^app-initial-.*\.js$/);
const rendererSource = current42895 ? readRendererModule({file:rendererTarget,id:"n0Tf",parameters:["e","t","n"]}) : fs.readFileSync(rendererTarget, "utf8");
let state = inspectState(mainSource, rendererSource);

if (command === "apply" && state === "needs-apply") {
  mainSource = patchMain(mainSource, rendererSource);
  fs.writeFileSync(mainTarget, mainSource);
  syntaxCheck(mainTarget);
  state = inspectState(mainSource, rendererSource);
  if (state !== "applied") throw new Error("safe-start readiness transform did not verify");
}

process.stdout.write(`${JSON.stringify({
  state,
  markerEnvironment: "CODEX_ELECTRON_DEV_RELAUNCH_MARKER_PATH",
  readinessMessage: "ready",
  targets: [mainTarget].map(target => path.relative(root, target))
}, null, 2)}\n`);

function inspectState(mainValue, rendererValue) {
  verifyStockContracts(mainValue, rendererValue);
  const profile = safeStartProfile(mainValue, rendererValue);
  return mainValue.includes(profile.applied)
    ? "applied"
    : "needs-apply";
}

function verifyStockContracts(mainValue, rendererValue) {
  const profile = safeStartProfile(mainValue, rendererValue);
  const contractFamilies = profile.webpackBootstrap ? [
    ["bootstrap writer import", ['dp=r(33136)']]
  ] : [
    ["relaunch marker environment", [`${profile.marker}=\`CODEX_ELECTRON_DEV_RELAUNCH_MARKER_PATH\``]],
    ["development relaunch writer", [`function ${profile.writer}(`]]
  ];
  for (const [label, variants] of contractFamilies) {
    if (variants.reduce((total, contract) => total + count(mainValue, contract), 0) !== 1) {
      throw new Error(`Upstream changed: safe-start ${label} is not unique`);
    }
  }
  if (count(mainValue, profile.applied) !== 1 && count(mainValue, profile.before) !== 1) {
    throw new Error("Upstream changed: safe-start renderer ready handler is not unique");
  }
  if (count(rendererValue, profile.rendererReady) !== 1) {
    throw new Error("Upstream changed: safe-start renderer readiness contract is not recognized");
  }
}

function patchMain(value, rendererValue) {
  const profile = safeStartProfile(value, rendererValue);
  return replaceOnce(
    value,
    profile.before,
    profile.applied,
    "stock renderer readiness message"
  );
}

function safeStartProfile(value, rendererValue) {
  if (current42895) {
    const bootstrap=fs.readFileSync(path.join(root,".vite/build/early-bootstrap-868-c90de5b8059c0e09.js"),"utf8");
    for(const contract of ['33136(e,t,r){"use strict"','l:function({browserBackgroundNetworkingDisabled:e=process.argv.some(e=>e.split("=",1)[0]===`--${a.w}`),markerPath:t=process.env.CODEX_ELECTRON_DEV_RELAUNCH_MARKER_PATH?.trim(),writeMarker:r=', 'r.d(t,{},{$:function({app:e,parentPid:t=o(process.env[s]),webviewPid:']) {
      if(count(bootstrap,contract)!==1)throw Error("Upstream changed: build-42895 relaunch writer");
    }
    for(const contract of ['c=n("GaA7")','[startup][renderer] app routes mounted after','c.appServices.rendererLifecycle?.ready()']) {
      if(count(rendererValue,contract)!==1)throw Error("Upstream changed: build-42895 primary renderer readiness");
    }
    const marker='"CODEX_ELECTRON_DEV_RELAUNCH_MARKER_PATH"',writer='dp.l',action=readinessAction(marker,writer);
    return {marker,writer,webpackBootstrap:true,
      before:'rendererReady(e){this.windowManager.markWebContentsReady(e),',
      applied:'rendererReady(e){this.windowManager.getRendererWindowLogFields(e).rendererWindowAppearance===`primary`&&'+action+',this.windowManager.markWebContentsReady(e),',
      rendererReady:'c.appServices.rendererLifecycle?.ready()'};
  }

  const markers = [...value.matchAll(/\b([A-Za-z_$][\w$]*)=`CODEX_ELECTRON_DEV_RELAUNCH_MARKER_PATH`/g)]
    .map(match => match[1]);
  if (markers.length !== 1) {
    throw new Error("Upstream changed: safe-start relaunch marker environment is not unique");
  }
  const [marker] = markers;
  const match = [...value.matchAll(new RegExp(
    `function (?<writer>[$A-Z_a-z][$\\w]*)\\(\\{markerPath:e=process\\.env\\[${marker}\\]\\?\\.trim\\(\\),writeMarker:t=`, "g"
  ))];
  if (marker === "fae" && value.includes(
    "function Bd({browserBackgroundNetworkingDisabled:e=process.argv.some(e=>e.split(`=`,1)[0]===`--${l.n}`)," +
    "markerPath:t=process.env[fae]?.trim(),writeMarker:n="
  )) match.push({groups: {writer: "Bd"}});
  if (match.length !== 1) throw new Error("Upstream changed: safe-start relaunch writer is not unique");
  const writer = match[0].groups.writer;
  const action = readinessAction(marker, writer);
  const profiles = [
    {
      marker: "vae",
      before: "if(!N(t))return;",
      applied: `if(!N(t))return;s.type===\`ready\`&&${action};`,
      rendererReady: "g.dispatchMessage(`ready`,{persistedStateResponsePriority:R9?`critical`:void 0})"
    },
    {
      marker: "ece",
      before: "case`ready`:{this.windowManager.markWebContentsReady(e),",
      applied: `case\`ready\`:{this.windowManager.getRendererWindowLogFields(e).rendererWindowAppearance===\`primary\`&&${action};this.windowManager.markWebContentsReady(e),`,
      rendererReady: "Dr.dispatchMessage(`ready`,{persistedStateResponsePriority:B9?`critical`:void 0})"
    },
    {
      marker: "xse",
      before: "case`ready`:{this.windowManager.markWebContentsReady(e),",
      applied: `case\`ready\`:{this.windowManager.getRendererWindowLogFields(e).rendererWindowAppearance===\`primary\`&&${action};this.windowManager.markWebContentsReady(e),`,
      rendererReady: "qn.dispatchMessage(`ready`,{persistedStateResponsePriority:V9?`critical`:void 0})"
    },
    {
      marker: "Woe",
      before: "case`ready`:{this.windowManager.markWebContentsReady(e),",
      applied: `case\`ready\`:{this.windowManager.getRendererWindowLogFields(e).rendererWindowAppearance===\`primary\`&&${action};this.windowManager.markWebContentsReady(e),`,
      rendererReady: "Jn.dispatchMessage(`ready`,{persistedStateResponsePriority:R9?`critical`:void 0})"
    },
    {
      marker: "Woe",
      before: "case`ready`:{this.windowManager.markWebContentsReady(e),",
      applied: `case\`ready\`:{this.windowManager.getRendererWindowLogFields(e).rendererWindowAppearance===\`primary\`&&${action};this.windowManager.markWebContentsReady(e),`,
      rendererReady: "ur.dispatchMessage(`ready`,{persistedStateResponsePriority:R9?`critical`:void 0})"
    },
    {
      marker: "yse",
      before: "case`ready`:{t.initializationOnly||(this.windowManager.markWebContentsReady(e),",
      applied: `case\`ready\`:{t.initializationOnly||(this.windowManager.getRendererWindowLogFields(e).rendererWindowAppearance===\`primary\`&&${action},this.windowManager.markWebContentsReady(e),`,
      rendererReady: "aa.dispatchMessage(`ready`,{persistedStateResponsePriority:reo?`critical`:void 0})"
    },
    {
      marker: "fae",
      before: "case`ready`:{t.initializationOnly||(this.windowManager.markWebContentsReady(e),",
      applied: `case\`ready\`:{t.initializationOnly||(this.windowManager.getRendererWindowLogFields(e).rendererWindowAppearance===\`primary\`&&${action},this.windowManager.markWebContentsReady(e),`,
      rendererReady: "mh.dispatchMessage(`ready`,{persistedStateResponsePriority:fgc?`critical`:void 0})"
    }
  ].filter(profile => {
    if (profile.marker !== marker || !rendererValue.includes(profile.rendererReady)) return false;
    const appliedCount = count(value, profile.applied);
    return appliedCount === 1 || appliedCount === 0 && count(value, profile.before) === 1;
  });
  if (profiles.length !== 1) {
    throw new Error("Upstream changed: safe-start renderer ready handler is not unique");
  }
  return {marker, writer, ...profiles[0]};
}

function readinessAction(marker, writer) {
  return "(()=>{" +
    "let e=process.argv.filter(e=>e.startsWith(`--tmtk-safe-start-marker=`));" +
    "if(e.length===1){let t=Buffer.from(e[0].slice(`--tmtk-safe-start-marker=`.length)," +
    "`base64url`).toString(`utf8`),r=(process.env.USERPROFILE+" +
    "`\\\\.codex\\\\tmtk-rescue\\\\`).toLowerCase(),i=t.toLowerCase()," +
    "n=i.slice(r.length).split(`\\\\`);" +
    `i.startsWith(r)&&n.length===2&&/^[0-9a-z-]+$/.test(n[0])&&` +
    `n[1]===\`renderer.ready\`&&(process.env[${marker}]=t)}` +
    `${writer}()})()`;
}

function uniqueAsset(directory, pattern) {
  if (!fs.existsSync(directory) || !fs.statSync(directory).isDirectory()) {
    throw new Error(`Missing extracted asset directory: ${directory}`);
  }
  const matches = fs.readdirSync(directory).filter(name => pattern.test(name));
  if (matches.length !== 1) throw new Error(`Upstream changed: found ${matches.length} assets matching ${pattern}`);
  return path.join(directory, matches[0]);
}

function replaceOnce(value, before, after, label) {
  if (count(value, before) !== 1) throw new Error(`Upstream changed: ${label} is not unique`);
  return value.replace(before, after);
}

function count(value, needle) {
  return value.split(needle).length - 1;
}

function syntaxCheck(file) {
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
