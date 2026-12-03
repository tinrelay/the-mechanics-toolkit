import path from "node:path";
import {readRendererModule, writeRendererModule} from "../../../src/renderer-module.mjs";
import {rosterOwner33106} from "../../agent-roster/profiles/build33106.mjs";

export const build33106 = {
  ownerFunction: "M:function(e){let",
  selectionOwner: "nq=nI?nF?.model??ns:nx,nW=nA?nN?.filter(ez):nN;",
  loadingOwner: "e4=nM?.isLoading===!0||!(0,er.SO)(nU)||nw.isLoading||\"pending\"===to",
  loadingGateOwner: "let td=e4,tu=td&&!nM?.isAeon&&!nI,",
  publicationBefore: "tA=(0,ek.MD)(nw.reasoningEffort,tM),tI=",
  publicationAfter: 'tA=(0,ek.MD)(nw.reasoningEffort,tM),MTKmodelIdentityGuardHook=MTKuseModelIdentityGuard(td?null:lO,nq,tA),tI=',
  appliedPublication: 'MTKmodelIdentityGuardHook=MTKuseModelIdentityGuard(td?null:lO,nq,tA)',
  reactAlias: "g"
};

export function modelOwner33106(root) {
  return {file: path.join(root, "webview/assets/async/79584.579e004c8f.js"), id: "cyhU", parameters: ["e", "l", "n"]};
}

export function runBuild33106({root, command, modelGuardHelper}) {
  const owner = modelOwner33106(root);
  let source = readRendererModule(owner);
  for (const contract of [build33106.ownerFunction, build33106.selectionOwner, build33106.loadingOwner, build33106.loadingGateOwner, 'g=n("zd8w")', "lR=(0,o.c)(216)"]) unique(source, contract);
  const helper = modelGuardHelper(true).replace("S7.useEffect", "g.useEffect");
  const applied = source.includes(helper) && source.includes(build33106.appliedPublication);
  if (!applied) {
    if (source.includes('MTKuseModelIdentityGuard')) throw new Error('Upstream changed: partial model guard module patch');
    unique(source, build33106.publicationBefore);
    if (command === 'apply') {
      if (!readRendererModule(rosterOwner33106(root)).includes('globalThis.__MTK_AGENT_ROSTER__=Object.freeze(')) throw new Error('Model guard requires agent-roster first');
      source = source.replace(build33106.publicationBefore, () => build33106.publicationAfter) + ";" + helper;
      if (!source.includes(helper) || !source.includes(build33106.appliedPublication)) throw new Error('Model guard insertion did not verify');
      writeRendererModule(owner, source);
    }
  }
  return {state: applied || command === 'apply' ? 'applied' : 'needs-apply', policy: '.codex/agent-roster.json', targets: [path.relative(root, owner.file)]};
}

function unique(source, contract) {
  if (source.split(contract).length !== 2) throw new Error(`Upstream changed: model guard module contract is not unique: ${contract}`);
}
