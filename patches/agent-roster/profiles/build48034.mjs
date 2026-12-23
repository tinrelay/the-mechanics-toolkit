import path from "node:path";
import {readRendererModule, writeRendererModule} from "../../../src/renderer-module.mjs";
import {runtimeOwner48034} from "../../runtime-json-reload/profiles/build48034.mjs";

export function rosterOwner48034(root) {
  return {file: path.join(root, "webview/assets/async/946952.edf0b1fbea.js"), id: "ZtNK", parameters: ["e", "t", "n"]};
}

export function rosterClient48034(root) {
  return {file: path.join(root, "webview/assets/async/182679.127b0c668f.js"), id: "tR6j", parameters: ["e", "t", "n"]};
}

export function runBuild48034({root, command, rosterHelper}) {
  const owner = rosterOwner48034(root), factory = readRendererModule(rosterClient48034(root));
  for (const contract of ['n.d(t,{},{V:function(e,t){', 'u=e.get(d);', 'return u.forHost(t)', 'if(null!=_)return _.rpc;', '},p:d})']) unique(factory, contract);
  let source = readRendererModule(owner);
  const normalized = source.replaceAll('MTKuseAgentRoster();', '').replaceAll('MTKusePaletteBootstrap();', '').replaceAll('MTKuseAttentionBootstrap48034();', '');
  for (const contract of ['O=n("KQsa")', 'p=n("PsLZ")', 'U=n("K9HU")', 'i5=n("tR6j")', 'dO=n("MnrL")', '(0,l.jsx)(xu,{})', 'function xu(){let e,t,n,a,r,i,s,o,c,d,u,f,m,g,y,b,x,I,_,S,w,E,C,j,A,P,k,T,L,D=(0,h.c)(48),F=O.g(U.u)']) unique(normalized, contract);
  const before = 'function xu(){let ';
  const after = 'function xu(){MTKuseAgentRoster();let ';
  const helper = 'const MTKrosterRpc=i5.V;' + rosterHelper({scope: 'O.g(U.u)', react: 'p', projectsAtom: 'dO.V', client: 'MTKrosterRpc', readinessStatement: ''});
  unique(normalized, before);
  const applied = source.includes(helper) && source.includes('MTKuseAgentRoster();');
  if (!applied) {
    if (source.includes('MTKagentRosterRelativePath') || source.includes('MTKuseAgentRoster')) throw new Error('Upstream changed: partial roster module patch');
    unique(source, before);
    if (command === 'apply') {
      if (!readRendererModule(runtimeOwner48034(root)).includes('globalThis.__MTK_RUNTIME_JSON_RELOAD__=Object.freeze(')) throw new Error('agent-roster requires runtime-json-reload first');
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
