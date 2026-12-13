#!/usr/bin/env node
import {parse} from "acorn";
import assert from "node:assert/strict";
import fs from "node:fs";
import {mainProcessAsset} from "../src/main-process-asset.mjs";
import path from "node:path";

const root = path.resolve(process.argv[2] ?? "");
if (!process.argv[2]) throw new Error("usage: native-app-tools-peer-authorization.test.mjs EXTRACTED_ASAR_ROOT");

const build = path.join(root, ".vite/build");
const source = fs.readFileSync(mainProcessAsset(root), "utf8");
const start = source.indexOf("function MTKnativeAppToolsPeerAuthorizer()");
const current=source.includes('ey=new tv.kec;ey.add(ee),ey.add(eu)');
let helperNode;const ast=parse(source,{ecmaVersion:"latest",sourceType:"module"});walk(ast,x=>{if(x.type==="FunctionDeclaration"&&x.id?.name==="MTKnativeAppToolsPeerAuthorizer")helperNode=x});
const end = helperNode?.end??source.indexOf("async function ", start);
const owner = current ? "40556" : source.slice(end).match(/^async function ([A-Za-z_$][\w$]*)\(/)?.[1];
const profiles = {"40556": {authorizer:"rr",addon:"t",socketVar:"i",authParam:"h",devVar:"n"}};
const profile = Object.hasOwn(profiles, owner) ? profiles[owner] : null;
assert.ok(profile, "known native app-tools owner");
assert.ok(start >= 0 && end > start, "localized native app-tools peer helper");
const helperSource = source.slice(start, end);
const loadHelper = new Function(profile.authorizer, `${helperSource};return MTKnativeAppToolsPeerAuthorizer`);

const authorize = result => loadHelper(() => () => result)()({});
const stockPass = { authorized: true, teamId: "2DC432GLL2", signingIdentifier: "node" };
assert.deepEqual(authorize(stockPass), stockPass, "stock authorization remains authoritative");
assert.deepEqual(
  authorize({
    authorized: false,
    reason: "missing-code-signing-identity",
    teamId: "2DC432GLL2",
    signingIdentifier: "node"
  }),
  { authorized: true, reason: undefined, teamId: "2DC432GLL2", signingIdentifier: "node" },
  "the exact OpenAI Node peer survives a locally re-signed ancestor"
);
for (const result of [
  { authorized: false, reason: "untrusted-code-signing-identity", teamId: "2DC432GLL2", signingIdentifier: "node" },
  { authorized: false, reason: "missing-code-signing-identity", teamId: "OTHERTEAM1", signingIdentifier: "node" },
  { authorized: false, reason: "missing-code-signing-identity", teamId: "OTHERTEAM1", signingIdentifier: "node_repl" },
  { authorized: false, reason: "untrusted-process-ancestry", teamId: "2DC432GLL2", signingIdentifier: "node_repl" },
  { authorized: false, reason: "missing-code-signing-identity", teamId: "2DC432GLL2", signingIdentifier: "codex" }
]) {
  assert.deepEqual(authorize(result), result, "every non-exact peer rejection remains rejected");
}
assert.equal(authorize({authorized:false,reason:"missing-code-signing-identity",teamId:"2DC432GLL2",signingIdentifier:"node_repl"}).authorized,
  true, "the vendor-signed Computer Use runtime survives locally signed ancestry");
assert.equal(
  count(source, `socketPeerAuthorizer:${profile.authParam ?? "r"}=MTKnativeAppToolsPeerAuthorizer()`),
  1,
  "the native app-tools pipe retains its exact authorizer binding"
);

if(current){
 let transportOwner;
 walk(ast,node=>{if(node.type==='ObjectExpression'&&['pipePath','mcpBinding','verifyingIdentity','dispose'].every(key=>node.properties.some(p=>p.key?.name===key)))transportOwner=node});
 assert.ok(transportOwner,'the native app-tools transport owner is present');
 const transport=Function('w','g','return ('+source.slice(transportOwner.start,transportOwner.end)+')')(
   {pipePath:'/private/native.sock'},{export(){return Buffer.from('identity')}});
 assert.equal(transport.mcpBinding,null,'Core selects the bundled stdio app-tools transport');
 assert.equal(transport.pipePath,'/private/native.sock');
 assert.equal(transport.verifyingIdentity,Buffer.from('identity').toString('base64'));
 assert.equal(typeof transport.dispose,'function');
 probeNativeBrowserBuilder(source,ast);
 for(const seam of ['async function({apiImpl:e,nativePipeDirectory:t,maxOutgoingFrameBytes:r=0x4000000,pipePath:i,sessionPipeKey:n,socketPeerAuthorizer:s=MTKnativeAppToolsPeerAuthorizer()})','async function({services:e,pipePath:t=`/tmp/codex-host-services-${(0,tX.randomUUID)()}.sock`,socketPeerAuthorizer:r=MTKnativeAppToolsPeerAuthorizer()})','b=await c8({sessionPipeKey:n,maxIncomingFrameBytes:8388608,maxOutgoingFrameBytes:0x4000000,socketPeerAuthorizer:MTKnativeAppToolsPeerAuthorizer()})'])assert.equal(count(source,seam),1);
 let initializer;walk(ast,node=>{if(node.type==='FunctionExpression'&&source.slice(node.start,node.start+65).startsWith('async function({source:e,codexHome:t})'))initializer=node});assert.ok(initializer);
 const env={CODEX_ELECTRON_SKIP_COMPUTER_USE_CANONICAL_REFRESH:'1'},calls=[],processStub={platform:'darwin',env};
 const initialize=Function('process','td','s7','tP','return ('+source.slice(initializer.start,initializer.end)+')')(processStub,()=>path.posix,'SKY_CUA_SERVICE_NATIVE_PIPE_PATH',()=>({async mkdir(p,o){calls.push(['mkdir',p,o])},async chmod(p,m){calls.push(['chmod',p,m])}}));
 await initialize({source:'/unused',codexHome:'/private/codex'});assert.equal(env.SKY_CUA_SERVICE_NATIVE_PIPE_PATH,'/private/codex/computer-use/tmtk-ipc/computeruse.sock');assert.deepEqual(calls,[['mkdir','/private/codex/computer-use/tmtk-ipc',{recursive:true,mode:448}],['chmod','/private/codex/computer-use/tmtk-ipc',448]]);
 env.SKY_CUA_SERVICE_NATIVE_PIPE_PATH='/private/explicit.sock';await initialize({source:'/unused',codexHome:'/private/codex'});assert.equal(calls.length,2);assert.equal(env.SKY_CUA_SERVICE_NATIVE_PIPE_PATH,'/private/explicit.sock');
 const begin=source.indexOf('function({nativePipeDirectory:e,nativePipeEnabled:t=!1,serviceAppPath:r,serviceNativePipePath:i}={})'),end=source.indexOf('):{}',begin)+1;assert.ok(begin>=0&&end>begin);
 const runtime=env=>Function('g','unused','rB','d','c','s9','s7','ae','td','r','u','return ('+source.slice(begin,end)+')')({platform:'darwin'},false,()=>({env}),{serviceAppPath:'/helper.app'},null,'SKY_CUA_SERVICE_PATH','SKY_CUA_SERVICE_NATIVE_PIPE_PATH','unused',()=>path.posix,'/private/codex',{serviceAppPath:'/helper.app'});
 assert.equal(runtime(env).SKY_CUA_SERVICE_NATIVE_PIPE_PATH,'/private/explicit.sock');assert.equal(runtime({}).SKY_CUA_SERVICE_NATIVE_PIPE_PATH,'/private/codex/computer-use/tmtk-ipc/computeruse.sock');
}
assert.equal(count(source, `${profile.addon}.authorizeSocketPeer(${profile.socketVar ?? "t"},${profile.devVar ?? "n"},"app-server"===e)`), 1, "the native stock authorizer remains installed");

process.stdout.write(`${JSON.stringify({
  state: "green",
  stockFullChainAuthorizationPreserved: true,
  exactFallback: { teamId: "2DC432GLL2", signingIdentifier: "node", reason: "missing-code-signing-identity" },
  computerUsePipes: current
}, null, 2)}\n`);

function count(haystack, needle) {
  return haystack.split(needle).length - 1;
}

function probeNativeBrowserBuilder(source, ast) {
  let builder;
  walk(ast,node=>{if(node.type==='FunctionDeclaration'&&node.id.name==='al')builder=node});
  assert.ok(builder,'the native browser builder is present');
  const nodeRepl={command:'/vendor/node',args:['runtime.mjs'],env:{modules:'/package/node_modules',node:'/vendor/node'}};
  const make=missing=>Function('process','rz','tg','tu','td','na','rg','t1','return ('+source.slice(builder.start,builder.end)+')')(
    {platform:'darwin',execPath:'/desktop/ChatGPT'},'NODE_REPL_UNTRUSTED_ENV_ALLOWLIST',
    {gVp:'modules',wLF:'node',ytA:'NODE_REPL_TRUSTED_SERVICES'},{tno:'browser-backends'},()=>path.posix,{darwin:'macos'},
    {pathToFileURL:p=>new URL('file://'+p)},
    {readFileSync(){if(missing)throw Object.assign(Error('missing fixture'),{code:'ENOENT'});return 'native instructions'}});
  const options={nodeRepl,surfaces:['browser','computer'],browserBackends:['chrome'],confirmationPolicyConfig:'{"mode":"ask"}',omitCuaConfirmationPolicyBySku:{test:true},deferTools:true};
  for(const sharedPlugin of [false,true]){
    const runtime=make(false)({...options,sharedPlugin});
    assert.equal(runtime.command,nodeRepl.command,'native Node launches directly');
    assert.deepEqual(runtime.args,sharedPlugin?[...nodeRepl.args,'--require-browser-access']:nodeRepl.args);
    assert.equal(runtime.env.CUA_REPL_CONFIRMATION_POLICY_CONFIG,options.confirmationPolicyConfig);
    assert.equal(runtime.env.CUA_REPL_ENABLED_SURFACES,'browser,computer');
    assert.deepEqual(JSON.parse(runtime.env.NODE_REPL_TRUSTED_SERVICES),{browser:'@oai/browser-desktop/service',sky:'@oai/sky/service'});
    assert.equal(runtime.env['browser-backends'],'chrome');
  }
  const fallback=make(true)(options);
  assert.equal(fallback.command,'/vendor/node');
  assert.deepEqual(fallback.args,['/package/node_modules/@oai/cua-repl/bin/cua-repl.mjs']);
  assert.equal(fallback.env.CUA_REPL_NODE_REPL_PATH,nodeRepl.command);
  assert.throws(()=>make(true)({...options,sharedPlugin:true}),{code:'ENOENT'},'shared access failures remain visible');
}

function walk(n,f){if(!n||typeof n!=="object")return;if(n.type)f(n);for(const v of Object.values(n))if(Array.isArray(v))v.forEach(x=>walk(x,f));else if(v&&typeof v==="object")walk(v,f)}
