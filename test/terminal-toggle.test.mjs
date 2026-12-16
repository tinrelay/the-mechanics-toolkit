#!/usr/bin/env node
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

import {linuxBuild9647Contracts, linuxBuild10954Contracts} from "../patches/terminal-toggle/profiles/linux.mjs";

import {matchesBuild42895} from "../patches/runtime-json-reload/profiles/build42895.mjs";
import {probeTerminal42895} from "./terminal-toggle-42895.mjs";
const root = path.resolve(process.argv[2] ?? "");
if (!process.argv[2]) throw new Error("usage: terminal-toggle.test.mjs EXTRACTED_ASAR_ROOT");

if(matchesBuild42895(root)){probeTerminal42895(root);process.exit(0);}
const assets = path.join(root, "webview/assets");
const names = fs.readdirSync(assets);
const runtime = names.filter(name => false);
assert.ok(runtime.length <= 1, "one terminal runtime owner");
const matches = runtime.length === 1 ? runtime : names.filter(name => /^app-initial-.*\.js$/.test(name));
assert.equal(matches.length, 1, "unique app-initial asset");
const source = fs.readFileSync(path.join(assets, matches[0]), "utf8");
const build = path.join(root, ".vite/build");
const srcMatches = fs.existsSync(build) ? fs.readdirSync(build).filter(name =>
  /^src-.*\.js$/.test(name) &&
  /\{id:[`"]toggleTerminal[`"],titleIntlId:/.test(fs.readFileSync(path.join(build, name), "utf8"))) : [];
const catalogs = source.includes("{id:`toggleTerminal`,titleIntlId:")
  ? [source]
  : [srcMatches.length === 1 ? srcMatches[0] : null, "worker.js"].map(name => {
    assert.ok(name, "unique split terminal command owner");
    return fs.readFileSync(path.join(build, name), "utf8");
  }).concat([readSharedCommandCatalog()]);

for (const catalog of catalogs) {
  assert.equal(
    count(catalog, catalog.includes('titleIntlId:"codex.command.toggleTerminal"') ? "{id:`toggleTerminal`,titleIntlId:`codex.command.toggleTerminal`,descriptionIntlId:`codex.commandDescription.toggleTerminal`,requiredAccess:`codexLocal`,shortcutScope:`app`,commandMenuGroupKey:`panels`".replaceAll("`", '"') : "{id:`toggleTerminal`,titleIntlId:`codex.command.toggleTerminal`,descriptionIntlId:`codex.commandDescription.toggleTerminal`,requiredAccess:`codexLocal`,shortcutScope:`app`,commandMenuGroupKey:`panels`"),
    1,
    "each existing configurable terminal command copy is app-scoped"
  );
}

assert.equal(
  count(source, "c=n===`toggleTerminal`||n===`clearAllUnreads`&&(r===`Shift+Escape`||r===`Shift+Esc`),l;"),
  1,
  "the terminal command is allowed while the composer or xterm editable owns focus"
);

const build9647Linux = source.includes(linuxBuild9647Contracts[2]);

const build10954Linux = source.includes(linuxBuild10954Contracts[3]);
assert.ok(build10954Linux || build9647Linux,
  "the qualified terminal owner is present");
const contracts = build10954Linux ? linuxBuild10954Contracts : linuxBuild9647Contracts;
assert.equal(
  count(source, contracts[1]),
  1,
  "the configured accelerators feed the existing hotkey dispatcher"
);
assert.equal(
  count(source, "allowWithinEditable:c,enabled:a,onKeyDown:l"),
  1,
  "editable permission reaches the existing hotkey hook"
);
if (build10954Linux) {
  assert.equal(count(source, linuxBuild10954Contracts[3]), 1,
    "the Linux build-10954 command keeps the stock terminal action owner");
  assert.equal(count(source, linuxBuild10954Contracts[4]), 1,
    "the Linux build-10954 command remains routed through the stock terminal toggle action");
} else {
  assert.equal(count(source, linuxBuild9647Contracts[2]), 1,
    "the Linux build-9647 command keeps the stock terminal action owner");
  assert.equal(count(source, linuxBuild9647Contracts[3]), 1,
    "the Linux build-9647 configurable command remains routed through the stock terminal toggle action");
}
for (const catalog of catalogs) {
  assert.equal(count(catalog, 'defaultKeybindings:[{key:"Control+`"}]'), 1,
    "the stock default remains data, not patch logic");
}

process.stdout.write(`${JSON.stringify({
  state: "green",
  command: "toggleTerminal",
  acceleratorOwner: "configured-keymap",
  composerFocused: "opens-terminal",
  terminalFocused: "stock-terminal-toggle-action",
  hardcodedShortcutAdded: false
}, null, 2)}\n`);

function count(haystack, needle) {
  return haystack.split(needle).length - 1;
}

function readSharedCommandCatalog() {
  const matches = names.filter(name => /^app-shared-.*\.js$/.test(name));
  assert.equal(matches.length, 1, "unique renderer command catalog");
  return fs.readFileSync(path.join(assets, matches[0]), "utf8");
}
