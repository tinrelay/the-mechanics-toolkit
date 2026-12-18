#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import {spawnSync} from "node:child_process";
import {helperState, imageHash, repairHelper} from "./transform.mjs";
import {persistentComputerUseSigningIdentity, signingRequirement, validateMainAppSigningRequirement} from "../../src/platforms/macos-computer-use.mjs";
import {equalRecords, treeSnapshot} from "../../src/stage-patch-fleet.mjs";
import {sha256File} from "../../src/app-bundle.mjs";

const [command, root, flag, configFile] = process.argv.slice(2);
if (!["check", "apply"].includes(command) || !root || flag !== "--config" || !configFile) {
  throw new Error("usage: macos-computer-use-service/patch.mjs check|apply STAGED_APP --config TOOLKIT_CONFIG");
}
if (process.platform !== "darwin") throw new Error("Computer Use service repair requires macOS");
const config = JSON.parse(fs.readFileSync(configFile, "utf8"));
const identity = persistentComputerUseSigningIdentity(config.signingIdentity);
const relative = "Contents/Resources/cua_node/lib/node_modules/@oai/sky/Codex Computer Use.app";
const helper = path.join(path.resolve(root), relative);
const executable = path.join(helper, "Contents/MacOS/SkyComputerUseService");
const preserve = config.preserveInstalledComputerUse === true;
const installedApp = "/Applications/ChatGPT.app";
const installed = path.join(installedApp, relative);
const bytes = fs.readFileSync(executable);
let state = preserve ? preserveState(bytes) : helperState(bytes);
if (command === "apply" && state === "needs-apply" && preserve) {
  // Only the unsigned, disposable staging copy may receive a complete signed bundle.
  const resolved = fs.realpathSync(helper);
  if (resolved !== path.join(fs.realpathSync(root), relative) || resolved.startsWith("/Applications/") ||
      fs.existsSync(path.join(root, "Contents/_CodeSignature/CodeResources"))) {
    throw new Error("Computer Use preservation requires an unsigned staging destination outside Applications");
  }
  const scratch = fs.mkdtempSync(path.join(path.dirname(helper), ".preserve-"));
  try {
    const copy = path.join(scratch, path.basename(helper));
    run("/usr/bin/ditto", [installed, copy]);
    verifyPreserved(copy);
    fs.renameSync(helper, path.join(scratch, "vendor.app"));
    fs.renameSync(copy, helper);
  } finally {
    fs.rmSync(scratch, {recursive: true, force: true});
  }
  state = preserveState(fs.readFileSync(executable));
} else if (command === "apply" && state === "needs-apply") {
  const entitlements = readEntitlements(helper);
  // A local certificate cannot claim the vendor's restricted identity/keychain entitlements.
  for (const key of ["com.apple.application-identifier", "com.apple.developer.team-identifier", "keychain-access-groups"]) {
    delete entitlements[key];
  }
  const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "tmtk-cua-sign-"));
  try {
    const plist = path.join(scratch, "entitlements.plist");
    fs.writeFileSync(plist, JSON.stringify(entitlements));
    run("/usr/bin/plutil", ["-convert", "xml1", plist]);
    fs.writeFileSync(executable, repairHelper(fs.readFileSync(executable)));
    run("/usr/bin/codesign", ["--force", "--sign", identity, "--entitlements", plist, "--options", "runtime", helper]);
  } finally {
    fs.rmSync(scratch, {recursive: true, force: true});
  }
  state = helperState(fs.readFileSync(executable));
}
run("/usr/bin/codesign", ["--verify", "--deep", "--strict", helper]);
if (state === "applied") {
  const entitlements = readEntitlements(helper);
  for (const key of ["com.apple.application-identifier", "com.apple.developer.team-identifier", "keychain-access-groups"]) {
    if (key in entitlements) throw new Error(`Locally signed helper retains restricted entitlement: ${key}`);
  }
}
process.stdout.write(JSON.stringify({state, targets: preserve ? Object.keys(treeSnapshot(helper)).map(file => path.join(relative, file)) : [
  `${relative}/Contents/MacOS/SkyComputerUseService`,
  `${relative}/Contents/_CodeSignature/CodeResources`
], immediatePeerVendorSignatureRequired: true, parentSignatureRequired: state !== "applied"}) + "\n");

function preserveState(image) {
  const build = run("/usr/bin/plutil", ["-extract", "CFBundleVersion", "raw", "-o", "-", path.join(root, "Contents/Info.plist")]).trim();
  const client = path.join(path.dirname(helper), "dist/project/cua/sky_js/src/targets/mac");
  if (build !== "44273" ||
      sha256File(path.join(client, "client.js")) !== "db128105a772c1df46ae21f8debd687ea1ad6d0da079b9f0f9f9d1bc54284de1" ||
      sha256File(path.join(client, "native-pipe.js")) !== "aded1de9ee8f992cd3dde647facb0a479239cd9222b46815ad56052f2954931c") {
    throw new Error("Unqualified Computer Use client for installed-helper preservation");
  }
  run("/usr/bin/codesign", ["--verify", "--deep", "--strict", installedApp]);
  if (helperState(fs.readFileSync(path.join(installed, "Contents/MacOS/SkyComputerUseService"))) !== "applied") {
    throw new Error("No qualified Computer Use helper in the installed app");
  }
  const requirement = signingRequirement(installedApp);
  validateMainAppSigningRequirement(requirement);
  if (signingRequirement(installed) !== requirement.replace('"com.openai.codex"', '"com.openai.sky.CUAService"')) {
    throw new Error("Computer Use signer differs from the installed app");
  }
  if (imageHash(image) === "5c4ce35226cceca388bc373dfe00cdecd1c1d7cd53ee1d9ec941f229cdd8ecba") return "needs-apply";
  verifyPreserved(helper);
  return "applied";
}

function verifyPreserved(copy) {
  run("/usr/bin/codesign", ["--verify", "--deep", "--strict", copy]);
  if (!equalRecords(treeSnapshot(installed), treeSnapshot(copy))) {
    throw new Error("Staged Computer Use bundle differs from the qualified installation");
  }
}

function run(command, args, input) {
  const result = spawnSync(command, args, {encoding: "utf8", input, maxBuffer: 4 * 1024 * 1024});
  if (result.status !== 0) throw new Error(`${path.basename(command)} failed: ${result.stderr || result.error?.message}`);
  return result.stdout;
}

function readEntitlements(app) {
  const plist = run("/usr/bin/codesign", ["--display", "--entitlements", ":-", app]);
  return JSON.parse(run("/usr/bin/plutil", ["-convert", "json", "-o", "-", "-"], plist));
}
