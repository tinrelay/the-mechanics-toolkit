import path from "node:path";
import {readRendererModule, writeRendererModule} from "../../../src/renderer-module.mjs";
import {rosterOwner33981} from "../../agent-roster/profiles/build33981.mjs";

export const build33981 = {
  ownerFunction: "M:function(e){let",
  selectionOwner: "nV=n_?nQ?.model??nc:nk,nJ=nP?nB?.filter(ez):nB;",
  loadingOwner: "e9=nI?.isLoading===!0||!(0,es.SO)(nN)||ny.isLoading||\"pending\"===tf",
  loadingGateOwner: "let tv=e9,tb=tv&&!nI?.isAeon&&!n_,",
  publicationBefore: "t_=(0,eT.MD)(ny.reasoningEffort,tk),tC=",
  publicationAfter: 't_=(0,eT.MD)(ny.reasoningEffort,tk),MTKmodelIdentityGuardHook=MTKuseModelIdentityGuard(tv?null:lN,nV,t_),tC=',
  appliedPublication: 'MTKmodelIdentityGuardHook=MTKuseModelIdentityGuard(tv?null:lN,nV,t_)',
  reactAlias: "h"
};

export function modelOwner33981(root) {
  return {file: path.join(root, "webview/assets/async/79584.10efd1859d.js"), id: "cyhU", parameters: ["e", "l", "n"]};
}

export function runBuild33981({root, command, modelGuardHelper}) {
  const owner = modelOwner33981(root);
  let source = readRendererModule(owner);
  for (const contract of [build33981.ownerFunction, build33981.selectionOwner, build33981.loadingOwner, build33981.loadingGateOwner, 'h=n("zd8w")', "lR=(0,o.c)(269)"]) unique(source, contract);
  const helper = modelGuardHelper(true).replace("S7.useEffect", "h.useEffect");
  const applied = source.includes(helper) && source.includes(build33981.appliedPublication);
  if (!applied) {
    if (source.includes('MTKuseModelIdentityGuard')) throw new Error('Upstream changed: partial model guard module patch');
    unique(source, build33981.publicationBefore);
    if (command === 'apply') {
      if (!readRendererModule(rosterOwner33981(root)).includes('globalThis.__MTK_AGENT_ROSTER__=Object.freeze(')) throw new Error('Model guard requires agent-roster first');
      source = source.replace(build33981.publicationBefore, () => build33981.publicationAfter) + ";" + helper;
      if (!source.includes(helper) || !source.includes(build33981.appliedPublication)) throw new Error('Model guard insertion did not verify');
      writeRendererModule(owner, source);
    }
  }
  return {state: applied || command === 'apply' ? 'applied' : 'needs-apply', policy: '.codex/agent-roster.json', targets: [path.relative(root, owner.file)]};
}

function unique(source, contract) {
  if (source.split(contract).length !== 2) throw new Error(`Upstream changed: model guard module contract is not unique: ${contract}`);
}
