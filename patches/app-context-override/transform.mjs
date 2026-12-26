import {parse} from 'acorn';
import {createHash} from 'node:crypto';
import {instructionNoticeRuntime} from './notice-runtime.mjs';

export const instructionAsset='.vite/build/early-bootstrap-601-123723b3f74b8be0.js';
const expressionBefore='`<app-context>\n${t}\n</app-context>`';
const expressionAfter='`<app-context>\n${MTKappContextFromFile(t)}\n</app-context>`';
export const readyBefore='await tA.app.whenReady(),';
export const readyAfter='await tA.app.whenReady(),MTKcheckAppContextDefaults(tA),';

export function instructionOwner(source){
  const tree=parse(source,{ecmaVersion:'latest',sourceType:'module'});
  const expressions=tree.body.filter(n=>n.type==='ExpressionStatement').flatMap(n=>n.expression.type==='SequenceExpression'?n.expression.expressions:[n.expression]);
  const registries=expressions.filter(n=>n.type==='AssignmentExpression'&&n.left.type==='MemberExpression'&&n.left.object.name==='exports'&&n.left.property.name==='modules').map(n=>n.right);
  const properties=registries.flatMap(n=>n.type==='ObjectExpression'?n.properties:[]);
  const owners=properties.filter(n=>n.key.value===21691);
  if(registries.length!==1||owners.length!==1||owners[0].value.type!=='FunctionExpression')throw Error('Upstream changed: native instruction owner is not unique');
  const owner=owners[0].value;
  if(owner.params.map(n=>n.name).join(',')!=='e,t,r')throw Error('Upstream changed: instruction owner parameters');
  const body=source.slice(owner.body.start+1,owner.body.end-1);
  for(const marker of ['runMainAppStartup:()=>eGp','instructionOverrides:n','n?.desktopContextSection??','desktop:`<app-context>','hostedAutomationsEnabled:o=!1'])one(body,marker);
  return{owner,body,properties};
}

// Only instruction text participates: ordinary minifier renaming does not trigger an alert.
export function instructionFingerprint(source){
  const {owner}=instructionOwner(source),nodes=owner.body.body;
  const vars=new Map(nodes.filter(n=>n.type==='VariableDeclaration').flatMap(n=>n.declarations).map(n=>[n.id.name,n.init]));
  const selected=['cL'].map(name=>{const node=vars.get(name);if(!node)throw Error('Upstream changed: missing instruction section '+name);return node});
  const builder=nodes.find(n=>n.type==='FunctionDeclaration'&&n.id?.name==='cj');
  if(!builder)throw Error('Upstream changed: missing instruction builder');
  selected.push(builder);
  const values=[];
  function visit(n){if(!n||typeof n!=='object')return;if(n.type==='Literal'&&typeof n.value==='string')values.push(n.value);if(n.type==='TemplateElement')values.push(n.value.cooked??n.value.raw);for(const v of Object.values(n))Array.isArray(v)?v.forEach(visit):typeof v==='object'&&visit(v)}
  selected.forEach(visit);
  return createHash('sha256').update(JSON.stringify(values)).digest('hex');
}

export function runtimeHelper(fingerprint){
  return `const MTKoverrideCrypto=r(78335),MTKoverrideFs=r(89477),MTKoverridePath=r(86697),MTKoverrideHome=r(11125);${instructionNoticeRuntime()}function MTKappContextWrite(e,t){let r;try{r=MTKoverrideFs.readFileSync(e,"utf8")}catch(e){if(e.code!=="ENOENT")throw e}if(r!==t){MTKoverrideFs.mkdirSync(MTKoverridePath.dirname(e),{recursive:!0,mode:448});MTKoverrideFs.writeFileSync(e,t,{mode:384})}return r}function MTKappContextFromFile(e){const t=MTKoverridePath.join((0,MTKoverrideHome.D)(),"overrides"),r=MTKoverridePath.join(t,"app-context.override.md");try{MTKappContextWrite(MTKoverridePath.join(t,"app-context.default.md"),e)}catch(e){console.warn("[TMTK] Cannot refresh default app context",e.message)}try{return MTKoverrideFs.readFileSync(r,"utf8")}catch(t){if(t.code==="ENOENT")return e;throw Error("Cannot read app-context override: "+r,{cause:t})}}async function MTKcheckAppContextDefaults(e){try{const t=MTKoverridePath.join((0,MTKoverrideHome.D)(),"overrides","app-context.state.json"),r=${JSON.stringify(fingerprint)};let n;try{n=JSON.parse(MTKoverrideFs.readFileSync(t,"utf8"))}catch(e){if(e.code!=="ENOENT"&&!(e instanceof SyntaxError))throw e}const i=()=>MTKappContextWrite(t,JSON.stringify({version:1,defaultsFingerprint:r})+"\\n");if(n?.version!==1||typeof n.defaultsFingerprint!=="string")return i();if(n.defaultsFingerprint===r)return;const a=await MTKshowInstructionNotice(e,{message:"App instructions changed",detail:"The app's bundled instructions have changed. Your custom app-context file has not been modified."});if(a?.response===0)i()}catch(e){console.warn("[TMTK] Cannot check app instruction updates",e.message)}}${toolRuntimeHelper()}`;
}

