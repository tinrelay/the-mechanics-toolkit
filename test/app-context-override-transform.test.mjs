import assert from 'node:assert/strict';
import {instructionFingerprint,transformInstructions} from '../patches/app-context-override/transform.mjs';

const fixture='exports.ids=[7],exports.modules={57335(e,t,r){r.d(t,{uO7:()=>oC});let rz="prose";function rq({baseInstructions:r,instructionOverrides:a,hostedAutomationsEnabled:c=!1}){let _=a?.desktopContextSection??"desktop";return rQ(r,`<app-context>\\n${_}\\n</app-context>`)}function rQ(...e){return e.filter(Boolean).join("\\n\\n")}function oC(e){return rq(e)}}};';
const first=transformInstructions(fixture);
assert.equal(first.state,'needs-apply');
assert.equal(transformInstructions(first.source).source,first.source,'reapply preserves bytes');
assert.equal(transformInstructions(first.source).fingerprint,instructionFingerprint(fixture),'the override does not fingerprint its own text');
assert.equal(instructionFingerprint(fixture.replace('let _=','let f=').replace('${_}','${f}')),first.fingerprint,'minifier-only renaming does not announce new instructions');
assert.notEqual(instructionFingerprint(fixture.replace('"desktop"','"changed desktop"')),first.fingerprint,'bundled instruction changes are detected');
for(const text of [fixture.replace('57335(','57336('),fixture.replace('instructionOverrides:a','instructionOverrides:b'),fixture.replace('return rQ(r,','return other(r,'),first.source.replace('app-context.override.md','unexpected.md')])assert.throws(()=>transformInstructions(text),/changed|contract|Partial/i,'unknown or partial ownership fails closed');
console.log('app-context transform: exact owner, reapply, instruction fingerprint and drift rejection passed');

const {mcpCatalogBindings,transformMcpCatalogDelivery}=await import('../patches/app-context-override/transform.mjs');
const catalogFixture=mcpCatalogBindings.map(([before])=>'const test={'+before+'};').join('\n');
const delivered=transformMcpCatalogDelivery(catalogFixture);
assert.equal(delivered.state,'needs-apply');assert.equal(transformMcpCatalogDelivery(delivered.source).source,delivered.source);
for(const [before,after]of mcpCatalogBindings){assert.equal(delivered.source.split(after).length,2);assert.throws(()=>transformMcpCatalogDelivery(catalogFixture.replace(before,'')),/changed/)}
assert.throws(()=>transformMcpCatalogDelivery(catalogFixture.replace(mcpCatalogBindings[0][0],mcpCatalogBindings[0][1])),/Partial/);
console.log('MCP catalog: both actual delivery callbacks, partial rejection and reapplication passed');
