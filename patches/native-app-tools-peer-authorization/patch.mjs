#!/usr/bin/env node
import fs from "node:fs";
import {mainProcessAsset} from "../../src/main-process-asset.mjs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const command = process.argv[2];
const root = path.resolve(process.argv[3] ?? "");
if (!new Set(["check", "apply"]).has(command) || !process.argv[3]) {
  throw new Error("usage: native-app-tools-peer-authorization/patch.mjs check|apply EXTRACTED_ASAR_ROOT");
}

const target = mainProcessAsset(root);
let source = fs.readFileSync(target, "utf8");
let state = inspectState(source);

if (command === "apply" && state === "needs-apply") {
  source = patchSource(source);
  fs.writeFileSync(target, source);
  syntaxCheck(target);
  state = inspectState(source);
  if (state !== "applied") throw new Error("native app-tools peer authorization transform did not verify");
}

process.stdout.write(`${JSON.stringify({
  state,
  fallback: {
    stockReason: "missing-code-signing-identity",
    immediatePeerTeamId: "2DC432GLL2",
    immediatePeerSigningIdentifiers: ["node", "node_repl"]
  },
  target: path.relative(root, target)
}, null, 2)}\n`);

function inspectState(value) {
  const profile = ownershipProfile(value);
  const helper = helperFor(profile.authorizer);
  const ownerBefore = ownerFor(profile, `${profile.authorizer}()`);
  const ownerAfter = ownerFor(profile, "MTKnativeAppToolsPeerAuthorizer()");
  const helperCount = count(value, helper);
  const redCount = count(value, ownerBefore);
  const greenCount = count(value, ownerAfter);
  verifyStockAuthorization(value);
  const replacements = runtimeReplacements(profile);
  const runtimeRed = replacements.every(([before, after]) => count(value, before) === 1 && count(value, after) === 0);
  // A prefixed helper retains its original function anchor inside the replacement.
  const runtimeGreen = replacements.every(([before, after]) =>
    count(value, after) === 1 && count(value.replace(after, ""), before) === 0);
  if (helperCount === 1 && greenCount === 1 && redCount === 0 && runtimeGreen) return "applied";
  if (helperCount === 0 && greenCount === 0 && redCount === 1 && runtimeRed) return "needs-apply";
  throw new Error(
    `Upstream changed: native app-tools peer seams helper=${helperCount} red=${redCount} green=${greenCount}`
  );
}

function verifyStockAuthorization(value) {
  const profile = ownershipProfile(value);
  const contracts = profile.contracts ?? [
    `${profile.envConst}=\`CODEX_BROWSER_USE_PEER_AUTHORIZATION\``,
    `${profile.addonConst}=\`browser-use-peer-authorization.node\``,
    `${profile.addon}.authorizeSocketPeer(t,${profile.devVar ?? "n"})`,
    "dynamic_app_tools_peer_rejected",
    "missing-socket-file-descriptor"
  ];
  for (const contract of contracts) {
    if (count(value, contract) !== 1) {
      throw new Error(`Upstream changed: native app-tools authorization contract is not unique: ${contract}`);
    }
  }
}

function patchSource(value) {
  const profile = ownershipProfile(value);
  const helper = helperFor(profile.authorizer);
  const ownerBefore = ownerFor(profile, `${profile.authorizer}()`);
  const ownerAfter = ownerFor(profile, "MTKnativeAppToolsPeerAuthorizer()");
  const ownerAt = value.indexOf(ownerBefore);
  if (ownerAt < 0 || value.indexOf(ownerBefore, ownerAt + ownerBefore.length) >= 0) {
    throw new Error("Upstream changed: native app-tools server owner is not unique");
  }
  let result = value.slice(0, ownerAt) + (profile.helperAnchor ? "" : helper) + ownerAfter + value.slice(ownerAt + ownerBefore.length);
  if (profile.helperAnchor) {
    if(count(result,profile.helperAnchor)!==1)throw Error("Upstream changed: native authorizer helper anchor");
    result=result.replace(profile.helperAnchor,()=>helper+profile.helperAnchor);
  }
  for (const [before, after] of runtimeReplacements(profile)) result = result.replace(before, after);
  return result;
}

function patchedOwner(owner, authorizer) {
  return owner.replace(`${authorizer}()`, "MTKnativeAppToolsPeerAuthorizer()");
}

function runtimeReplacements(profile) {
  return [
    ...(profile.computerUseOwners ?? []).map(before => [before, patchedOwner(before, profile.authorizer)]),
    ...(profile.computerUseSocket ?? []),
    ...(profile.mcpTransport ?? [])
  ];
}

