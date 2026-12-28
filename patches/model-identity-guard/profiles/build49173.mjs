import path from "node:path";
import {readRendererModule, writeRendererModule} from "../../../src/renderer-module.mjs";
import {rosterOwner49173} from "../../agent-roster/profiles/build49173.mjs";

export const build49173 = {
  ownerFunction: "function e3({serviceTierDefaults:e,conversationId:t,hasThreadResumeFailed:n=!1,",
  selectionOwner: "{models:nR,selectedModelId:nF,reserveCatalogModel:nD}=(tw=nd?.modelsForPicker(nO?.models)??nO?.models,t_=ej.b(tw,t7)??ej.b(tw,ev.p),tk=nx?t_?.model??t7:ng,tx=nk?tw?.filter(({model:e})=>e!==eg.q):tw,",
  loadingOwner: "nd?.isLoading===!0||!eS.S(nA)",
  loadingGateOwner: "isModelSettingsLoading:lm}=(tI=",
  publicationBefore: "lE=eJ.t(nm.reasoningEffort,lI),lS=",
  publicationAfter: 'lE=eJ.t(nm.reasoningEffort,lI),MTKmodelIdentityGuardHook=MTKuseModelIdentityGuard(lm?null:t,nF,lE),lS=',
  appliedPublication: 'MTKmodelIdentityGuardHook=MTKuseModelIdentityGuard(lm?null:t,nF,lE)',
  reactAlias: "y"
};

export function modelOwner49173(root) {
  return {file: path.join(root, "webview/assets/async/122011.3c9ec7e5cd.js"), id: "Vmar", parameters: ["e", "t", "n"]};
}

export function runBuild49173({root, command, modelGuardHelper}) {
  const owner = modelOwner49173(root);
  let source = readRendererModule(owner);
  for (const contract of [build49173.ownerFunction, build49173.selectionOwner, build49173.loadingOwner, build49173.loadingGateOwner, `${build49173.reactAlias}=n("PsLZ")`, 'eS=n("auBd")', 'eJ=n("VGAP")', "lp=lm||\"error\"===nA"]) unique(source, contract);
  const helper = modelGuardHelper(true).replace("S7.useEffect", `${build49173.reactAlias}.useEffect`);
  const applied = source.includes(helper) && source.includes(build49173.appliedPublication);
  if (!applied) {
    if (source.includes('MTKuseModelIdentityGuard')) throw new Error('Upstream changed: partial model guard module patch');
    unique(source, build49173.publicationBefore);
    if (command === 'apply') {
      if (!readRendererModule(rosterOwner49173(root)).includes('globalThis.__MTK_AGENT_ROSTER__=Object.freeze(')) throw new Error('Model guard requires agent-roster first');
      source = source.replace(build49173.publicationBefore, () => build49173.publicationAfter) + ";" + helper;
      if (!source.includes(helper) || !source.includes(build49173.appliedPublication)) throw new Error('Model guard insertion did not verify');
      writeRendererModule(owner, source);
    }
  }
  return {state: applied || command === 'apply' ? 'applied' : 'needs-apply', policy: '.codex/agent-roster.json', targets: [path.relative(root, owner.file)]};
}

function unique(source, contract) {
  if (source.split(contract).length !== 2) throw new Error(`Upstream changed: model guard module contract is not unique: ${contract}`);
}
