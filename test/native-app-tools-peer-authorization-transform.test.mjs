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
    'const modules={38058(e,t,r){"use strict";r.d(t,{v:()=>g,z:()=>m,l:()=>y});function m(){return("darwin"===process.platform?w("browser-use"):null)}function w(e){let n=false,i=!n&&"1"===process.env.CODEX_BROWSER_USE_PEER_AUTHORIZATION;let h="browser-use-peer-authorization.node",t=f((0,a.join)(s,"native",h));return r=>{let n=1;return null==n?{reason:"missing-socket-file-descriptor"}:t.authorizeSocketPeer(n,i,"app-server"===e)}}}};var o0=r(38058);let o1=tN.v("local-plugin-mcp");',
    'const server=async function({callTool:e,listTools:t,readBrowserAccess:n,getBrowserSessionPipeKey:i,prepareTaskWorkspace:s,assignTaskProject:a,listTaskProjects:o,readTaskThread:l,token:c,mcpPeerAuthorizer:u,socketPeerAuthorizer:d=o0.z()}){};',
    'function appToolsTransport(g,w,p){return{pipePath:g.pipePath,mcpBinding:w?.binding??null,verifyingIdentity:p.export({type:"spki",format:"der"}).toString("base64")}}',
    'const browser=async function({apiImpl:e,sessionPipeKey:t}){let r,n=o0.z();};',
    'const services=async function({services:e,pipePath:t=mD.v(),socketPeerAuthorizer:r=o0.z()}){};',
    'async function apps(){let b=await pC({sessionPipeKey:i,maxIncomingFrameBytes:8388608,maxOutgoingFrameBytes:0x4000000,socketPeerAuthorizer:o0.z()});}',
    'async function g({source:e,codexHome:t}){"darwin"===process.platform&&e;};',
    'var p=r(51104),f=r(11978);const forwarding={serviceNativePipePath:"darwin"===E.platform&&x?s().env[p.J]:null};',
    'const reasons=["dynamic_app_tools_peer_rejected"];',
    'function k({nodeRepl:a,sharedPlugin:d=!1}){let p=true,w={enabled:p,command:a?.command??process.execPath,args:a?.args??[]};return{...w,...d?{args:[...a.args,"--require-browser-access"]}:{},env:function(){return{}}()}}'
  ].join(""));
  assert.equal(runToolkit("check", latestRoot).state, "needs-apply");
  assert.equal(runToolkit("apply", latestRoot).state, "applied");
  const latestOnce = fs.readFileSync(latestTarget);
  assert.ok(latestOnce.toString().includes('command:a?.command??process.execPath,args:a?.args??[]'));
  assert.equal(runToolkit("apply", latestRoot).state, "applied");
  assert.deepEqual(fs.readFileSync(latestTarget), latestOnce);
  const patched = latestOnce.toString();
  const transportNode = parse(patched,{ecmaVersion:"latest",sourceType:"module"}).body.find(node =>
    node.type === "FunctionDeclaration" && node.id.name === "appToolsTransport");
  const makeTransport = Function(patched.slice(transportNode.start,transportNode.end) + ";return appToolsTransport")();
  const transport = makeTransport({pipePath:"/private/native.sock"},{binding:{id:"app-tools-v1"}},{export(){return Buffer.from("identity")}});
  assert.equal(transport.mcpBinding,null,"native app tools use the bundled stdio server without advertising the incompatible direct binding");
  assert.equal(transport.pipePath,"/private/native.sock");
  assert.equal(transport.verifyingIdentity,Buffer.from("identity").toString("base64"));
  const helper = parse(patched,{ecmaVersion:"latest",sourceType:"module"}).body.find(node =>
    node.type === "FunctionDeclaration" && node.id.name === "MTKnativeAppToolsPeerAuthorizer");
  assert.ok(helper, "the retained native authorizer is executable");
  const load = Function("o0", patched.slice(helper.start,helper.end) + ";return MTKnativeAppToolsPeerAuthorizer");
  for (const [result, expected] of [
    [{authorized:true,teamId:"OTHERTEAM1",signingIdentifier:"anything"},true],
    [{authorized:false,reason:"missing-code-signing-identity",teamId:"2DC432GLL2",signingIdentifier:"node"},true],
    [{authorized:false,reason:"missing-code-signing-identity",teamId:"2DC432GLL2",signingIdentifier:"node_repl"},true],
    [{authorized:false,reason:"missing-code-signing-identity",teamId:"OTHERTEAM1",signingIdentifier:"node"},false],
    [{authorized:false,reason:"untrusted-process-ancestry",teamId:"2DC432GLL2",signingIdentifier:"node"},false],
    [{authorized:false,reason:"missing-code-signing-identity",teamId:"2DC432GLL2",signingIdentifier:"codex"},false]
  ]) assert.equal(load({z:() => () => result})()({}).authorized, expected, "the exact fallback preserves stock peer decisions");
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
