import path from "node:path";
import {readRendererModule, writeRendererModule} from "../../../src/renderer-module.mjs";
import {runtimeOwner33981} from "../../runtime-json-reload/profiles/build33981.mjs";

export function rosterOwner33981(root) {
  return {file: path.join(root, "webview/assets/async/938697.dc954367ad.js"), id: "bprq", parameters: ["e", "t", "n"]};
}

export function rosterClient33981(root) {
  return {file: path.join(root, "webview/assets/async/710843.f4148803f3.js"), id: "Dgwo", parameters: ["e", "t", "n"]};
}

export function runBuild33981({root, command, rosterHelper}) {
  const owner = rosterOwner33981(root), factory = readRendererModule(rosterClient33981(root));
  for (const contract of ['n.d(t,{},{V:function(e,t){', 'd=e.get(c);', 'return d.forHost(t)', 'if(null!=h)return h.rpc;', '},p:c})']) unique(factory, contract);
  let source = readRendererModule(owner);
  for (const contract of ['A=n("Q840")', 'p=n("zd8w")', 'k=n("OWtl")', 'rJ=n("Dgwo")', 'co=n("s6B0")', '(0,l.jsx)(v5,{})', 'L=(0,u.c)(48),D=(0,A.gh)(k.u)']) unique(source, contract);
  const before = 'function v5(){let ';
  const after = 'function v5(){MTKuseAgentRoster();let ';
  const helper = 'const MTKrosterRpc=rJ.V;' + rosterHelper({scope: '(0,A.gh)(k.u)', react: 'p', projectsAtom: 'co.VU', client: 'MTKrosterRpc', readinessStatement: ''});
  const normalized = source.replaceAll('MTKuseAgentRoster();', '').replaceAll('MTKusePaletteBootstrap();', '').replaceAll('MTKuseAttentionBootstrap33981();', '');
  unique(normalized, before);
  const applied = source.includes(helper) && source.includes('MTKuseAgentRoster();');
  if (!applied) {
    if (source.includes('MTKagentRosterRelativePath') || source.includes('MTKuseAgentRoster')) throw new Error('Upstream changed: partial roster module patch');
    unique(source, before);
    if (command === 'apply') {
      if (!readRendererModule(runtimeOwner33981(root)).includes('globalThis.__MTK_RUNTIME_JSON_RELOAD__=Object.freeze(')) throw new Error('agent-roster requires runtime-json-reload first');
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
