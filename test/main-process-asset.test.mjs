import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {mainProcessAsset} from "../src/main-process-asset.mjs";

const root = fs.mkdtempSync(path.join(os.tmpdir(), "tmtk-main-owner-"));
try {
  const build = path.join(root, ".vite/build");
  fs.mkdirSync(build, {recursive: true});
  const legacy = path.join(build, "main-fixture.js");
  fs.writeFileSync(legacy, "export const fixture=true;");
  assert.equal(mainProcessAsset(root), legacy);
  const next = path.join(build, "early-bootstrap-916-9df7c52764eb9540.js");
  fs.writeFileSync(next, 'exports.ids=[916],exports.modules={};loadMain:function(){return Promise.resolve().then(()=>r(63102))};let eyV=tT.gz("electron-message-handler");');
  fs.writeFileSync(path.join(root, "package.json"), JSON.stringify({main: ".vite/build/early-bootstrap.js", version: "26.1212.32238", codexBuildNumber: "41890"}));
  fs.writeFileSync(path.join(build, "early-bootstrap.js"), '719:"f0204de7c064cb8c",916:"9df7c52764eb9540"');
  fs.writeFileSync(path.join(build, "early-bootstrap-719-f0204de7c064cb8c.js"), 'let{loadMain:e}=await a.e(916).then(()=>a(9319)),{runMainAppStartup:t}=await e();await t("startup-task"===eh)');
  assert.throws(() => mainProcessAsset(root), /ambiguous/, "mixed package owners are rejected");
  fs.rmSync(legacy);
  assert.equal(mainProcessAsset(root), next);
  fs.writeFileSync(path.join(root, "package.json"), JSON.stringify({main:"other.js",version:"26.1212.32238",codexBuildNumber:"41890"}));
  assert.throws(() => mainProcessAsset(root), /unrecognized/, "an orphaned familiar chunk is not the entry owner");
  console.log("main-process asset ownership probe passed");
} finally {
  fs.rmSync(root, {recursive: true, force: true});
}
