import fs from "node:fs";
import path from "node:path";

export function mainProcessAsset(root) {
  const build = path.join(root, ".vite/build");
  const legacy = fs.readdirSync(build).filter(name => /^main-.*\.js$/.test(name));
  const profiles = [{version: "26.1215.22330", build: "43690", chunk: 134, hash: "240d1bfc12bd2703", bootstrapChunk: 733, bootstrap: "091d54315cd752d4", module: 52325, loaderModule: 82413, logger: "exI", logging: "tN"}];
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
      !(bootstrap.includes(`let{loadMain:i}=await a.e(${profile.chunk}).then(()=>a(${profile.loaderModule})),{runMainAppStartup:o}=await i();e.startPreloadQuietPeriod(u),await o("startup-task"===eb)`) && source.includes(`loadMain:function(){return Promise.resolve().then(()=>r(${profile.module}))}`)) ||
      !source.startsWith(`exports.ids=[${profile.chunk}],exports.modules={`) ||
      !source.includes(`let ${profile.logger}=${profile.logging}.v("electron-message-handler")`)) {
    throw new Error("Upstream changed: unrecognized main-process bootstrap owner");
  }
  return currentFile;
}

export function mainMessageAnchor(source) {
  return isWebpackMain(source)
    ? 'case"log-message":'
    : "case`electron-add-new-workspace-root-option`:";
}

export function mainLoggerOwner(source) {
  const pattern = isWebpackMain(source)
    ? /let exI=tN\.v\("electron-message-handler"\)/g
    : /var [$\w]+=[$\w]+\.(?:i|Lt|a)\(`electron-message-handler`\)/g;
  const owners = [...source.matchAll(pattern)];
  if (owners.length !== 1) throw new Error("Upstream changed: main logger owner is not unique");
  return owners[0];
}

export function isWebpackMain(source) {
  return source.startsWith("exports.ids=[100],exports.modules={") || source.startsWith("exports.ids=[134],exports.modules={");
}
