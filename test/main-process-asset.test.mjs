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
  const next = path.join(build, "early-bootstrap-916-d7f9461fabeceed4.js");
  fs.writeFileSync(next, 'exports.ids=[916],exports.modules={};loadMain:function(){return Promise.resolve().then(()=>r(66744))};let eyy=(0,tv.vB9)("electron-message-handler");');
  fs.writeFileSync(path.join(root, "package.json"), JSON.stringify({main: ".vite/build/early-bootstrap.js", version: "26.1209.41427", codexBuildNumber: "40556"}));
  fs.writeFileSync(path.join(build, "early-bootstrap.js"), '719:"f0a116048fc6a163",916:"d7f9461fabeceed4"');
  fs.writeFileSync(path.join(build, "early-bootstrap-719-f0a116048fc6a163.js"), 'let{loadMain:e}=await a.e(916).then(()=>a(9319)),{runMainAppStartup:t}=await e();await t()');
  assert.throws(() => mainProcessAsset(root), /ambiguous/, "mixed package owners are rejected");
  fs.rmSync(legacy);
  assert.equal(mainProcessAsset(root), next);
  fs.writeFileSync(path.join(root, "package.json"), JSON.stringify({main:"other.js",version:"26.1209.41427",codexBuildNumber:"40556"}));
  assert.throws(() => mainProcessAsset(root), /unrecognized/, "an orphaned familiar chunk is not the entry owner");
  console.log("main-process asset ownership probe passed");
} finally {
  fs.rmSync(root, {recursive: true, force: true});
}
