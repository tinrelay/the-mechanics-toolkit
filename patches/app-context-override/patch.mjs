#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import {matchesBuild48034} from '../runtime-json-reload/profiles/build48034.mjs';
import {mainProcessAsset} from '../../src/main-process-asset.mjs';
import {instructionAsset,transformInstructions,readyBefore,readyAfter,transformMcpCatalogDelivery} from './transform.mjs';

const [command,argument]=process.argv.slice(2);
if(!['check','apply'].includes(command)||!argument)throw Error('usage: app-context-override/patch.mjs check|apply EXTRACTED_ASAR_ROOT');
const root=path.resolve(argument);
if(!matchesBuild48034(root))throw Error('Unsupported Desktop identity for app-context-override');
const file=path.join(root,instructionAsset),main=mainProcessAsset(root);
const result=transformInstructions(fs.readFileSync(file,'utf8')),native=result.source;
const delivery=transformMcpCatalogDelivery(native),applied=native.split(readyAfter).length===2;
if(native.split(readyBefore).length!==2||file!==main)throw Error('Upstream changed: app-context launch notice owner');
if((result.state==='applied')!==applied||(delivery.state==='applied')!==applied)throw Error('Partial app-context override');
if(command==='apply'&&!applied){fs.writeFileSync(main,delivery.source.replace(readyBefore,()=>readyAfter))}
console.log(JSON.stringify({state:command==='apply'?'applied':result.state,targets:[instructionAsset],defaultsFingerprint:result.fingerprint,override:'overrides/app-context.override.md',defaultSnapshot:'overrides/app-context.default.md',toolOverride:'overrides/tool.<exact-tool-identifier>.override.md'}));
