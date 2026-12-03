#!/usr/bin/env node
import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {asarHeaderSha256, patchEmbeddedAsarIntegrity, readAsarFile} from "../src/asar-integrity.mjs";

const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "asar-integrity-test-"));
try {
  const archive = path.join(scratch, "fixture.asar");
  const payload = Buffer.from('{"name":"fixture"}\n');
  const header = Buffer.from(JSON.stringify({
    files: {"package.json": {size: payload.length, offset: "0"}}
  }));
  const headerPayload = Buffer.alloc(align4(4 + header.length));
  headerPayload.writeUInt32LE(header.length, 0);
  header.copy(headerPayload, 4);
  const headerPickle = Buffer.alloc(4 + headerPayload.length);
  headerPickle.writeUInt32LE(headerPayload.length, 0);
  headerPayload.copy(headerPickle, 4);
  const sizePickle = Buffer.alloc(8);
  sizePickle.writeUInt32LE(4, 0);
  sizePickle.writeUInt32LE(headerPickle.length, 4);
  fs.writeFileSync(archive, Buffer.concat([sizePickle, headerPickle, payload]));

  assert.equal(
    asarHeaderSha256(archive),
    crypto.createHash("sha256").update(header).digest("hex")
  );
  assert.deepEqual(readAsarFile(archive, "package.json"), payload);
  assert.throws(() => readAsarFile(archive, "../package.json"), /Invalid ASAR file path/);
  assert.throws(() => readAsarFile(archive, "missing.json"), /Missing packed ASAR file/);

  fs.writeFileSync(path.join(scratch, "truncated.asar"), Buffer.alloc(12));
  assert.throws(() => asarHeaderSha256(path.join(scratch, "truncated.asar")), /Truncated ASAR header/);

  const embedded = path.join(scratch, "framework-binary");
  const oldHash = "a".repeat(64);
  const newHash = "b".repeat(64);
  const digest = hash => crypto.createHash("sha256")
    .update("Resources/app.asar").update("SHA256").update(hash).digest();
  const marker = Buffer.from("AGbevlPCksUGKNL8TSn7wGmJEuJsXb2A");
  fs.writeFileSync(embedded, Buffer.concat([Buffer.from("before"), marker,
    Buffer.from([1, 1]), digest(oldHash), Buffer.from("after")]));
  const oldHeaders = {"Resources/app.asar":oldHash};
  const newHeaders = {"Resources/app.asar":newHash};
  assert.equal(patchEmbeddedAsarIntegrity(embedded, oldHeaders, newHeaders), true);
  assert.deepEqual(fs.readFileSync(embedded).subarray(40, 72), digest(newHash));
  assert.throws(() => patchEmbeddedAsarIntegrity(embedded, oldHeaders, newHeaders), /digest does not match/);
  const oldSplit = {"Resources/webview.asar":"c".repeat(64),...oldHeaders};
  const newSplit = {...oldHeaders,"Resources/webview.asar":"d".repeat(64)};
  const splitDigest = values => {
    const h=crypto.createHash("sha256");
    for(const name of Object.keys(values).sort())h.update(name).update("SHA256").update(values[name]);
    return h.digest();
  };
  fs.writeFileSync(embedded,Buffer.concat([Buffer.from("before"),marker,Buffer.from([1,1]),splitDigest(oldSplit),Buffer.from("after")]));
  assert.equal(patchEmbeddedAsarIntegrity(embedded,oldSplit,newSplit),true,
    "a renderer-only change updates the combined two-archive framework seal");
  assert.deepEqual(fs.readFileSync(embedded).subarray(40,72),splitDigest(newSplit));
  fs.writeFileSync(embedded, Buffer.from("older framework without digest slot"));
  assert.equal(patchEmbeddedAsarIntegrity(embedded, oldHeaders, newHeaders), false);
  process.stdout.write("asar integrity probe passed\n");
} finally {
  fs.rmSync(scratch, { recursive: true, force: true });
}

function align4(value) {
  return value + ((4 - (value % 4)) % 4);
}
