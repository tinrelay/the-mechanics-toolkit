import path from "node:path";
import {readRendererModule, writeRendererModule} from "../../../src/renderer-module.mjs";

export function attributionOwner33106(root) {
  return {file: path.join(root, "webview/assets/async/407859.5bc662e7bb.js"), id: "TFbU", parameters: ["e", "t", "n"]};
}

export const attribution33106 = {
  owner: 'function e2(e){let t,n,l,s,r=(0,i.c)(14),',
  appliedOwner: 'function e2(e){let t,n,l,s,r=(0,i.c)(15),',
  metadataBefore: 'b=(0,p.Zp)();return r[0]',
  metadataAfter: 'b=(0,p.Zp)();let MTKtitle=(0,MTKcrossTaskState._U)(MTKtitleAtom,{hostId:y,threadId:c}),MTKsourceState=(0,MTKcrossTaskState._U)(MTKsourceThreadAtom,{hostId:y,threadId:c}),MTKsourceTask=y==="local"&&MTKsourceState!=null?{kind:"local",summary:MTKsourceState.summary}:null,MTKresolvedSender=MTKsenderFromSource(MTKtitle,MTKsourceTask,c);return r[0]',
  bindings: 'const MTKtitleAtom=tm.HX,MTKsourceThreadAtom=tm.ok,MTKcrossTaskState=c;',
  accent: 'const MTKdelegatedAccentColor=`var(--color-token-interactive-bg-accent-muted-context,rgba(51,156,255,.1))`;'
};

export function runBuild33106({root, command, currentHelper, attributionLabel}) {
  const owner = attributionOwner33106(root);
  let source = readRendererModule(owner);
  for (const contract of ['c=n("Q840")', 'tm=n("tl5a")', 'sourceThreadId:c,sourceHostId:u,message:h,sentAtMs:f,cwd:g,hostId:x,', 'alignment:y,accentColor:u,message:p,', 'y=void 0===d?"end":d']) unique(source, contract);
  const fields = {file: path.join(root, "webview/assets/async/400187.2ef54b8a93.js"), id: "tl5a", parameters: ["e", "t", "n"]};
  const metadata = readRendererModule(fields);
  for (const contract of ['HX:()=>te,', 'ok:()=>A.ok', 'te=(0,a.i1)(B.u,', "\"loaded\"?n.title:ts(t(Y.Ns,e))"]) unique(metadata, contract);
  const helper = currentHelper() + attribution33106.accent;
  const applied = source.includes(helper) && (source.includes(attribution33106.appliedOwner) || source.includes(attribution33106.appliedOwner.replace('(15)', '(17)')) && source.includes('r[15]!==MTKtitle||r[16]!==c') && source.includes('paletteSourceTitle:MTKtitle,paletteSourceId:c')) && source.includes(attribution33106.metadataAfter) && source.includes(attribution33106.bindings);
  if (!applied) {
    if (source.includes('MTKresolvedSender') || source.includes('function MTKsender(')) throw new Error('Upstream changed: partial attribution module patch');
    const label = attributionLabel('a', 'n', 't');
    const replacements = [
      [attribution33106.owner, helper + attribution33106.appliedOwner],
      [attribution33106.metadataBefore, attribution33106.metadataAfter],
      [',r[1]=n):n=r[1],r[2]!==b', ',r[1]=n):n=r[1],'+label.slice(0,-1)+',r[2]!==b'],
      ['r[12]!==l?(s=(0,a.jsx)(ee,', 'r[12]!==l||r[14]!==n?(s=(0,a.jsx)(ee,'],
      ['compactActions:w,onLabelClick:l}),r[6]=w', 'compactActions:w,onLabelClick:l,alignment:`end`,accentColor:MTKdelegatedAccentColor}),r[6]=w'],
      ['r[12]=l,r[13]=s', 'r[12]=l,r[14]=n,r[13]=s']
    ];
    for (const [before] of replacements) unique(source, before);
    if (command === 'apply') {
      for (const [before, after] of replacements) source = source.replace(before, () => after);
      source += ';'+attribution33106.bindings;
      if (!source.includes(helper) || !source.includes(attribution33106.metadataAfter)) throw new Error('Attribution helper insertion did not verify');
      writeRendererModule(owner, source);
    }
  }
  return {state: applied || command === 'apply' ? 'applied' : 'needs-apply', targets: [path.relative(root, owner.file)]};
}

function unique(source, contract) {
  if (source.split(contract).length !== 2) throw new Error(`Upstream changed: attribution module contract is not unique: ${contract}`);
}
