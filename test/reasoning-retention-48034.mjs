import assert from "node:assert/strict";
import {parse} from "acorn";
import path from "node:path";
import {readRendererModule} from "../src/renderer-module.mjs";

export function probeUnifiedReasoning48034(root) {
  const read=(file,id)=>readRendererModule({file:path.join(root,"webview/assets/async",file),id,parameters:["e","t","n"]});
  const source=read("509236.9d5822ab29.js","crOc"),nodes=[];
  walk(parse(source,{ecmaVersion:"latest"}),node=>nodes.push(node));
  const part=node=>source.slice(node.start,node.end);
  const group=nodes.find(n=>n.type==='FunctionDeclaration'&&n.id.name==='e$');
  const render=part(group);
  assert.ok(render.includes('MTKretained=MTKuseReasoningRetention(q)'));
  assert.ok(render.includes('b[54]!==MTKdisclosure')&&render.includes('...MTKdisclosure,onExpand:v')&&render.includes('b[54]=MTKdisclosure'));
  const decide=Function('return ('+part(nodes.find(n=>n.type==='FunctionDeclaration'&&n.id.name==='MTKgroupDisclosure'))+')')();
  const disclosure=load(read("509236.9d5822ab29.js","fxh3"),"Z");
  const stateModule=readRendererModule({file:path.join(root,"webview/assets/async/509236.9d5822ab29.js"),id:"iUFZ",parameters:["e","t","n"]});
  const stateExports={},entries=new Map,scope={value:{turnKey:"fixture"},resolve(atom,key){key=JSON.stringify(key);return {set(value){entries.set(key,value)},get(){return entries.get(key)??atom.initial()}}}};
  const local=[];
  let slot=0;
  function useState(initial){
    const index=slot++;
    if(!(index in local))local[index]=initial;
    return [local[index],value=>{local[index]=value}];
  }
  const loader=id=>({fsOb:{b:(_parent,initial)=>({initial}),W:(atom,key)=>atom?scope.resolve(atom,key).get():null},blRf:{N:v=>v},tB0X:{c:n=>Array(n).fill(Symbol())},PsLZ:{useState}}[id]??{$:{}});
  loader.d=(_target,_getters,values)=>Object.assign(stateExports,values);
  Function("n","t",stateModule)(loader,{});
  const scoped=retained=>disclosure.render({canExpand:true,...decide(stateExports.p(scope,'group:reasoning'),retained,...stateExports.i(scope,'mtk:collapsed:group:reasoning',false))});
  assert.equal(scoped(false).expanded,false,'ordinary groups use stock state');
  assert.equal(scoped(true).expanded,true,'retention takes effect on policy change');
  scoped(true).onToggle();assert.equal(scoped(true).expanded,false,'manual fold wins');
  disclosure.remount();assert.equal(scoped(true).expanded,false,'manual fold survives remount');
  scoped(true).onToggle();assert.equal(scoped(true).expanded,true);
  assert.equal(scoped(false).expanded,true,'manual expansion survives disabling policy');
  scoped(false).onToggle();assert.equal(scoped(false).expanded,false);
  assert.equal(scoped(true).expanded,false,'manual collapse survives enabling policy');
  local.length=0;
  disclosure.remount();
  const unscoped=()=>{
    slot=0;
    return disclosure.render({canExpand:true,...decide(stateExports.p(null,'group'),true,
      ...stateExports.i(null,'mtk:collapsed:group',false))});
  };
  assert.equal(unscoped().expanded,true);
  unscoped().onToggle();
  assert.equal(unscoped().expanded,false,'manual fold works without a persisted scope');
  unscoped().onToggle();
  assert.equal(unscoped().expanded,true,'manual reopen works without a persisted scope');
  const helperStart=source.indexOf("const MTKreasoningNoopSubscribe="),helperEnd=source.indexOf("function e$(");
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
  const imports={Kkz8:jsx,on57:{A:(...v)=>v.filter(Boolean).join(" ")},tB0X:{c:n=>Array(n).fill(Symbol())},PsLZ:react,qvXg:{o:"icon"},qtQz:{m:"disclosure"},g60x:{n:"container"}};
  const loader=id=>imports[id]??{};
  loader.d=(_target,_getters,values)=>Object.assign(exports,values);
  Function("n","t",source)(loader,{});
  return {render(props){const result=exports[exportName](props);return result.props.children.props.disclosure},remount(){initialized=false}};
}
function walk(node,visit){if(!node||typeof node!=="object")return;if(node.type)visit(node);for(const value of Object.values(node))if(Array.isArray(value))value.forEach(child=>walk(child,visit));else if(value&&typeof value==="object")walk(value,visit)}
