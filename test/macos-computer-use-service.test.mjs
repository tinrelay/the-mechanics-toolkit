import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {spawnSync} from "node:child_process";
import {helperState, repairHelper} from "../patches/macos-computer-use-service/transform.mjs";
import {treeSnapshot} from "../src/stage-patch-fleet.mjs";
import {prepareComputerUsePermissions, signingRequirement} from "../src/platforms/macos-computer-use.mjs";

if (!process.argv[2]) throw new Error("usage: macos-computer-use-service.test.mjs STAGED_APP");
const relative = "Contents/Resources/cua_node/lib/node_modules/@oai/sky/Codex Computer Use.app";
const app = path.join(process.argv[2], relative);
const bytes = fs.readFileSync(path.join(app, "Contents/MacOS/SkyComputerUseService"));
assert.equal(helperState(bytes), "applied");
assert.deepEqual(repairHelper(bytes), bytes, "reapplication preserves signed bytes");
const altered = Buffer.from(bytes); altered[0x189a38] ^= 1;
assert.throws(() => helperState(altered), /Upstream changed/, "partial or changed native repair fails closed");
const verified = spawnSync("/usr/bin/codesign", ["--verify", "--deep", "--strict", app], {encoding: "utf8"});
assert.equal(verified.status, 0, verified.stderr);
function version(bundle) {
  const result = spawnSync("/usr/bin/plutil", ["-extract", "CFBundleVersion", "raw", "-o", "-", path.join(bundle, "Contents/Info.plist")], {encoding:"utf8"});
  assert.equal(result.status, 0, result.stderr);
  return result.stdout.trim();
}
if (version(process.argv[2]) === "42895") {
  const previous = path.join("/Applications/ChatGPT.app", relative);
  assert.equal(version(app), "1002408", "retain the qualified service release");
  assert.deepEqual(treeSnapshot(app), treeSnapshot(previous), "retain the entire signed bundle including nested apps");
  assert.equal(signingRequirement(app), signingRequirement(previous));
  const codexHome = fs.mkdtempSync(path.join(os.tmpdir(), "tmtk-preserved-"));
  try {
    fs.mkdirSync(path.join(codexHome, "computer-use"));
    fs.symlinkSync(previous, path.join(codexHome, "computer-use", path.basename(previous)));
    const result = prepareComputerUsePermissions({
      app: process.argv[2], codexHome,
      processRunner(command, args, options) {
        assert.equal(command, "/usr/bin/codesign", "a same-signer upgrade must not request a privacy reset");
        return spawnSync(command, args, options);
      }
    });
    assert.equal(result.state, "preserved");
  } finally {
    fs.rmSync(codexHome, {recursive:true, force:true});
  }
}
process.stdout.write("Computer Use service image and signature probe passed\n");
