import fs from "node:fs";
import path from "node:path";

export function mainProcessAsset(root) {
  const build = path.join(root, ".vite/build");
  const legacy = fs.readdirSync(build).filter(name => /^main-.*\.js$/.test(name));
  const profiles = [{version: "26.1201.41126", build: "33981", chunk: 916, hash: "3539fd2a37f1bebe", bootstrapChunk: 719, bootstrap: "fc71538768f4be45", module: 46455, loaderModule: 9319, logger: "ewn", logging: "tb"}];
  if (legacy.length === 1 && !profiles.some(profile => fs.existsSync(path.join(build, `early-bootstrap-${profile.chunk}-${profile.hash}.js`)))) return path.join(build, legacy[0]);
  if (legacy.length !== 0) throw new Error("Upstream changed: ambiguous main-process assets");
  const manifest = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
  const profile = profiles.find(profile => profile.version === manifest.version && profile.build === String(manifest.codexBuildNumber));
  if (profile == null) throw new Error("Upstream changed: unrecognized main-process package");
  const currentFile = path.join(build, `early-bootstrap-${profile.chunk}-${profile.hash}.js`);
  const entry = fs.readFileSync(path.join(build, "early-bootstrap.js"), "utf8");
  const bootstrap = fs.readFileSync(path.join(build, `early-bootstrap-${profile.bootstrapChunk}-${profile.bootstrap}.js`), "utf8");
  const source = fs.readFileSync(currentFile, "utf8");
  if (manifest.main !== ".vite/build/early-bootstrap.js" ||
      !entry.includes(`${profile.bootstrapChunk}:"${profile.bootstrap}"`) || !entry.includes(`${profile.chunk}:"${profile.hash}"`) ||
      !(bootstrap.includes(`let{loadMain:e}=await a.e(${profile.chunk}).then(()=>a(${profile.loaderModule})),{runMainAppStartup:t}=await e();await t()`) && source.includes(`loadMain:function(){return Promise.resolve().then(()=>r(${profile.module}))}`)) ||
      !source.startsWith(`exports.ids=[${profile.chunk}],exports.modules={`) ||
      !source.includes(`let ${profile.logger}=(0,${profile.logging}.vB9)("electron-message-handler")`)) {
    throw new Error("Upstream changed: unrecognized main-process bootstrap owner");
  }
  return currentFile;
}

export function mainMessageAnchor(source) {
  return isWebpackMain(source)
    ? 'case"electron-add-new-workspace-root-option":'
    : "case`electron-add-new-workspace-root-option`:";
}

export function mainLoggerOwner(source) {
  const pattern = isWebpackMain(source)
    ? /let ewn=\(0,tb\.vB9\)\("electron-message-handler"\)/g
    : /var [$\w]+=[$\w]+\.(?:i|Lt|a)\(`electron-message-handler`\)/g;
  const owners = [...source.matchAll(pattern)];
  if (owners.length !== 1) throw new Error("Upstream changed: main logger owner is not unique");
  return owners[0];
}

export function isWebpackMain(source) {
  return source.startsWith("exports.ids=[100],exports.modules={") || source.startsWith("exports.ids=[916],exports.modules={");
}
