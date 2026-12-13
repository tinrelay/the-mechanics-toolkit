import path from "node:path";
import {readRendererModule, writeRendererModule} from "../../../src/renderer-module.mjs";
import {runtimeOwner40556} from "../../runtime-json-reload/profiles/build40556.mjs";

export function rosterOwner40556(root) {
  return {file: path.join(root, "webview/assets/async/925098.04bcbc9e79.js"), id: "US4D", parameters: ["e", "t", "n"]};
}

export function rosterClient40556(root) {
  return {file: path.join(root, "webview/assets/async/897228.632c8444fa.js"), id: "Dgwo", parameters: ["e", "t", "n"]};
}

export function runBuild40556({root, command, rosterHelper}) {
  const owner = rosterOwner40556(root), factory = readRendererModule(rosterClient40556(root));
  for (const contract of ['n.d(t,{},{V:function(e,t){', 'u=e.get(d);', 'return u.forHost(t)', 'if(null!=_)return _.rpc;', '},p:d})']) unique(factory, contract);
  let source = readRendererModule(owner);
  const normalized = source.replaceAll('MTKuseAgentRoster();', '').replaceAll('MTKusePaletteBootstrap();', '').replaceAll('MTKuseAttentionBootstrap40556();', '');
  for (const contract of ['O=n("fo2r")', 'h=n("AApV")', 'D=n("OWtl")', 'iV=n("Dgwo")', 'de=n("tCrR")', '(0,i.jsx)(bc,{})', 'function bc(){let e,t,n,a,r,l,s,o,c,u,p,f,g,v,y,b,x,I,_,S,w,C,E,j,P,k,T,N,L,U=(0,d.c)(48),F=(0,O.gh)(D.u)']) unique(normalized, contract);
  const before = 'function bc(){let ';
  const after = 'function bc(){MTKuseAgentRoster();let ';
  const helper = 'const MTKrosterRpc=iV.V;' + rosterHelper({scope: '(0,O.gh)(D.u)', react: 'h', projectsAtom: 'de.VU', client: 'MTKrosterRpc', readinessStatement: ''});
  unique(normalized, before);
  const applied = source.includes(helper) && source.includes('MTKuseAgentRoster();');
  if (!applied) {
    if (source.includes('MTKagentRosterRelativePath') || source.includes('MTKuseAgentRoster')) throw new Error('Upstream changed: partial roster module patch');
    unique(source, before);
    if (command === 'apply') {
      if (!readRendererModule(runtimeOwner40556(root)).includes('globalThis.__MTK_RUNTIME_JSON_RELOAD__=Object.freeze(')) throw new Error('agent-roster requires runtime-json-reload first');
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
