import assert from "node:assert/strict";
import {parse} from "acorn";

export function probeAttribution47485(source, helper) {
  assert.ok(source.includes('MTKcrossTaskState=n("KQsa")') && source.includes('MTKthreadAtoms=n("qFGj")'), "state bindings refer to the actual stock modules");
  assert.ok(source.includes('MTKtitleAtom=MTKthreadAtoms.QR,MTKsourceThreadAtom=MTKthreadAtoms.hO'), "title and source metadata use their stock exports");
  const node = parse(source, {ecmaVersion: "latest"}).body.find(node => node.type === "FunctionDeclaration" && node.id.name === "tv");
  assert.ok(node, "delegated-message component owner");
  const component = source.slice(node.start, node.end);
  const titleAtom = Symbol("title"), metadataAtom = Symbol("source metadata");
  const cacheSize=component.includes("o=(0,l.c)(21)")?21:19;
  const cache = Array(cacheSize).fill(Symbol.for("react.memo_cache_sentinel"));
  let title = "Ada — Coordination", summary = {cwd: "/projects/source"};
  const navigate = route => { assert.equal(route, "/local/source-id"); };
  const state = {_(atom, key) {
    if(atom===null)return null;
    assert.deepEqual(key, {hostId: "local", threadId: "source-id"});
    if (atom === titleAtom) return title;
    assert.equal(atom, metadataAtom, "no permissive fake state lookup");
    return summary == null ? null : {summary};
  }};
  const jsx = {Fragment: "fragment", jsx: (type, props) => ({type, props}), jsxs: (type, props) => ({type, props})};
  const values={i:{c(size){assert.equal(size,cacheSize);return cache}},MTKcrossTaskState:state,r:jsx,m:{Ic:()=>navigate},p:{uL:id=>id,cb:id=>"/local/"+id},tf:{v:(id,host)=>{assert.equal(host,"local");return "/local/"+id}},tr:{C:"Codex"},tc:{A:"app"},tn:{B:"asset"},tu:{A:"app"},F:{b:"app"},f:{A:"translated-label"},ed:"bubble-wrapper",ty:"native-label",MTKtitleAtom:titleAtom,MTKsourceThreadAtom:metadataAtom,d:{N:()=>null},a:{W:()=>null},tg:"native-source-label",MTKtinrelayPointerNode:()=>null};
  const render=Function(...Object.keys(values),`${helper};${component};return tv`)(...Object.values(values));
  const props = {conversationId: "receiver-id", sourceThreadId: "source-id", message: "test", sentAtMs: 1, cwd: "/projects/receiver", hostId: "local"};
  title=null;
  assert.equal(render(props).props.onLabelClick,undefined,"unresolved labels keep the native label link without an enclosing button");
  title="Ada — Coordination";
  let result = render(props);
  assert.equal(result.props.label.props.children.at(-1).props.children, "Ada");
  assert.equal(result.props.alignment, "end", "incoming task messages stay right-aligned");
  assert.ok(result.props.accentColor.includes("interactive-bg-accent-muted-context"));
  result.props.onLabelClick();
  title = "search implementation agent";
  summary = {cwd: "/projects/example-search"};
  result = render(props);
  assert.equal(result.props.label.props.children.at(-1).props.children, "example-search/search implementation agent", "title hydration invalidates the cached bubble and uses the sender's project");
  summary = null;
  result = render(props);
  assert.equal(result.props.label.props.children.at(-1).props.children, title, "missing source metadata does not borrow the receiver's project");
  console.log("build-47485 cross-task attribution behavior probe passed");
}
