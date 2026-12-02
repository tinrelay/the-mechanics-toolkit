import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {persistentComputerUseSigningIdentity, resetComputerUsePermissionsForSignerChange,
  validateMainAppSigningRequirement} from "../src/platforms/macos-computer-use.mjs";
import {launchApplication, replaceApplicationWithVerifiedSource} from "../src/platforms/macos.mjs";

for (const value of [undefined, null, "", " ", "-", " - "]) {
  assert.throws(() => persistentComputerUseSigningIdentity(value), /persistent signingIdentity/);
}
assert.equal(persistentComputerUseSigningIdentity("Local Signing Certificate"), "Local Signing Certificate");

const local = 'identifier "com.openai.sky.CUAService" and certificate root = H"LOCAL_A"';
const vendor = 'identifier "com.openai.sky.CUAService" and anchor apple generic and certificate leaf[subject.OU] = "VENDOR"';
const calls = [];
const processRunner = (command, args) => {calls.push([command, args]);return {status:0}};
assert.deepEqual(resetComputerUsePermissionsForSignerChange({previousRequirement:local,nextRequirement:local,processRunner}), {state:"preserved"});
assert.deepEqual(calls, [], "updates/restarts with the same certificate preserve every privacy grant");
assert.deepEqual(resetComputerUsePermissionsForSignerChange({previousRequirement:vendor,nextRequirement:local,processRunner}), {state:"reset"});
assert.deepEqual(calls, [
  ["/usr/bin/tccutil",["reset","ScreenCapture","com.openai.sky.CUAService"]],
  ["/usr/bin/tccutil",["reset","Accessibility","com.openai.sky.CUAService"]]
], "a signer transition clears only the helper's two stale grants");
calls.length = 0;
for (const [label, previousRequirement] of [
  ["no previously installed helper", null],
  ["older ad-hoc TMTK helper", 'identifier "com.openai.sky.CUAService" and cdhash H"OLD_BUILD"']
]) {
  assert.deepEqual(resetComputerUsePermissionsForSignerChange({previousRequirement,nextRequirement:local,processRunner}),
    {state:"reset"}, label);
  assert.deepEqual(calls, [
    ["/usr/bin/tccutil",["reset","ScreenCapture","com.openai.sky.CUAService"]],
    ["/usr/bin/tccutil",["reset","Accessibility","com.openai.sky.CUAService"]]
  ], `${label} receives the same scoped first-transition handling`);
  calls.length = 0;
}
resetComputerUsePermissionsForSignerChange({previousRequirement:local,nextRequirement:local,processRunner});
assert.equal(calls.length,0,"the next launch after canonical helper refresh does not repeat the reset");
resetComputerUsePermissionsForSignerChange({previousRequirement:local,nextRequirement:local.replace("LOCAL_A","LOCAL_B"),processRunner});
assert.equal(calls.length,2,"changing the actual signing certificate requires a fresh grant");
calls.length = 0;
assert.throws(() => resetComputerUsePermissionsForSignerChange({previousRequirement:local,nextRequirement:'identifier "com.openai.sky.CUAService" and cdhash H"BUILD"',processRunner}), /stable certificate/);
assert.throws(() => resetComputerUsePermissionsForSignerChange({previousRequirement:local,nextRequirement:'identifier "another.helper" and certificate root = H"LOCAL_A"',processRunner}), /signing identifier changed/);
assert.equal(calls.length,0,"ad-hoc candidates are refused without touching privacy state");
assert.throws(() => resetComputerUsePermissionsForSignerChange({previousRequirement:vendor,nextRequirement:local,
  processRunner(){return {status:1,stderr:"reset denied"}}}), /ScreenCapture.*reset denied/);
