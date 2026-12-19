import path from "node:path";
import {readRendererModule, writeRendererModule} from "../../../src/renderer-module.mjs";
import {rosterOwner45005} from "../../agent-roster/profiles/build45005.mjs";

export const build45005 = {
  ownerFunction: "function e7({serviceTierDefaults:e,conversationId:t,hasThreadResumeFailed:n=!1,",
  selectionOwner: "nE=np?nP?.model??tJ:nr,nA=nf?nC?.filter(({model:e})=>e!==eg.q):nC;",
  loadingOwner: "ne?.isLoading===!0||!eC.S(nb)",
  loadingGateOwner: "isModelSettingsLoading:ll}=(th=",
  publicationBefore: "lv=eZ.t(nl.reasoningEffort,lh),ly=",
  publicationAfter: 'lv=eZ.t(nl.reasoningEffort,lh),MTKmodelIdentityGuardHook=MTKuseModelIdentityGuard(ll?null:t,nE,lv),ly=',
  appliedPublication: 'MTKmodelIdentityGuardHook=MTKuseModelIdentityGuard(ll?null:t,nE,lv)',
  reactAlias: "y"
};

export function modelOwner45005(root) {
  return {file: path.join(root, "webview/assets/async/440541.e375b050fa.js"), id: "AKdv", parameters: ["e", "t", "n"]};
}

export function runBuild45005({root, command, modelGuardHelper}) {
  const owner = modelOwner45005(root);
  let source = readRendererModule(owner);
  for (const contract of [build45005.ownerFunction, build45005.selectionOwner, build45005.loadingOwner, build45005.loadingGateOwner, `${build45005.reactAlias}=n("PsLZ")`, 'eC=n("j44z")', 'eZ=n("hI9J")', "li=ll||\"error\"===nb"]) unique(source, contract);
  const helper = modelGuardHelper(true).replace("S7.useEffect", `${build45005.reactAlias}.useEffect`);
  const applied = source.includes(helper) && source.includes(build45005.appliedPublication);
  if (!applied) {
    if (source.includes('MTKuseModelIdentityGuard')) throw new Error('Upstream changed: partial model guard module patch');
    unique(source, build45005.publicationBefore);
    if (command === 'apply') {
      if (!readRendererModule(rosterOwner45005(root)).includes('globalThis.__MTK_AGENT_ROSTER__=Object.freeze(')) throw new Error('Model guard requires agent-roster first');
      source = source.replace(build45005.publicationBefore, () => build45005.publicationAfter) + ";" + helper;
      if (!source.includes(helper) || !source.includes(build45005.appliedPublication)) throw new Error('Model guard insertion did not verify');
      writeRendererModule(owner, source);
    }
  }
  return {state: applied || command === 'apply' ? 'applied' : 'needs-apply', policy: '.codex/agent-roster.json', targets: [path.relative(root, owner.file)]};
}

function unique(source, contract) {
  if (source.split(contract).length !== 2) throw new Error(`Upstream changed: model guard module contract is not unique: ${contract}`);
}
