import path from "node:path";
import {readRendererModule, writeRendererModule} from "../../../src/renderer-module.mjs";
import {runtimeOwner44273} from "../../runtime-json-reload/profiles/build44273.mjs";

export function rosterOwner44273(root) {
  return {file: path.join(root, "webview/assets/async/574892.1784e1a4c5.js"), id: "uBMk", parameters: ["e", "t", "n"]};
}

export function rosterClient44273(root) {
  return {file: path.join(root, "webview/assets/async/245081.214c9f7121.js"), id: "Dgwo", parameters: ["e", "t", "n"]};
}

export function runBuild44273({root, command, rosterHelper}) {
  const owner = rosterOwner44273(root), factory = readRendererModule(rosterClient44273(root));
  for (const contract of ['n.d(t,{},{V:function(e,t){', 'u=e.get(d);', 'return u.forHost(t)', 'if(null!=p)return p.rpc;', '},p:d})']) unique(factory, contract);
  let source = readRendererModule(owner);
  const normalized = source.replaceAll('MTKuseAgentRoster();', '').replaceAll('MTKusePaletteBootstrap();', '').replaceAll('MTKuseAttentionBootstrap44273();', '');
  for (const contract of ['R=n("fo2r")', 'h=n("PsLZ")', 'U=n("OWtl")', 'iQ=n("Dgwo")', 'db=n("tCrR")', '(0,l.jsx)(b0,{})', 'function b0(){let e,t,n,a,r,i,s,o,c,d,u,f,m,g,y,b,x,I,_,S,w,C,E,j,A,P,k,T,M,D=(0,p.c)(48),F=R.g(U.u)']) unique(normalized, contract);
  const before = 'function b0(){let ';
  const after = 'function b0(){MTKuseAgentRoster();let ';
  const helper = 'const MTKrosterRpc=iQ.V;' + rosterHelper({scope: 'R.g(U.u)', react: 'h', projectsAtom: 'db.V', client: 'MTKrosterRpc', readinessStatement: ''});
  unique(normalized, before);
  const applied = source.includes(helper) && source.includes('MTKuseAgentRoster();');
  if (!applied) {
    if (source.includes('MTKagentRosterRelativePath') || source.includes('MTKuseAgentRoster')) throw new Error('Upstream changed: partial roster module patch');
    unique(source, before);
    if (command === 'apply') {
      if (!readRendererModule(runtimeOwner44273(root)).includes('globalThis.__MTK_RUNTIME_JSON_RELOAD__=Object.freeze(')) throw new Error('agent-roster requires runtime-json-reload first');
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
