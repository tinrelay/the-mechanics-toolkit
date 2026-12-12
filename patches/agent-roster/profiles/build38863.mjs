import path from "node:path";
import {readRendererModule, writeRendererModule} from "../../../src/renderer-module.mjs";
import {runtimeOwner38863} from "../../runtime-json-reload/profiles/build38863.mjs";

export function rosterOwner38863(root) {
  return {file: path.join(root, "webview/assets/async/925098.bb78be93a0.js"), id: "US4D", parameters: ["e", "t", "n"]};
}

export function rosterClient38863(root) {
  return {file: path.join(root, "webview/assets/async/897228.23e5da3446.js"), id: "Dgwo", parameters: ["e", "t", "n"]};
}

export function runBuild38863({root, command, rosterHelper}) {
  const owner = rosterOwner38863(root), factory = readRendererModule(rosterClient38863(root));
  for (const contract of ['n.d(t,{},{V:function(e,t){', 'u=e.get(d);', 'return u.forHost(t)', 'if(null!=_)return _.rpc;', '},p:d})']) unique(factory, contract);
  let source = readRendererModule(owner);
  for (const contract of ['O=n("fo2r")', 'h=n("AApV")', 'D=n("OWtl")', 'iK=n("Dgwo")', 'c9=n("tCrR")', '(0,i.jsx)(bs,{})', 'U=(0,d.c)(48),F=(0,O.gh)(D.u)']) unique(source, contract);
  const before = 'function bs(){let ';
  const after = 'function bs(){MTKuseAgentRoster();let ';
  const helper = 'const MTKrosterRpc=iK.V;' + rosterHelper({scope: '(0,O.gh)(D.u)', react: 'h', projectsAtom: 'c9.VU', client: 'MTKrosterRpc', readinessStatement: ''});
  const normalized = source.replaceAll('MTKuseAgentRoster();', '').replaceAll('MTKusePaletteBootstrap();', '').replaceAll('MTKuseAttentionBootstrap38863();', '');
  unique(normalized, before);
  const applied = source.includes(helper) && source.includes('MTKuseAgentRoster();');
  if (!applied) {
    if (source.includes('MTKagentRosterRelativePath') || source.includes('MTKuseAgentRoster')) throw new Error('Upstream changed: partial roster module patch');
    unique(source, before);
    if (command === 'apply') {
      if (!readRendererModule(runtimeOwner38863(root)).includes('globalThis.__MTK_RUNTIME_JSON_RELOAD__=Object.freeze(')) throw new Error('agent-roster requires runtime-json-reload first');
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
