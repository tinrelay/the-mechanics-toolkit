import assert from 'node:assert/strict';
import {parse} from 'acorn';
import {readRendererModule} from '../src/renderer-module.mjs';
import {waitOwners41890,waitProfiles41890} from '../patches/wait-thread-roster/profiles/build41890.mjs';
export function probeWait41890(root){
 for(const[index,owner]of waitOwners41890(root).entries()){
  const source=readRendererModule(owner),p=waitProfiles41890[index],ast=parse(source,{ecmaVersion:'latest',sourceType:'module'});
  let registryEntry;walk(ast,n=>{if(n.type==='ObjectExpression'&&n.properties.some(p=>p.key?.name==='tool'&&p.value?.value==='wait_threads'))registryEntry=n});assert.ok(registryEntry);
  const flags=Object.fromEntries(registryEntry.properties.filter(p=>['persistentInCollapsedConversation','standaloneInConversation'].includes(p.key?.name)).map(p=>[p.key.name,Function('return '+source.slice(p.value.start,p.value.end))()]));
  assert.equal(flags.standaloneInConversation,true,'named wait is a standalone activity unit');
  assert.equal(flags.persistentInCollapsedConversation,true,'named wait stays visible when other activity collapses');
  const classifier=readRendererModule({...owner,id:'NQNw'});let classifyNode;walk(parse(classifier,{ecmaVersion:'latest',sourceType:'module'}),n=>{if(['FunctionDeclaration','FunctionExpression'].includes(n.type)&&classifier.slice(n.start,n.end).includes('case"dynamic-tool-call":'))classifyNode=n});assert.ok(classifyNode);
  const classify=Function('c','u','l','return ('+classifier.slice(classifyNode.start,classifyNode.end)+')')({r:()=>flags},(item,kind)=>({item,kind}),{Q:()=>false,L:()=>false});
  assert.equal(classify({type:'dynamic-tool-call',tool:'wait_threads'}).kind,'standalone','native classifier honors the wait registry flags');
  const activityOwner={file:owner.file.replace('990214.450152bf79.js','984686.ea0aec3ee4.js'),parameters:['e','t','n']};
  const persistence=readRendererModule({...activityOwner,file:activityOwner.file.replace('984686.ea0aec3ee4.js','628973.8ddfbbc2ff.js'),id:'Usao'});let persistNode;walk(parse(persistence,{ecmaVersion:'latest',sourceType:'module'}),n=>{if(n.type==='FunctionDeclaration'&&n.id.name==='h')persistNode=n});assert.ok(persistNode);
  const isPersistent=Function('return ('+persistence.slice(persistNode.start,persistNode.end)+')')();
  const activity=readRendererModule({...activityOwner,id:'lAsD'});let partitionNode;walk(parse(activity,{ecmaVersion:'latest',sourceType:'module'}),n=>{if(n.type==='FunctionExpression'&&activity.slice(n.start,n.end).includes('return{collapsibleUnits:s,expandedUnits:r,persistentUnits:o,'))partitionNode=n});assert.ok(partitionNode);
  const partition=Function('MTKtinrelayOutgoingAcceptance','h','x','g','return ('+activity.slice(partitionNode.start,partitionNode.end)+')')(()=>null,{H:()=>false,G:isPersistent},{Q:Function('eo','a','return ('+source.slice(ast.body.find(n=>n.id?.name==='ec').start,ast.body.find(n=>n.id?.name==='ec').end)+')')(()=>flags,{a:()=>false})},{Y:()=>false});
  const waitUnit={kind:'standalone',item:{item:{type:'dynamic-tool-call',tool:'wait_threads'}}};
  for(const inProgress of [true,false]){const result=partition([waitUnit],{hasFollowingFinalAnswer:true,isTurnInProgress:inProgress});assert.deepEqual(result.persistentUnits,[waitUnit],'running and completed named waits remain outside collapsed activity');assert.deepEqual(result.collapsibleUnits,[])}

  const helpers=ast.body.filter(x=>x.type==='FunctionDeclaration'&&x.id.name.startsWith('MTK')).map(x=>source.slice(x.start,x.end)).join('');
  const bindings=source.slice(source.indexOf('const MTKwaitStoreHook='),source.indexOf(';',source.indexOf('const MTKwaitStoreHook='))+1);
  const titleAtom={},threadAtom={},dispatched=[];let title='Ada — Coordinator';
  const scope={get(atom,key){assert.deepEqual(key,{hostId:'local',threadId:'ada'});if(atom===titleAtom)return title;if(atom===threadAtom)return{summary:{title,cwd:'/projects/office'}};throw Error('unknown selector')}};
  const makeElement=(type,props,key)=>{assert.ok(typeof type==='function'||typeof type==='string','wait card renders a defined component');return {type,props,key}};
  const jsx={jsx:makeElement,jsxs:makeElement};
  const nativeImports=new Map(ast.body.filter(x=>x.type==='VariableDeclaration').flatMap(x=>x.declarations).filter(x=>x.init?.type==='CallExpression'&&x.init.callee.name===p.loader&&typeof x.init.arguments[0]?.value==='string').map(x=>[x.id.name,x.init.arguments[0].value]));
  const nativeOwners={dqpP:{file:owner.file.replace('990214.450152bf79.js','439316.b5bb78a707.js'),id:'dqpP',parameters:['e','t','n']},HOLv:{file:owner.file.replace('990214.450152bf79.js','566582.8c040f2fc4.js'),id:'HOLv',parameters:['e','t','i']},wbOy:{file:owner.file.replace('990214.450152bf79.js','857072.85429e1911.js'),id:'wbOy',parameters:['e','t','a']},MFk9:{file:owner.file.replace('990214.450152bf79.js','439316.b5bb78a707.js'),id:'MFk9',parameters:['e','t','n']}};
  for(const reference of [p.container,p.spinner,p.summaryWrapper]){
   const [local,key]=reference.split('.'),id=nativeImports.get(local),target=nativeOwners[id];assert.ok(target,'current native component owner '+reference);
   const body=readRendererModule(target),nodes=parse(body,{ecmaVersion:'latest',sourceType:'module'}),exports=new Set;
   walk(nodes,n=>{if(n.type==='CallExpression'&&n.callee?.property?.name==='d'&&n.arguments[0]?.name===target.parameters[1])for(const arg of n.arguments.slice(1).filter(x=>x.type==='ObjectExpression'))for(const prop of arg.properties)exports.add(prop.key.name??prop.key.value)});
   assert.ok(exports.has(key),'wait card requires an actual native export: '+id+'.'+key);
  }
  const nativeContainerExports={},loadContainer=id=>({YTz9:jsx,k0sT:{c:n=>Array(n).fill(Symbol.for('react.memo_cache_sentinel'))},on57:{A:(...x)=>x.filter(Boolean).join(' ')},qoFj:{A:{label:"label",firstLineIcon:"first-line",icon:"icon"}}}[id]??assert.fail('unexpected native container dependency '+id));
  loadContainer.d=(target,getters,values)=>{for(const [key,get]of Object.entries(getters))Object.defineProperty(target,key,{get});Object.assign(target,values)};
  Function('e','t','n',readRendererModule(nativeOwners.dqpP))({},nativeContainerExports,loadContainer);
  assert.equal(typeof nativeContainerExports.F,'function','actual native container is callable');
  const values={[p.jsx]:jsx,[p.container.split('.')[0]]:nativeContainerExports,[p.classNames.match(/,([\w$]+)\./)[1]]:{A:(...x)=>x.filter(Boolean).join(' ')},[p.spinner.split('.')[0]]:{N:'spinner'},[p.summaryWrapper.split('.')[0]]:{o:'summary-wrapper'},[p.normalize.match(/,([\w$]+)\./)[1]]:{uL:x=>'normalized:'+x,Cv$:x=>'/new/'+x,cb:x=>'/local/'+x},[p.hostBridge.split('.')[0]]:{O:{dispatchHostMessage:x=>dispatched.push(x)}},[p.iconFunction]:()=>null};
  const realm={__MTK_PATCH_REGISTRY__:{apiVersion:1,packages:{taskVisualPalette:{version:1,resolveTaskColor:()=> '#22AA44'},crossTaskAttribution:{version:3,resolveTaskLabel:({title})=>title.split(' — ')[0]}}}};
  const imports=id=>({'fo2r':{g:()=>scope},'OWtl':{u:scope},'Biv6':{QR:titleAtom,hO:threadAtom}}[id]??assert.fail('unexpected import '+id));
  const api=Function(p.loader,'globalThis',...Object.keys(values),bindings+helpers+';return {render:MTKWaitThreadRoster,navigate:MTKwaitNavigate};')(imports,realm,...Object.values(values));
  const render=()=>api.render({item:{arguments:{targets:[{hostId:'local',threadId:'ada'}]},completed:true},variant:'row'});
  const collect=node=>node==null?[]:typeof node==='object'?[node,...Object.values(node.props??{}).flatMap(x=>Array.isArray(x)?x.flatMap(collect):collect(x))]:[];
  const card=render();assert.equal(card.type,nativeContainerExports.F);const nativeCard=card.type(card.props);assert.equal(nativeCard.type,'span');assert.equal(nativeCard.props['data-mtk-wait-thread-roster'],true);
  let button=collect(card).find(x=>x.type==='button');assert.equal(button.props.children,'Ada');assert.match(button.props.style.color,/light-dark/);
  button.props.onClick({preventDefault(){},stopPropagation(){}});assert.equal(dispatched[0].path,'/local/normalized:ada');
  title='Renamed — Coordinator';button=collect(render()).find(x=>x.type==='button');assert.equal(button.props.children,'Renamed','uses current title after metadata changes');
  assert.equal(api.render({item:{arguments:{targets:[]}},variant:'row'}),null);
  for(const [completed,success,label]of[[false,true,'Waiting for'],[true,true,'Waited for'],[true,false,'Wait failed for']]){
   const tree=api.render({item:{arguments:{targets:[{hostId:'local',threadId:'ada'}]},completed,success},variant:'row'}),spinner=collect(tree).find(n=>n.type==='spinner');assert.equal(spinner.props.active,!completed);assert.equal(spinner.props.children,label);
   const target=collect(tree).find(n=>n.type==='button');assert.equal(target.props.style.WebkitTextFillColor,target.props.style.color,'identity text keeps its own paint color inside native running shimmer');
   const summarized=api.render({item:{arguments:{targets:[{hostId:'local',threadId:'ada'}]},completed,success},variant:'row',agentActivityIcon:'native-icon'});assert.equal(summarized.type,'summary-wrapper');assert.equal(summarized.props.summary.type,nativeContainerExports.F);
  }
  realm.__MTK_PATCH_REGISTRY__.packages.taskVisualPalette.resolveTaskColor=()=>null;
  assert.equal(collect(render()).find(n=>n.type==='button').props.style,undefined,'removing the palette clears both text color properties');
 }
 console.log('wait-thread roster 41890 behavior probe passed');
}
function walk(n,f){if(!n||typeof n!=='object')return;if(n.type)f(n);for(const v of Object.values(n))if(Array.isArray(v))v.forEach(x=>walk(x,f));else if(v&&typeof v==='object')walk(v,f)}
