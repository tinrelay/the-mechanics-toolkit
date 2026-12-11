import assert from 'node:assert/strict';
import {instructionFingerprint,transformInstructions} from '../patches/app-context-override/transform.mjs';

const fixture='exports.ids=[7],exports.modules={842(e,t,r){r.d(t,{uO7:()=>oE});let rQ="coordination",rJ="prose";function rZ({baseInstructions:n,instructionOverrides:s,hostedAutomationsEnabled:d=!1}){let E=s?.desktopContextSection??"desktop";return rX(n,`<app-context>\\n${E}\\n</app-context>`)}function rX(...e){return e.filter(Boolean).join("\\n\\n")}function oE(e){return rZ(e)}}};';
const first=transformInstructions(fixture);
assert.equal(first.state,'needs-apply');
assert.equal(transformInstructions(first.source).source,first.source,'reapply preserves bytes');
assert.equal(transformInstructions(first.source).fingerprint,instructionFingerprint(fixture),'the override does not fingerprint its own text');
assert.equal(instructionFingerprint(fixture.replace('let E=','let f=').replace('${E}','${f}')),first.fingerprint,'minifier-only renaming does not announce new instructions');
assert.notEqual(instructionFingerprint(fixture.replace('"desktop"','"changed desktop"')),first.fingerprint,'bundled instruction changes are detected');
for(const text of [fixture.replace('842(','843('),fixture.replace('instructionOverrides:s','instructionOverrides:b'),fixture.replace('return rX(n,','return other(n,'),first.source.replace('app-context.override.md','unexpected.md')])assert.throws(()=>transformInstructions(text),/changed|contract|Partial/i,'unknown or partial ownership fails closed');
console.log('app-context transform: exact owner, reapply, instruction fingerprint and drift rejection passed');

const {mcpCatalogBindings,transformMcpCatalogDelivery}=await import('../patches/app-context-override/transform.mjs');
const catalogFixture=mcpCatalogBindings.map(([before])=>'const test={'+before+'};').join('\n');
const delivered=transformMcpCatalogDelivery(catalogFixture);
assert.equal(delivered.state,'needs-apply');assert.equal(transformMcpCatalogDelivery(delivered.source).source,delivered.source);
for(const [before,after]of mcpCatalogBindings){assert.equal(delivered.source.split(after).length,2);assert.throws(()=>transformMcpCatalogDelivery(catalogFixture.replace(before,'')),/changed/)}
assert.throws(()=>transformMcpCatalogDelivery(catalogFixture.replace(mcpCatalogBindings[0][0],mcpCatalogBindings[0][1])),/Partial/);
console.log('MCP catalog: both actual delivery callbacks, partial rejection and reapplication passed');
