import assert from "node:assert/strict";
import {parse} from "acorn";
import path from "node:path";
import {readRendererModule} from "../src/renderer-module.mjs";

export function probeUnifiedReasoning33106(root) {
  const read=(file,id)=>readRendererModule({file:path.join(root,"webview/assets/async",file),id,parameters:["e","t","n"]});
  const source=read("407859.5bc662e7bb.js","toTV"),nodes=[];
  walk(parse(source,{ecmaVersion:"latest"}),node=>nodes.push(node));
  const group=nodes.find(node=>node.type==="FunctionDeclaration"&&node.id.name==="eN"),groupNodes=[];
  walk(group,node=>groupNodes.push(node));
  const collapsed=groupNodes.find(node=>node.type==="VariableDeclarator"&&node.id.name==="el");
  const decide=Function("J","b","MTKreasoningRetained","MTKreasoningManuallyCollapsed",
    "return "+source.slice(collapsed.init.start,collapsed.init.end));
  assert.equal(decide(false,{},true,false),false,"unified completed reasoning stays open for an opted-in chat");
  assert.equal(decide(false,{},false,false),true,"ordinary unified groups retain their native default");
  const props=groupNodes.find(node=>node.type==="ObjectExpression"&&node.properties.some(p=>p.key.name==="persistedCollapsed"));
  const defaultOpen=props.properties.find(p=>p.key.name==="defaultExpanded");
  assert.ok(defaultOpen,"unscoped groups also receive the exact-task default");
  assert.equal(Function("MTKreasoningRetained","return "+source.slice(defaultOpen.value.start,defaultOpen.value.end))(true),true);
  const callback=groupNodes.find(node=>node.type==="ArrowFunctionExpression"&&source.slice(node.start,node.end).includes("w.L"));
  const disclosure=load(read("407859.5bc662e7bb.js","IgqH"),"Z");
  const stateModule=read("835890.430da329e8.js","y0FK");
  const stateExports={};
  const loader=id=>id==="Q840"?{vP:(_parent,initial)=>({initial}),i1:(_parent,selector)=>selector}:{$:{}};
  loader.d=(_target,_getters,values)=>Object.assign(stateExports,values);
  Function("n","t",stateModule)(loader,{});
  const scope={value:undefined,set(atom,update){this.value=update(this.value??atom.initial)},get(atom){return this.value??atom.initial}};
  const expanded=key=>stateExports.v(key,{get:atom=>scope.get(atom)});
  const toggle=Function("w","b","Q","return ("+source.slice(callback.start,callback.end)+")")(stateExports,scope,"group:reasoning");
  const scoped=retained=>disclosure.render({canExpand:true,defaultExpanded:retained,
    persistedCollapsed:decide(expanded("group:reasoning"),scope,retained,expanded("mtk:collapsed:group:reasoning")),onSetCollapsed:toggle});
  assert.equal(scoped(true).expanded,true);
  scoped(true).onToggle();
  assert.equal(scoped(true).expanded,false,"manual fold wins over the policy");
  disclosure.remount();
  assert.equal(scoped(true).expanded,false,"manual fold survives a disclosure remount in the native turn scope");
  scoped(true).onToggle();
  assert.equal(scoped(true).expanded,true,"manual reopen survives subsequent renders");
  assert.equal(scoped(false).expanded,true,"disabling the policy preserves native manual expansion");
  scoped(false).onToggle();
  assert.equal(scoped(false).expanded,false);
  assert.equal(scoped(true).expanded,false,"a manual fold remains honored when policy is enabled later");
  disclosure.remount();
  const unscoped=()=>disclosure.render({canExpand:true,defaultExpanded:true,persistedCollapsed:decide(undefined,null,true,false)});
  assert.equal(unscoped().expanded,true);
  unscoped().onToggle();
  assert.equal(unscoped().expanded,false,"unscoped native local toggles remain usable");
  const helperStart=source.indexOf("const MTKreasoningNoopSubscribe="),helperEnd=source.indexOf("function eN(");
  assert.ok(helperStart>=0&&helperStart<helperEnd);
  let keep=true;
  const hook=Function("i","globalThis",source.slice(helperStart,helperEnd)+";return MTKuseReasoningRetention")(
    {useSyncExternalStore:(_subscribe,snapshot)=>snapshot()},
    {__MTK_AGENT_ROSTER__:{match:(_title,id)=>id==="kept"?{data:{keepReasoningOpen:keep}}:null}});
  assert.equal(hook("kept"),true);assert.equal(hook("ordinary"),false);
  keep=false;assert.equal(hook("kept"),false,"the unified owner follows roster policy updates");
}

function load(source,exportName) {
  let state,initialized=false;
  const exports={},jsx={jsx:(type,props)=>({type,props})},react={useState(initial){if(!initialized){state=initial;initialized=true}return[state,value=>{state=value}]}};
  const imports={ABep:jsx,QosV:{c:n=>Array(n).fill(Symbol())},zd8w:react,MFk9:{o:"icon"},HBzQ:{m:"disclosure"},JGoU:{n:"container"}};
  const loader=id=>imports[id]??{};
  loader.d=(_target,_getters,values)=>Object.assign(exports,values);
  Function("n","t",source)(loader,{});
  return {render(props){const result=exports[exportName](props);return result.props.children.props.disclosure},remount(){initialized=false}};
}
function walk(node,visit){if(!node||typeof node!=="object")return;if(node.type)visit(node);for(const value of Object.values(node))if(Array.isArray(value))value.forEach(child=>walk(child,visit));else if(value&&typeof value==="object")walk(value,visit)}
