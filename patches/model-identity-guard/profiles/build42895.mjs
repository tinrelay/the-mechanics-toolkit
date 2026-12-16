import path from "node:path";
import {readRendererModule, writeRendererModule} from "../../../src/renderer-module.mjs";
import {rosterOwner42895} from "../../agent-roster/profiles/build42895.mjs";

export const build42895 = {
  ownerFunction: "function e2({serviceTierDefaults:e,conversationId:l,hasThreadResumeFailed:n=!1,",
  selectionOwner: "nl=lQ?ne?.model??lC:lG,nn=lY?l9?.filter(({model:e})=>e!==ep.q):l9;",
  loadingOwner: "nq=lq?.isLoading===!0||!eN.S(l0)||n_",
  loadingGateOwner: "nU=nq&&!lB&&!lQ,",
  publicationBefore: "n1=eQ.t(l_.reasoningEffort,nX),n0=",
  publicationAfter: 'n1=eQ.t(l_.reasoningEffort,nX),MTKmodelIdentityGuardHook=MTKuseModelIdentityGuard(nq?null:l,nl,n1),n0=',
  appliedPublication: 'MTKmodelIdentityGuardHook=MTKuseModelIdentityGuard(nq?null:l,nl,n1)',
  reactAlias: "x"
};

export function modelOwner42895(root) {
  return {file: path.join(root, "webview/assets/async/440541.7f371c9fbc.js"), id: "AKdv", parameters: ["e", "l", "n"]};
}

export function runBuild42895({root, command, modelGuardHelper}) {
  const owner = modelOwner42895(root);
  let source = readRendererModule(owner);
  for (const contract of [build42895.ownerFunction, build42895.selectionOwner, build42895.loadingOwner, build42895.loadingGateOwner, 'x=n("AVZA")', "nK=nq||\"error\"===l0"]) unique(source, contract);
  const helper = modelGuardHelper(true).replace("S7.useEffect", "x.useEffect");
  const applied = source.includes(helper) && source.includes(build42895.appliedPublication);
  if (!applied) {
    if (source.includes('MTKuseModelIdentityGuard')) throw new Error('Upstream changed: partial model guard module patch');
    unique(source, build42895.publicationBefore);
    if (command === 'apply') {
      if (!readRendererModule(rosterOwner42895(root)).includes('globalThis.__MTK_AGENT_ROSTER__=Object.freeze(')) throw new Error('Model guard requires agent-roster first');
      source = source.replace(build42895.publicationBefore, () => build42895.publicationAfter) + ";" + helper;
      if (!source.includes(helper) || !source.includes(build42895.appliedPublication)) throw new Error('Model guard insertion did not verify');
      writeRendererModule(owner, source);
    }
  }
  return {state: applied || command === 'apply' ? 'applied' : 'needs-apply', policy: '.codex/agent-roster.json', targets: [path.relative(root, owner.file)]};
}

function unique(source, contract) {
  if (source.split(contract).length !== 2) throw new Error(`Upstream changed: model guard module contract is not unique: ${contract}`);
}
