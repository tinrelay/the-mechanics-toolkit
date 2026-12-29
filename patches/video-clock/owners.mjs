import {readRendererModule} from "../../src/renderer-module.mjs";
import path from "node:path";
import {matchesBuild49173} from "../runtime-json-reload/profiles/build49173.mjs";

// The same lazy Markdown player is bundled in four chunks with different bindings.
const variants = [
  // chunk, pristine module digest, JSX, React, video ref, src, duration, intl, label, output
  ["1811.c45d25c1dc", "8e3ca9602989558bb324a0fca7986188c2a5ae1ec9958e21354fca93e593b84d", "r","g","tT","t_","nr","tI","ni","ew"],
  ["18134.c8a2f21f45", "606e65fc5f3818f81f93ec0dd585f469a130897a38c5dc0da39061a0c71b8116", "r","h","tT","tP","nr","tE","ni","ey"],
  ["790960.2f8192083d", "90714f106e39e0d6c657889da17dc7676df0b1b73971df802b8359cd40b48549", "r","p","tM","t_","nr","tR","ni","ey"],
  ["961538.28d93c8d83", "2222d494bb56eee53c7713500caf6ac36429ec6f5f4626aef2abf28c99311f4c", "n","_","tP","tC","rn","tO","ro","eb"]
];

export function players(root) {
  if (!matchesBuild49173(root)) throw Error("Unknown Markdown video player build");
  return variants.map(([chunk, hash, jsx, react, ref, src, duration, intl, label, output]) => {
    return {
      file: path.join(root, "webview/assets/async", chunk + ".js"), id: "dKxO",
      parameters: ["e", "t", jsx === "n" ? "r" : "n"],
      hash, react, ref, src, duration, intl, label, output, jsx
    };
  });
}

export function hasVideoClock(root) {
  const states = players(root).map(owner => readRendererModule(owner).includes("function MTKVideoClock("));
  if (states.some(Boolean) && !states.every(Boolean)) throw Error("Partial Markdown video clock");
  return states[0];
}
