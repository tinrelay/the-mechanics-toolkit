import path from "node:path";
import {readRendererModule, writeRendererModule} from "../../../src/renderer-module.mjs";
import {rosterOwner41890} from "../../agent-roster/profiles/build41890.mjs";

export const build41890 = {
  ownerFunction: "function e2({serviceTierDefaults:e,conversationId:l,hasThreadResumeFailed:n=!1,",
  selectionOwner: "nl=lQ?ne?.model??lC:lG,nn=lY?l9?.filter(({model:e})=>e!==ep.q):l9;",
  loadingOwner: "nq=lq?.isLoading===!0||!eN.S(l0)||n_",
  loadingGateOwner: "nU=nq&&!lB&&!lQ,",
  publicationBefore: "n1=eQ.t(l_.reasoningEffort,nX),n0=",
  publicationAfter: 'n1=eQ.t(l_.reasoningEffort,nX),MTKmodelIdentityGuardHook=MTKuseModelIdentityGuard(nq?null:l,nl,n1),n0=',
  appliedPublication: 'MTKmodelIdentityGuardHook=MTKuseModelIdentityGuard(nq?null:l,nl,n1)',
  reactAlias: "x"
};

export function modelOwner41890(root) {
  return {file: path.join(root, "webview/assets/async/440541.b2263760a5.js"), id: "AKdv", parameters: ["e", "l", "n"]};
}

export function runBuild41890({root, command, modelGuardHelper}) {
  const owner = modelOwner41890(root);
  let source = readRendererModule(owner);
  for (const contract of [build41890.ownerFunction, build41890.selectionOwner, build41890.loadingOwner, build41890.loadingGateOwner, 'x=n("AVZA")', "nK=nq||\"error\"===l0"]) unique(source, contract);
  const helper = modelGuardHelper(true).replace("S7.useEffect", "x.useEffect");
  const applied = source.includes(helper) && source.includes(build41890.appliedPublication);
  if (!applied) {
    if (source.includes('MTKuseModelIdentityGuard')) throw new Error('Upstream changed: partial model guard module patch');
    unique(source, build41890.publicationBefore);
    if (command === 'apply') {
      if (!readRendererModule(rosterOwner41890(root)).includes('globalThis.__MTK_AGENT_ROSTER__=Object.freeze(')) throw new Error('Model guard requires agent-roster first');
      source = source.replace(build41890.publicationBefore, () => build41890.publicationAfter) + ";" + helper;
      if (!source.includes(helper) || !source.includes(build41890.appliedPublication)) throw new Error('Model guard insertion did not verify');
      writeRendererModule(owner, source);
    }
  }
  return {state: applied || command === 'apply' ? 'applied' : 'needs-apply', policy: '.codex/agent-roster.json', targets: [path.relative(root, owner.file)]};
}

function unique(source, contract) {
  if (source.split(contract).length !== 2) throw new Error(`Upstream changed: model guard module contract is not unique: ${contract}`);
}
