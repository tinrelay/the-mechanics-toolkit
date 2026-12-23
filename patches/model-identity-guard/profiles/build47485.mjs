import path from "node:path";
import {readRendererModule, writeRendererModule} from "../../../src/renderer-module.mjs";
import {rosterOwner47485} from "../../agent-roster/profiles/build47485.mjs";

export const build47485 = {
  ownerFunction: "function e3({serviceTierDefaults:e,conversationId:t,hasThreadResumeFailed:n=!1,",
  selectionOwner: "{models:nR,selectedModelId:nF,reserveCatalogModel:nD}=(tw=nd?.modelsForPicker(nO?.models)??nO?.models,t_=ej.b(tw,t7)??ej.b(tw,ev.p),tk=nx?t_?.model??t7:ng,tx=nk?tw?.filter(({model:e})=>e!==eg.q):tw,",
  loadingOwner: "nd?.isLoading===!0||!eS.S(nA)",
  loadingGateOwner: "isModelSettingsLoading:lm}=(tI=",
  publicationBefore: "lE=eJ.t(nm.reasoningEffort,lI),lS=",
  publicationAfter: 'lE=eJ.t(nm.reasoningEffort,lI),MTKmodelIdentityGuardHook=MTKuseModelIdentityGuard(lm?null:t,nF,lE),lS=',
  appliedPublication: 'MTKmodelIdentityGuardHook=MTKuseModelIdentityGuard(lm?null:t,nF,lE)',
  reactAlias: "y"
};

export function modelOwner47485(root) {
  return {file: path.join(root, "webview/assets/async/122011.3c9ec7e5cd.js"), id: "Vmar", parameters: ["e", "t", "n"]};
}

export function runBuild47485({root, command, modelGuardHelper}) {
  const owner = modelOwner47485(root);
  let source = readRendererModule(owner);
  for (const contract of [build47485.ownerFunction, build47485.selectionOwner, build47485.loadingOwner, build47485.loadingGateOwner, `${build47485.reactAlias}=n("PsLZ")`, 'eS=n("auBd")', 'eJ=n("VGAP")', "lp=lm||\"error\"===nA"]) unique(source, contract);
  const helper = modelGuardHelper(true).replace("S7.useEffect", `${build47485.reactAlias}.useEffect`);
  const applied = source.includes(helper) && source.includes(build47485.appliedPublication);
  if (!applied) {
    if (source.includes('MTKuseModelIdentityGuard')) throw new Error('Upstream changed: partial model guard module patch');
    unique(source, build47485.publicationBefore);
    if (command === 'apply') {
      if (!readRendererModule(rosterOwner47485(root)).includes('globalThis.__MTK_AGENT_ROSTER__=Object.freeze(')) throw new Error('Model guard requires agent-roster first');
      source = source.replace(build47485.publicationBefore, () => build47485.publicationAfter) + ";" + helper;
      if (!source.includes(helper) || !source.includes(build47485.appliedPublication)) throw new Error('Model guard insertion did not verify');
      writeRendererModule(owner, source);
    }
  }
  return {state: applied || command === 'apply' ? 'applied' : 'needs-apply', policy: '.codex/agent-roster.json', targets: [path.relative(root, owner.file)]};
}

function unique(source, contract) {
  if (source.split(contract).length !== 2) throw new Error(`Upstream changed: model guard module contract is not unique: ${contract}`);
}