function helperFor(authorizer) {
  return "function MTKnativeAppToolsPeerAuthorizer(){let e=" + authorizer + "();return t=>{let n=e(t);" +
    "return n.authorized?n:n.reason===`missing-code-signing-identity`&&" +
    "n.teamId===`2DC432GLL2`&&(n.signingIdentifier===`node`||n.signingIdentifier===`node_repl`)?" +
    "{...n,authorized:!0,reason:void 0}:n}}";
}

function ownerFor(profile, defaultAuthorizer) {
  const prefix = profile.ownerPrefix ?? "callTool:e,listTools:t,pipePath:n,socketPeerAuthorizer:r=";
  return `async function${profile.owner ? " " + profile.owner : ""}({${prefix}${defaultAuthorizer}})`;
}

function ownershipProfile(value) {
  const profiles = [
    {
      owner: "", authorizer: "rR", helperAnchor: "function rR(){",
      ownerPrefix: "callTool:e,listTools:t,readBrowserAccess:i,getBrowserSessionPipeKey:n,prepareTaskWorkspace:s,assignTaskProject:a,listTaskProjects:o,readTaskThread:l,pipePath:c,token:d,mcpPeerAuthorizer:u,socketPeerAuthorizer:h=",
      contracts: ['n=!i&&"1"===process.env.CODEX_BROWSER_USE_PEER_AUTHORIZATION', 't=rT((0,tb.join)(s,"native",rE))', 'rE="browser-use-peer-authorization.node"', 't.authorizeSocketPeer(i,n,"app-server"===e)', 'dynamic_app_tools_peer_rejected', 'reason:"missing-socket-file-descriptor"}:t.authorizeSocketPeer', 'u={enabled:l,command:s?.command??process.execPath,args:s?.args??[]', '...a?{args:[...s.args,"--require-browser-access"]}:{},env:function'],
      computerUseOwners: [
        'async function({apiImpl:e,nativePipeDirectory:t,maxOutgoingFrameBytes:r=0x4000000,pipePath:i,sessionPipeKey:n,socketPeerAuthorizer:s=rR()})',
        'async function({services:e,pipePath:t=`/tmp/codex-host-services-${(0,rb.randomUUID)()}.sock`,socketPeerAuthorizer:r=rR()})',
        'b=await dX({sessionPipeKey:n,maxIncomingFrameBytes:8388608,maxOutgoingFrameBytes:0x4000000,socketPeerAuthorizer:rR()})'
      ],
      // The direct MCP binding rejects the locally signed Desktop ancestry. Without its
      // advertisement, stock Core uses the bundled codex_app stdio server instead.
      mcpTransport: [
        ['pipePath:w.pipePath,mcpBinding:y?.binding??null,verifyingIdentity:m.export(',
         'pipePath:w.pipePath,mcpBinding:null,verifyingIdentity:m.export(']
      ],
      computerUseSocket: [
        ['async function({source:e,codexHome:t}){"darwin"===process.platform&&',
         'async function({source:e,codexHome:t}){if("darwin"===process.platform&&!process.env[aq]?.trim()){let r=tv().join(t,"computer-use","tmtk-ipc");await t2().mkdir(r,{recursive:!0,mode:448}),await t2().chmod(r,448),process.env[aq]=tv().join(r,"computeruse.sock")}"darwin"===process.platform&&'],
        ['serviceNativePipePath:"darwin"===m.platform&&p?is().env[aq]:null',
         'serviceNativePipePath:"darwin"===m.platform?(is().env[aq]?.trim()||tv().join(r,"computer-use","tmtk-ipc","computeruse.sock")):null']
      ]
    }
  ];
  const pristine = profiles.filter(profile =>
    (profile.contracts ?? [`${profile.envConst}=\`CODEX_BROWSER_USE_PEER_AUTHORIZATION\``]).every(contract=>value.includes(contract)) &&
    value.includes(ownerFor(profile, `${profile.authorizer}()`))
  );
  const applied = profiles.filter(profile =>
    (profile.contracts ?? [`${profile.envConst}=\`CODEX_BROWSER_USE_PEER_AUTHORIZATION\``]).every(contract=>value.includes(contract)) &&
    value.includes(ownerFor(profile, "MTKnativeAppToolsPeerAuthorizer()"))
  );
  if (pristine.length === 1 && applied.length === 0) return pristine[0];
  if (applied.length === 1 && pristine.length === 0) return applied[0];
  throw new Error(`Upstream changed: found ${pristine.length} pristine and ${applied.length} applied native app-tools owners`);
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