const scratch = fs.mkdtempSync(path.join(os.tmpdir(),"tmtk-cua-permission-test-"));
try {
  const live = path.join(scratch,"Live.app");
  const candidate = path.join(scratch,"Candidate.app");
  for (const app of [live,candidate]) fs.mkdirSync(app);
  const parentLocal = 'identifier "com.openai.codex" and certificate root = H"LOCAL_A"';
  const parentVendor = 'identifier "com.openai.codex" and anchor apple generic and certificate leaf[subject.OU] = "VENDOR"';
  fs.writeFileSync(path.join(live,"requirement"),parentVendor);
  fs.writeFileSync(path.join(candidate,"requirement"),parentLocal);
  const source = {app:candidate,version:"1",build:"1",archiveSha256:"a".repeat(64)};
  const adoptionCalls = [];
  const appInspector = () => ({version:source.version,build:source.build,
    archive:{sha256:source.archiveSha256},signature:{state:"valid"},asarIntegrity:{state:"valid"}});
  const adoptionRunner = (command,args) => {
    adoptionCalls.push([command,args]);
    if (command === "/usr/bin/ditto") fs.cpSync(args[0],args[1],{recursive:true});
    else if (command === "/usr/bin/codesign") return {status:0,
      stderr:`designated => ${fs.readFileSync(path.join(args.at(-1),"requirement"),"utf8")}\n`};
    else assert.equal(command,"/usr/bin/tccutil");
    return {status:0};
  };
  const adopt = () => replaceApplicationWithVerifiedSource({targetApp:live,source,appInspector,processRunner:adoptionRunner});
  assert.equal(adopt().screenCapturePermission.state,"reset");
  assert.deepEqual(adoptionCalls.filter(([command]) => command === "/usr/bin/tccutil"),[
    ["/usr/bin/tccutil",["reset","ScreenCapture","com.openai.codex"]]
  ],"vendor-to-local adoption migrates the responsible main app's ScreenCapture grant");
  adoptionCalls.length = 0;
  fs.writeFileSync(path.join(candidate,"payload"),"changed renderer build");
  assert.equal(adopt().screenCapturePermission.state,"preserved");
  assert.equal(fs.readFileSync(path.join(live,"payload"),"utf8"),"changed renderer build");
  assert.equal(adoptionCalls.filter(([command]) => command === "/usr/bin/tccutil").length,0,
    "a later same-certificate adoption preserves main-app consent");
  assert.throws(() => validateMainAppSigningRequirement('identifier "com.openai.codex" and cdhash H"BUILD"'),
    /stable certificate/);
  assert.throws(() => validateMainAppSigningRequirement(parentLocal.replace("com.openai.codex","another.app")),
    /signing identifier changed/);
  adoptionCalls.length = 0;
  fs.writeFileSync(path.join(candidate,"requirement"),parentLocal.replace("LOCAL_A","LOCAL_B"));
  assert.throws(() => replaceApplicationWithVerifiedSource({targetApp:live,source,
    appInspector: app => app === live ? {...appInspector(),signature:{state:"invalid"}} : appInspector(),
    processRunner:adoptionRunner}),/failed signature/);
  assert.equal(fs.readFileSync(path.join(live,"requirement"),"utf8"),parentLocal,
    "failed verification restores the previous app");
  assert.equal(adoptionCalls.filter(([command]) => command === "/usr/bin/tccutil").length,0,
    "a failed replacement never clears the working app's consent");
  const failedMigration = replaceApplicationWithVerifiedSource({targetApp:live,source,appInspector,
    processRunner(command,args) {
      if (command === "/usr/bin/tccutil") return {status:1,stderr:"reset denied"};
      return adoptionRunner(command,args);
    }});
  assert.equal(failedMigration.screenCapturePermission.state,"failed");
  assert.match(failedMigration.screenCapturePermission.error,/reset denied/);
  assert.equal(fs.readFileSync(path.join(live,"requirement"),"utf8"),parentLocal.replace("LOCAL_A","LOCAL_B"),
    "a denied permission reset reports unready capture without undoing a valid Desktop update");
  adoptionCalls.length = 0;
  fs.writeFileSync(path.join(candidate,"requirement"),parentVendor);
  assert.equal(adopt().screenCapturePermission.state,"reset",
    "restoring a vendor-signed rollback also handles the actual identity transition");
  assert.deepEqual(adoptionCalls.filter(([command]) => command === "/usr/bin/tccutil"),[
    ["/usr/bin/tccutil",["reset","ScreenCapture","com.openai.codex"]]
  ]);
  const log = path.join(scratch,"app.log");let launched = false;
  launchApplication({app:"/example/Codex.app",marker:"/example/ready",appLog:log,codexHome:"/example/codex",
    preparePermissions(){throw new Error("reset denied")},
    processLauncher(command){assert.equal(command,"/usr/bin/open");launched=true;return {unref(){}}}
  });
  assert.ok(launched,"optional Computer Use permission failure does not block Desktop launch");
  assert.match(fs.readFileSync(log,"utf8"),/Computer Use permission preparation failed: reset denied/,
    "failed migration remains visible instead of claiming Computer Use readiness");
} finally {fs.rmSync(scratch,{recursive:true,force:true})}
console.log("Computer Use persistent identity and permission transition probe passed");
