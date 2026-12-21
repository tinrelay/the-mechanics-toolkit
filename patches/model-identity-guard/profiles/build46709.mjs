import path from "node:path";
import {readRendererModule, writeRendererModule} from "../../../src/renderer-module.mjs";
import {rosterOwner46709} from "../../agent-roster/profiles/build46709.mjs";

export const build46709 = {
  ownerFunction: "function e7({serviceTierDefaults:e,conversationId:t,hasThreadResumeFailed:n=!1,",
  selectionOwner: "nE=np?nP?.model??tJ:nr,nA=nf?nC?.filter(({model:e})=>e!==eg.q):nC;",
  loadingOwner: "ne?.isLoading===!0||!eC.S(nb)",
  loadingGateOwner: "isModelSettingsLoading:ll}=(th=",
  publicationBefore: "lv=eZ.t(nl.reasoningEffort,lh),ly=",
  publicationAfter: 'lv=eZ.t(nl.reasoningEffort,lh),MTKmodelIdentityGuardHook=MTKuseModelIdentityGuard(ll?null:t,nE,lv),ly=',
  appliedPublication: 'MTKmodelIdentityGuardHook=MTKuseModelIdentityGuard(ll?null:t,nE,lv)',
  reactAlias: "y"
};

export function modelOwner46709(root) {
  return {file: path.join(root, "webview/assets/async/440541.57044b2123.js"), id: "AKdv", parameters: ["e", "t", "n"]};
}

export function runBuild46709({root, command, modelGuardHelper}) {
  const owner = modelOwner46709(root);
  let source = readRendererModule(owner);
  for (const contract of [build46709.ownerFunction, build46709.selectionOwner, build46709.loadingOwner, build46709.loadingGateOwner, `${build46709.reactAlias}=n("PsLZ")`, 'eC=n("j44z")', 'eZ=n("hI9J")', "li=ll||\"error\"===nb"]) unique(source, contract);
  const helper = modelGuardHelper(true).replace("S7.useEffect", `${build46709.reactAlias}.useEffect`);
  const applied = source.includes(helper) && source.includes(build46709.appliedPublication);
  if (!applied) {
    if (source.includes('MTKuseModelIdentityGuard')) throw new Error('Upstream changed: partial model guard module patch');
    unique(source, build46709.publicationBefore);
    if (command === 'apply') {
      if (!readRendererModule(rosterOwner46709(root)).includes('globalThis.__MTK_AGENT_ROSTER__=Object.freeze(')) throw new Error('Model guard requires agent-roster first');
      source = source.replace(build46709.publicationBefore, () => build46709.publicationAfter) + ";" + helper;
      if (!source.includes(helper) || !source.includes(build46709.appliedPublication)) throw new Error('Model guard insertion did not verify');
      writeRendererModule(owner, source);
    }
  }
  return {state: applied || command === 'apply' ? 'applied' : 'needs-apply', policy: '.codex/agent-roster.json', targets: [path.relative(root, owner.file)]};
}

function unique(source, contract) {
  if (source.split(contract).length !== 2) throw new Error(`Upstream changed: model guard module contract is not unique: ${contract}`);
}
