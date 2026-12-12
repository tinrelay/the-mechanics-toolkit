import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {acquireRestartTransaction, verifyRestartTransaction, releaseRestartTransaction} from "../src/safe-start.mjs";

const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "tmtk-restart-transaction-"));
try {
  const restartRoot = scratch, app = path.join(scratch, "ChatGPT.app");
  const firstRestart = acquireRestartTransaction(restartRoot, app, path.join(restartRoot, "first/state.json"));
  assert.throws(() => acquireRestartTransaction(restartRoot, app, path.join(restartRoot, "second/state.json")), /already armed or recovering/,
    "a second arm is rejected before another backup, dialog or replacement can start");
  verifyRestartTransaction(firstRestart);
  assert.throws(() => verifyRestartTransaction({...firstRestart, token:"another"}), /ownership changed/,
    "a different incident cannot adopt the current transaction");
  const otherRestart = acquireRestartTransaction(restartRoot, app + "-other", path.join(restartRoot, "other/state.json"));
  releaseRestartTransaction(otherRestart);
  releaseRestartTransaction(firstRestart);
  const nextRestart = acquireRestartTransaction(restartRoot, app, path.join(restartRoot, "next/state.json"));
  releaseRestartTransaction(nextRestart);

  console.log("restart transaction: duplicate arm blocked, handoff owner verified, terminal release passed");
} finally {
  fs.rmSync(scratch, {recursive:true, force:true});
}
