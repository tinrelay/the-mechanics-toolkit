import path from "node:path";
import {readRendererModule, writeRendererModule} from "../../../src/renderer-module.mjs";
import {runtimeOwner36969} from "../../runtime-json-reload/profiles/build36969.mjs";

export function rosterOwner36969(root) {
  return {file: path.join(root, "webview/assets/async/949260.10b0246b99.js"), id: "Qc9B", parameters: ["e", "t", "n"]};
}

export function rosterClient36969(root) {
  return {file: path.join(root, "webview/assets/async/620656.1298e6f5b8.js"), id: "Dgwo", parameters: ["e", "t", "n"]};
}

export function runBuild36969({root, command, rosterHelper}) {
  const owner = rosterOwner36969(root), factory = readRendererModule(rosterClient36969(root));
  for (const contract of ['n.d(t,{},{V:function(e,t){', 'u=e.get(d);', 'return u.forHost(t)', 'if(null!=_)return _.rpc;', '},p:d})']) unique(factory, contract);
  let source = readRendererModule(owner);
  for (const contract of ['T=n("xIlt")', 'p=n("zd8w")', 'L=n("OWtl")', 'iB=n("Dgwo")', 'c0=n("tCrR")', '(0,l.jsx)(yZ,{})', 'D=(0,u.c)(48),U=(0,T.gh)(L.u)']) unique(source, contract);
  const before = 'function yZ(){let ';
  const after = 'function yZ(){MTKuseAgentRoster();let ';
  const helper = 'const MTKrosterRpc=iB.V;' + rosterHelper({scope: '(0,T.gh)(L.u)', react: 'p', projectsAtom: 'c0.VU', client: 'MTKrosterRpc', readinessStatement: ''});
  const normalized = source.replaceAll('MTKuseAgentRoster();', '').replaceAll('MTKusePaletteBootstrap();', '').replaceAll('MTKuseAttentionBootstrap36969();', '');
  unique(normalized, before);
  const applied = source.includes(helper) && source.includes('MTKuseAgentRoster();');
  if (!applied) {
    if (source.includes('MTKagentRosterRelativePath') || source.includes('MTKuseAgentRoster')) throw new Error('Upstream changed: partial roster module patch');
    unique(source, before);
    if (command === 'apply') {
      if (!readRendererModule(runtimeOwner36969(root)).includes('globalThis.__MTK_RUNTIME_JSON_RELOAD__=Object.freeze(')) throw new Error('agent-roster requires runtime-json-reload first');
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
