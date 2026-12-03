import path from "node:path";
import {readRendererModule, writeRendererModule} from "../../../src/renderer-module.mjs";
import {runtimeOwner33106} from "../../runtime-json-reload/profiles/build33106.mjs";

export function rosterOwner33106(root) {
  return {file: path.join(root, "webview/assets/async/284189.39adf92c76.js"), id: "IB1v", parameters: ["e", "t", "n"]};
}

export function rosterClient33106(root) {
  return {file: path.join(root, "webview/assets/async/400187.2ef54b8a93.js"), id: "Dgwo", parameters: ["e", "t", "n"]};
}

export function runBuild33106({root, command, rosterHelper}) {
  const owner = rosterOwner33106(root), factory = readRendererModule(rosterClient33106(root));
  for (const contract of ['n.d(t,{},{V:function(e,t){', 'p=e.get(d);', 'return p.forHost(t)', 'if(null!=h)return h.rpc;', '},p:d})']) unique(factory, contract);
  let source = readRendererModule(owner);
  for (const contract of ["rP=n(\"Dgwo\")", "l1=n(\"s6B0\")", "A=n(\"Q840\")", 'h=n("zd8w")', 'O=n("OWtl")', '(0,i.jsx)(fU,{})']) unique(source, contract);
  const before = 'function fU(){let e,t,n,a,r=(0,d.c)(11),i=(0,A.gh)(O.u),';
  const after = before.replace('{let ', '{MTKuseAgentRoster();let ');
  const helper = 'const MTKrosterRpc=rP.V;' + rosterHelper({scope: '(0,A.gh)(O.u)', react: 'h', projectsAtom: 'l1.VU', client: 'MTKrosterRpc', readinessStatement: ''});
  const normalized = source.replaceAll('MTKuseAgentRoster();', '').replaceAll('MTKusePaletteBootstrap();', '').replaceAll('MTKuseAttentionBootstrap33106();', '');
  unique(normalized, before);
  const applied = source.includes(helper) && source.includes('MTKuseAgentRoster();');
  if (!applied) {
    if (source.includes('MTKagentRosterRelativePath') || source.includes('MTKuseAgentRoster')) throw new Error('Upstream changed: partial roster module patch');
    unique(source, before);
    if (command === 'apply') {
      if (!readRendererModule(runtimeOwner33106(root)).includes('globalThis.__MTK_RUNTIME_JSON_RELOAD__=Object.freeze(')) throw new Error('agent-roster requires runtime-json-reload first');
      source = source.replace(before, () => helper + after);
      if (!source.includes(helper + after)) throw new Error("Roster helper bytes did not survive insertion");
      writeRendererModule(owner, source);
    }
  }
  return {state: applied || command === 'apply' ? 'applied' : 'needs-apply', roster: '.codex/agent-roster.json', targets: [path.relative(root, owner.file)]};
}

function unique(source, contract) {
  if (source.split(contract).length !== 2) throw new Error(`Upstream changed: roster module contract is not unique: ${contract}`);
}
