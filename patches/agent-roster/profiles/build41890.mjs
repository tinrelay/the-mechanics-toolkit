import path from "node:path";
import {readRendererModule, writeRendererModule} from "../../../src/renderer-module.mjs";
import {runtimeOwner41890} from "../../runtime-json-reload/profiles/build41890.mjs";

export function rosterOwner41890(root) {
  return {file: path.join(root, "webview/assets/async/832345.5104d7f7a2.js"), id: "NVxK", parameters: ["e", "t", "n"]};
}

export function rosterClient41890(root) {
  return {file: path.join(root, "webview/assets/async/829970.1c7f37542e.js"), id: "Dgwo", parameters: ["e", "t", "n"]};
}

export function runBuild41890({root, command, rosterHelper}) {
  const owner = rosterOwner41890(root), factory = readRendererModule(rosterClient41890(root));
  for (const contract of ['n.d(t,{},{V:function(e,t){', 'u=e.get(d);', 'return u.forHost(t)', 'if(null!=p)return p.rpc;', '},p:d})']) unique(factory, contract);
  let source = readRendererModule(owner);
  const normalized = source.replaceAll('MTKuseAgentRoster();', '').replaceAll('MTKusePaletteBootstrap();', '').replaceAll('MTKuseAttentionBootstrap41890();', '');
  for (const contract of ['R=n("fo2r")', 'p=n("AVZA")', 'U=n("OWtl")', 'iZ=n("Dgwo")', 'dj=n("tCrR")', '(0,s.jsx)(bH,{})', 'function bH(){let e,t,n,a,r,i,l,o,c,d,u,f,m,g,y,b,x,I,_,S,w,E,C,j,A,P,O,k,M,D=(0,h.c)(48),F=R.g(U.u)']) unique(normalized, contract);
  const before = 'function bH(){let ';
  const after = 'function bH(){MTKuseAgentRoster();let ';
  const helper = 'const MTKrosterRpc=iZ.V;' + rosterHelper({scope: 'R.g(U.u)', react: 'p', projectsAtom: 'dj.V', client: 'MTKrosterRpc', readinessStatement: ''});
  unique(normalized, before);
  const applied = source.includes(helper) && source.includes('MTKuseAgentRoster();');
  if (!applied) {
    if (source.includes('MTKagentRosterRelativePath') || source.includes('MTKuseAgentRoster')) throw new Error('Upstream changed: partial roster module patch');
    unique(source, before);
    if (command === 'apply') {
      if (!readRendererModule(runtimeOwner41890(root)).includes('globalThis.__MTK_RUNTIME_JSON_RELOAD__=Object.freeze(')) throw new Error('agent-roster requires runtime-json-reload first');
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
