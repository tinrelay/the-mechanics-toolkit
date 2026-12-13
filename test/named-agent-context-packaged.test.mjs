import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {transportAfter,connectionAfter,helper} from '../patches/named-agent-context/patch.mjs';

const root=process.argv[2];
if(!root)throw Error('usage: named-agent-context-packaged.test.mjs EXTRACTED_ASAR_ROOT');
const source=fs.readFileSync(path.join(root,'.vite/build/app-server-host.js'),'utf8');
for(const fragment of [transportAfter,connectionAfter,helper])assert.equal(source.split(fragment).length-1,1,'one local stdio owner uses the tested policy');
console.log('named-agent context packaged probe passed');
