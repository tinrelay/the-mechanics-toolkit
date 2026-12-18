import path from "node:path";
import {readRendererModule, writeRendererModule} from "../../../src/renderer-module.mjs";
import {rosterOwner44273} from "../../agent-roster/profiles/build44273.mjs";

export const build44273 = {
  ownerFunction: "function e6({serviceTierDefaults:e,conversationId:t,hasThreadResumeFailed:n=!1,",
  selectionOwner: "nE=np?nP?.model??tJ:nr,nA=nf?nC?.filter(({model:e})=>e!==eg.q):nC;",
  loadingOwner: "ne?.isLoading===!0||!eP.S(nb)",
  loadingGateOwner: "isModelSettingsLoading:ll}=(th=",
  publicationBefore: "lv=eH.t(nl.reasoningEffort,lh),ly=",
  publicationAfter: 'lv=eH.t(nl.reasoningEffort,lh),MTKmodelIdentityGuardHook=MTKuseModelIdentityGuard(ll?null:t,nE,lv),ly=',
  appliedPublication: 'MTKmodelIdentityGuardHook=MTKuseModelIdentityGuard(ll?null:t,nE,lv)',
  reactAlias: "b"
};

export function modelOwner44273(root) {
  return {file: path.join(root, "webview/assets/async/440541.1149db2f44.js"), id: "AKdv", parameters: ["e", "t", "n"]};
}

export function runBuild44273({root, command, modelGuardHelper}) {
  const owner = modelOwner44273(root);
  let source = readRendererModule(owner);
  for (const contract of [build44273.ownerFunction, build44273.selectionOwner, build44273.loadingOwner, build44273.loadingGateOwner, 'b=n("PsLZ")', "li=ll||\"error\"===nb"]) unique(source, contract);
  const helper = modelGuardHelper(true).replace("S7.useEffect", "b.useEffect");
  const applied = source.includes(helper) && source.includes(build44273.appliedPublication);
  if (!applied) {
    if (source.includes('MTKuseModelIdentityGuard')) throw new Error('Upstream changed: partial model guard module patch');
    unique(source, build44273.publicationBefore);
    if (command === 'apply') {
      if (!readRendererModule(rosterOwner44273(root)).includes('globalThis.__MTK_AGENT_ROSTER__=Object.freeze(')) throw new Error('Model guard requires agent-roster first');
      source = source.replace(build44273.publicationBefore, () => build44273.publicationAfter) + ";" + helper;
      if (!source.includes(helper) || !source.includes(build44273.appliedPublication)) throw new Error('Model guard insertion did not verify');
      writeRendererModule(owner, source);
    }
  }
  return {state: applied || command === 'apply' ? 'applied' : 'needs-apply', policy: '.codex/agent-roster.json', targets: [path.relative(root, owner.file)]};
}

function unique(source, contract) {
  if (source.split(contract).length !== 2) throw new Error(`Upstream changed: model guard module contract is not unique: ${contract}`);
}
