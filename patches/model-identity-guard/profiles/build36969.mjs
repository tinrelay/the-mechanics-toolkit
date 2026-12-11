import path from "node:path";
import {readRendererModule, writeRendererModule} from "../../../src/renderer-module.mjs";
import {rosterOwner36969} from "../../agent-roster/profiles/build36969.mjs";

export const build36969 = {
  ownerFunction: "function e$(e){let",
  selectionOwner: "nB=nI?nK?.model??ns:nw,nG=nA?nq?.filter(e7):nq;",
  loadingOwner: "la=nM?.isLoading===!0||!(0,ey.SO)(nL)||ny.isLoading||\"pending\"===tc",
  loadingGateOwner: "tx=tg&&!nM?.isAeon&&!nI,",
  publicationBefore: "tR=(0,eW.MD)(ny.reasoningEffort,tk),t_=",
  publicationAfter: 'tR=(0,eW.MD)(ny.reasoningEffort,tk),MTKmodelIdentityGuardHook=MTKuseModelIdentityGuard(tg?null:lR,nB,tR),t_=',
  appliedPublication: 'MTKmodelIdentityGuardHook=MTKuseModelIdentityGuard(tg?null:lR,nB,tR)',
  reactAlias: "y"
};

export function modelOwner36969(root) {
  return {file: path.join(root, "webview/assets/async/872145.a571bbe757.js"), id: "Zmsf", parameters: ["e", "l", "n"]};
}

export function runBuild36969({root, command, modelGuardHelper}) {
  const owner = modelOwner36969(root);
  let source = readRendererModule(owner);
  for (const contract of [build36969.ownerFunction, build36969.selectionOwner, build36969.loadingOwner, build36969.loadingGateOwner, 'y=n("zd8w")', "lT=(0,o.c)(181)"]) unique(source, contract);
  const helper = modelGuardHelper(true).replace("S7.useEffect", "y.useEffect");
  const applied = source.includes(helper) && source.includes(build36969.appliedPublication);
  if (!applied) {
    if (source.includes('MTKuseModelIdentityGuard')) throw new Error('Upstream changed: partial model guard module patch');
    unique(source, build36969.publicationBefore);
    if (command === 'apply') {
      if (!readRendererModule(rosterOwner36969(root)).includes('globalThis.__MTK_AGENT_ROSTER__=Object.freeze(')) throw new Error('Model guard requires agent-roster first');
      source = source.replace(build36969.publicationBefore, () => build36969.publicationAfter) + ";" + helper;
      if (!source.includes(helper) || !source.includes(build36969.appliedPublication)) throw new Error('Model guard insertion did not verify');
      writeRendererModule(owner, source);
    }
  }
  return {state: applied || command === 'apply' ? 'applied' : 'needs-apply', policy: '.codex/agent-roster.json', targets: [path.relative(root, owner.file)]};
}

function unique(source, contract) {
  if (source.split(contract).length !== 2) throw new Error(`Upstream changed: model guard module contract is not unique: ${contract}`);
}