export function transformInstructions(source){
  const {owner,body}=instructionOwner(source);
  if(body.includes('function MTKappContextFromFile(')){
    // Fingerprint the original builder, not the override's own strings.
    const original=body.replace(expressionAfter,expressionBefore);
    const start=original.indexOf('const MTKoverrideCrypto=');
    if(start<0)throw Error('Partial app-context override');
    const restored=source.slice(0,owner.body.start+1)+original.slice(0,start)+source.slice(owner.body.end-1);
    const helper=runtimeHelper(instructionFingerprint(restored));
    for(const marker of [expressionAfter,helper])one(body,marker);
    return{state:'applied',source,fingerprint:instructionFingerprint(restored)};
  }
  if(body.includes('MTKappContext'))throw Error('Partial app-context override');
  one(body,expressionBefore);
  const fingerprint=instructionFingerprint(source);
  const changed=body.replace(expressionBefore,()=>expressionAfter)+runtimeHelper(fingerprint);
  return{state:'needs-apply',source:source.slice(0,owner.body.start+1)+changed+source.slice(owner.body.end-1),fingerprint};
}
function one(s,v){if(s.split(v).length!==2)throw Error('Upstream changed: app-context contract '+v.slice(0,100))}

function toolRuntimeHelper(){return String.raw`
const MTKtoolDescriptionNotices=new Set;
function MTKtoolDescriptionHash(e){return MTKoverrideCrypto.createHash("sha256").update(e).digest("hex")}
async function MTKtoolDescriptionNotice(tool,description,previous,native){
 const file=MTKoverridePath.join((0,MTKoverrideHome.D)(),"overrides","tool."+tool+".state.json");
 const fingerprint=MTKtoolDescriptionHash(description),key=file+":"+fingerprint;
 if(MTKtoolDescriptionNotices.has(key))return;
 const read=()=>{
  let state;
  try{state=JSON.parse(MTKoverrideFs.readFileSync(file,"utf8"))}
  catch(error){if(error.code!=="ENOENT"&&!(error instanceof SyntaxError))throw error}
  if(state?.version!==1||typeof state.defaultsFingerprint!=="string")return null;
  return new Set([state.defaultsFingerprint,...(Array.isArray(state.previousFingerprints)?state.previousFingerprints:[])])
 };
 const write=(defaultsFingerprint,previousFingerprints)=>MTKappContextWrite(file,JSON.stringify({version:1,defaultsFingerprint,previousFingerprints})+"\n");
 try{
  let known=read();
  if(!known){
   const baseline=MTKtoolDescriptionHash(previous??description);
   write(baseline);known=new Set([baseline])
  }
  if(known.has(fingerprint))return;
  MTKtoolDescriptionNotices.add(key);
  const result=await MTKshowInstructionNotice(native,{message:"Tool instructions changed",detail:"New wording for "+tool+". Local overrides have not been modified.",description});
  if(result?.response===0){
   // Other variants of this tool may have been acknowledged while this row was open.
   const current=read()??known;
   if(!current.has(fingerprint))write(fingerprint,[...current])
  }
 }catch(error){console.warn("[TMTK] Cannot check tool instruction updates",error.message)}finally{MTKtoolDescriptionNotices.delete(key)}
}
function MTKtoolDescriptionFromFile(e,t,r){
 if(typeof t!=="string"||!/^mcp__codex_app__[A-Za-z0-9_]+$/.test(e))return t;
 const n=MTKoverridePath.join((0,MTKoverrideHome.D)(),"overrides"),i=MTKoverridePath.join(n,"tool."+e+".override.md");let a;
 try{a=MTKappContextWrite(MTKoverridePath.join(n,"tool."+e+".default.md"),t)}catch(e){console.warn("[TMTK] Cannot refresh default tool description",e.message)}
 void MTKtoolDescriptionNotice(e,t,a,r);
 try{return MTKoverrideFs.readFileSync(i,"utf8")}catch(e){if(e.code==="ENOENT")return t;throw Error("Cannot read tool-description override: "+i,{cause:e})}
}
function MTKoverrideMcpToolDescriptions(e,t){return e.map(e=>{
 if(e.type!=="namespace"||e.name!=="codex_app")return e;let r=!1;
 const n=e.tools.map(e=>{const n=MTKtoolDescriptionFromFile("mcp__codex_app__"+e.name,e.description,t);return n===e.description?e:(r=!0,{...e,description:n})});return r?{...e,tools:n}:e
})}
`;}

// Both local MCP and the forwarded Desktop MCP service obtain catalogs through these main-process
// callbacks. Override here before forwarding; the unused native dynamic-tool catalog is untouched.
export const mcpCatalogBindings=[
 ['listTools:t=>this.messageHandler.requestDynamicToolsForThreadStart(null,t,{hostId:e,featureOverrides:null,mode:"default",threadStartKind:t})','listTools:async t=>MTKoverrideMcpToolDescriptions(await this.messageHandler.requestDynamicToolsForThreadStart(null,t,{hostId:e,featureOverrides:null,mode:"default",threadStartKind:t}),tA)'],
 ['listTools:e=>e7.getWindowContext().getMessageHandler().requestDynamicToolsForThreadStart(null,e)','listTools:async e=>MTKoverrideMcpToolDescriptions(await e7.getWindowContext().getMessageHandler().requestDynamicToolsForThreadStart(null,e),tA)']
];
export function transformMcpCatalogDelivery(source){
 const applied=mcpCatalogBindings.every(([,after])=>source.split(after).length===2);
 if(applied)return{state:'applied',source};
 if(source.includes('=>MTKoverrideMcpToolDescriptions('))throw Error('Partial MCP tool-description override');
 for(const[before]of mcpCatalogBindings)one(source,before);
 let changed=source;for(const[before,after]of mcpCatalogBindings)changed=changed.replace(before,()=>after);
 return{state:'needs-apply',source:changed}
}
