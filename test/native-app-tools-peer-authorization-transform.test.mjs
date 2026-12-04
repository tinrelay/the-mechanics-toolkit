#!/usr/bin/env node
import assert from "node:assert/strict";
import {parse} from "acorn";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const repository = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const toolkit = path.join(repository, "bin/toolkit.mjs");
const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "mechanics-toolkit-native-peer-test-"));

try {
  const latestRoot = path.join(scratch, "browser-parent");
  const latestBuild = path.join(latestRoot, ".vite/build");
  fs.mkdirSync(latestBuild, {recursive: true});
  const latestTarget = path.join(latestBuild, "main-fixture.js");
  fs.writeFileSync(latestTarget, [
    'function c5(){let n=!r&&"1"===process.env.CODEX_BROWSER_USE_PEER_AUTHORIZATION;let e=c4((0,to.join)(i,"native","browser-use-peer-authorization.node"));return s=>e.authorizeSocketPeer(s,n)}',
    'const server=async function({callTool:e,listTools:t,readBrowserAccess:r,prepareTaskWorkspace:n,assignTaskProject:i,listTaskProjects:s,readTaskThread:a,pipePath:o,socketPeerAuthorizer:l=c5()}){};',
    'const browser=async function({apiImpl:e,nativePipeDirectory:t,maxOutgoingFrameBytes:r=0x4000000,pipePath:n,socketPeerAuthorizer:i=c5()}){};',
    'const services=async function({services:e,pipePath:t=`/tmp/codex-host-services-${(0,rR.randomUUID)()}.sock`,socketPeerAuthorizer:r=c5()}){};',
    'async function apps(){let y=await cJ({maxIncomingFrameBytes:8388608,maxOutgoingFrameBytes:0x4000000,socketPeerAuthorizer:c5()});}',
    'const setup=async function({source:e,codexHome:t}){if("darwin"!==process.platform||!e)return;};',
    'const forwarding={serviceNativePipePath:"darwin"===p.platform&&h?tq().env[s0]:null};',
    'const reasons=["dynamic_app_tools_peer_rejected","missing-socket-file-descriptor"];',
    'function s9({nodeRepl:s,sharedPlugin:a=!1}){let l=true,u={enabled:l,command:s?.command??process.execPath,args:s?.args??[]};return{...u,...a?{args:[...s.args,"--require-browser-access"]}:{},env:function(){return{}}()}}'
  ].join(""));
  assert.equal(runToolkit("check", latestRoot).state, "needs-apply");
  assert.equal(runToolkit("apply", latestRoot).state, "applied");
  const latestOnce = fs.readFileSync(latestTarget);
  assert.ok(latestOnce.toString().includes('command:s?.command??process.execPath,args:s?.args??[]'));
  assert.equal(runToolkit("apply", latestRoot).state, "applied");
  assert.deepEqual(fs.readFileSync(latestTarget), latestOnce);
  const patched = latestOnce.toString();
  const helper = parse(patched,{ecmaVersion:"latest",sourceType:"module"}).body.find(node =>
    node.type === "FunctionDeclaration" && node.id.name === "MTKnativeAppToolsPeerAuthorizer");
  assert.ok(helper, "the retained native authorizer is executable");
  const load = Function("c5", patched.slice(helper.start,helper.end) + ";return MTKnativeAppToolsPeerAuthorizer");
  for (const [result, expected] of [
    [{authorized:true,teamId:"OTHERTEAM1",signingIdentifier:"anything"},true],
    [{authorized:false,reason:"missing-code-signing-identity",teamId:"2DC432GLL2",signingIdentifier:"node"},true],
    [{authorized:false,reason:"missing-code-signing-identity",teamId:"2DC432GLL2",signingIdentifier:"node_repl"},true],
    [{authorized:false,reason:"missing-code-signing-identity",teamId:"OTHERTEAM1",signingIdentifier:"node"},false],
    [{authorized:false,reason:"untrusted-process-ancestry",teamId:"2DC432GLL2",signingIdentifier:"node"},false],
    [{authorized:false,reason:"missing-code-signing-identity",teamId:"2DC432GLL2",signingIdentifier:"codex"},false]
  ]) assert.equal(load(() => () => result)()({}).authorized, expected, "the exact fallback preserves stock peer decisions");
  process.stdout.write("native app-tools peer authorization transform probe passed\n");
} finally {
  fs.rmSync(scratch, {recursive: true, force: true});
}

function runToolkit(action, extracted) {
  const result = spawnSync(
    process.execPath,
    [toolkit, "patch", "native-app-tools-peer-authorization", action, extracted],
    {encoding: "utf8"}
  );
  assert.equal(result.status, 0, result.stderr || result.stdout);
  return JSON.parse(result.stdout);
}
