// Serialized into the recognized native RPC client by patch.mjs.
export function namedAgentContextParams(method, params, hostId, runtime) {
  if(method!=='thread/resume'||hostId!=='local'||typeof params?.threadId!=='string')return params;
  const {fs,path,codexHome,randomUUID,warn}=runtime;
  const directory=path.join(codexHome,'overrides');
  const output=path.join(directory,'named-agent-context.models.json');
  if(params.config?.model_catalog_json&&params.config.model_catalog_json!==output)return params;
  let policy;
  try {
    policy=JSON.parse(fs.readFileSync(path.join(directory,'named-agent-context.override.json'),'utf8'));
  } catch(error) {
    if(error.code!=='ENOENT')warn('Invalid named-agent context policy: '+error.message);
    return params;
  }
  let temporary;
  try {
    const object=value=>value!==null&&typeof value==='object'&&!Array.isArray(value);
    if(policy.version!==1||!Array.isArray(policy.rosters)||!object(policy.contextWindows))throw Error('expected version, rosters and contextWindows');
    for(const [model,limit]of Object.entries(policy.contextWindows))if(!model||!Number.isSafeInteger(limit)||limit<=0)throw Error('invalid model context limit');
    const ids=new Set;
    for(const roster of policy.rosters){
      if(typeof roster!=='string'||!path.isAbsolute(roster))throw Error('roster path must be absolute');
      const data=JSON.parse(fs.readFileSync(roster,'utf8'));
      if(data.version!==1||!object(data.agents))throw Error('invalid agent roster');
      for(const entry of Object.values(data.agents)){
        if(typeof entry?.taskId!=='string'||!entry.taskId)throw Error('invalid named agent identity');
        if(ids.has(entry.taskId))throw Error('duplicate named agent identity');
        ids.add(entry.taskId);
      }
    }
    if(!ids.has(params.threadId))return params;
    const cache=JSON.parse(fs.readFileSync(path.join(codexHome,'models_cache.json'),'utf8'));
    if(!Array.isArray(cache.models)||!cache.models.length)throw Error('model cache is not available');
    let changed=false;
    const models=cache.models.map(model=>{
      if(!Object.hasOwn(policy.contextWindows,model.slug))return model;
      const limit=policy.contextWindows[model.slug];
      const maximum=model.max_context_window??model.context_window;
      if(!Number.isSafeInteger(maximum)||limit>maximum)throw Error('requested context exceeds the advertised maximum for '+model.slug);
      changed=true;
      return {...model,context_window:limit};
    });
    if(!changed)return params;
    const content=JSON.stringify({models})+'\n';
    let existing;
    try{existing=fs.readFileSync(output,'utf8')}catch(error){if(error.code!=='ENOENT')throw error}
    if(existing!==content){
      temporary=output+'.tmp-'+randomUUID();
      fs.writeFileSync(temporary,content,{flag:'wx',mode:0o600});
      fs.renameSync(temporary,output);
      temporary=undefined;
    }
    return {...params,config:{...params.config,model_catalog_json:output}};
  } catch(error) {
    warn('Named-agent context was not applied: '+error.message);
    return params;
  } finally {
    if(temporary)try{fs.rmSync(temporary,{force:true})}catch(error){warn('Named-agent context scratch cleanup failed: '+error.message)}
  }
}
