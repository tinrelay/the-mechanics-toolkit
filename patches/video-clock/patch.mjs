#!/usr/bin/env node
import path from "node:path";
import {createHash} from "node:crypto";
import {readRendererModule, writeRendererModule} from "../../src/renderer-module.mjs";
import {players} from "./owners.mjs";
import {MTKvideoTime, MTKwatchVideo, MTKVideoClock} from "./runtime.mjs";

const [, , command, target] = process.argv;
if (!target || !["check", "apply"].includes(command)) throw Error("usage: video-clock check|apply EXTRACTED_ASAR_ROOT");
const root = path.resolve(target);
const suffix = ["", MTKvideoTime, MTKwatchVideo, MTKVideoClock].join("\n");

function inspect(owner) {
  const {output, label, jsx, react, ref, src, duration, intl} = owner;
  const before = `e1[136]!==${label}?(${output}=(0,${jsx}.jsx)("span",{className:"shrink-0 text-xs whitespace-nowrap text-secondary tabular-nums",children:${label}}),e1[136]=${label},e1[137]=${output}):${output}=e1[137]`;
  const after = `${output}=(0,${jsx}.jsx)(MTKVideoClock,{react:${react},video:${ref},source:${src},duration:${duration},intl:${intl}})`;
  const source = readRendererModule(owner);
  const applied = source.endsWith(suffix);
  const original = applied ? source.slice(0, -suffix.length).replace(after, before) : source;
  if (createHash("sha256").update(original).digest("hex") !== owner.hash ||
      original.split(before).length !== 2 || !original.includes('id:"markdown.video.progress"')) {
    throw Error("Unknown or partial Markdown video player in " + path.basename(owner.file));
  }
  const patched = original.replace(before, after) + suffix;
  if (applied && source !== patched) throw Error("Inconsistent video clock");
  return {owner, applied, patched};
}

// Check all copies before touching any of them.
const plans = players(root).map(inspect);
if (plans.some(p => p.applied !== plans[0].applied)) throw Error("Partial video clock across chunks");
if (command === "apply" && !plans[0].applied) {
  for (const {owner, patched} of plans) writeRendererModule(owner, patched);
}
console.log(JSON.stringify({
  state: command === "apply" || plans[0].applied ? "applied" : "needs-apply",
  targets: plans.map(p => path.relative(root, p.owner.file))
}));
