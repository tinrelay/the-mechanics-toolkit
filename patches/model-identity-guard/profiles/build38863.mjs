import path from "node:path";
import {readRendererModule, writeRendererModule} from "../../../src/renderer-module.mjs";
import {rosterOwner38863} from "../../agent-roster/profiles/build38863.mjs";

export const build38863 = {
  ownerFunction: "function eH(e){let",
  selectionOwner: "nH=nN?nZ?.model??nd:nk,nJ=nj?nQ?.filter(e9):nQ;",
  loadingOwner: "la=nw?.isLoading===!0||!(0,ew.SO)(nK)||tM",
  loadingGateOwner: "tR=tk&&!nI&&!nN,",
  publicationBefore: "tW=(0,e$.MD)(nx.reasoningEffort,tF),tD=",
  publicationAfter: 'tW=(0,e$.MD)(nx.reasoningEffort,tF),MTKmodelIdentityGuardHook=MTKuseModelIdentityGuard(tk?null:lR,nH,tW),tD=',
  appliedPublication: 'MTKmodelIdentityGuardHook=MTKuseModelIdentityGuard(tk?null:lR,nH,tW)',
  reactAlias: "v"
};

export function modelOwner38863(root) {
  return {file: path.join(root, "webview/assets/async/440541.547c4916e6.js"), id: "AKdv", parameters: ["e", "l", "n"]};
}

export function runBuild38863({root, command, modelGuardHelper}) {
  const owner = modelOwner38863(root);
  let source = readRendererModule(owner);
  for (const contract of [build38863.ownerFunction, build38863.selectionOwner, build38863.loadingOwner, build38863.loadingGateOwner, 'v=n("AApV")', "lE=(0,o.c)(172)"]) unique(source, contract);
  const helper = modelGuardHelper(true).replace("S7.useEffect", "v.useEffect");
  const applied = source.includes(helper) && source.includes(build38863.appliedPublication);
  if (!applied) {
    if (source.includes('MTKuseModelIdentityGuard')) throw new Error('Upstream changed: partial model guard module patch');
    unique(source, build38863.publicationBefore);
    if (command === 'apply') {
      if (!readRendererModule(rosterOwner38863(root)).includes('globalThis.__MTK_AGENT_ROSTER__=Object.freeze(')) throw new Error('Model guard requires agent-roster first');
      source = source.replace(build38863.publicationBefore, () => build38863.publicationAfter) + ";" + helper;
      if (!source.includes(helper) || !source.includes(build38863.appliedPublication)) throw new Error('Model guard insertion did not verify');
      writeRendererModule(owner, source);
    }
  }
  return {state: applied || command === 'apply' ? 'applied' : 'needs-apply', policy: '.codex/agent-roster.json', targets: [path.relative(root, owner.file)]};
}

function unique(source, contract) {
  if (source.split(contract).length !== 2) throw new Error(`Upstream changed: model guard module contract is not unique: ${contract}`);
}
