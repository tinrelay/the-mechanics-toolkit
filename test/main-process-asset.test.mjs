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
  const next = path.join(build, "early-bootstrap-134-ff7c3f7718821ee0.js");
  fs.writeFileSync(next, 'exports.ids=[134],exports.modules={};loadMain:function(){return Promise.resolve().then(()=>r(61550))};let exI=tN.v("electron-message-handler");');
  fs.writeFileSync(path.join(root, "package.json"), JSON.stringify({main: ".vite/build/early-bootstrap.js", version: "26.1215.61830", codexBuildNumber: "46709"}));
  fs.writeFileSync(path.join(build, "early-bootstrap.js"), '733:"98023088dd5e7074",134:"ff7c3f7718821ee0"');
  fs.writeFileSync(path.join(build, "early-bootstrap-733-98023088dd5e7074.js"), 'let{loadMain:i}=await a.e(134).then(()=>a(82413)),{runMainAppStartup:o}=await i();e.startPreloadQuietPeriod(u),await o("startup-task"===eb)');
  assert.throws(() => mainProcessAsset(root), /ambiguous/, "mixed package owners are rejected");
  fs.rmSync(legacy);
  assert.equal(mainProcessAsset(root), next);
  fs.writeFileSync(path.join(root, "package.json"), JSON.stringify({main:"other.js",version:"26.1215.61830",codexBuildNumber:"46709"}));
  assert.throws(() => mainProcessAsset(root), /unrecognized/, "an orphaned familiar chunk is not the entry owner");
  console.log("main-process asset ownership probe passed");
} finally {
  fs.rmSync(root, {recursive: true, force: true});
}
