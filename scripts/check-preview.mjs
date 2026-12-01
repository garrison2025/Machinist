import fs from 'node:fs';import assert from 'node:assert/strict';import {specs} from '../src/engine.mjs';
for(const s of specs){const h=fs.readFileSync('dist/tools/'+s.slug+'/index.html','utf8');assert.ok(h.includes('noindex,nofollow'));assert.ok(h.includes(s.mode==='blocked'?'Standard data not available':'data-tool="'+s.id+'"'));assert.ok(!h.includes('adsbygoogle'))}
const status=JSON.parse(fs.readFileSync('dist/release-status.json'));assert.equal(status.indexApproved,false);assert.equal(status.adsEnabled,false);assert.equal(status.tools,32);console.log('All 32 preview routes and release isolation checked');

for(const s of JSON.parse(fs.readFileSync('data/basic-unified-threads.json'))){const html=fs.readFileSync('dist'+s.path+'index.html','utf8');assert.ok(html.includes('Basic internal minor diameter'));assert.ok(html.includes('noindex,nofollow'));assert.ok(html.includes('Current class-specific limits remain unapproved'))}console.log('22 nominal/basic thread preview pages checked');

assert.equal(status.advancedModes,13);console.log('Advanced mode registry checked');

const briefs=JSON.parse(fs.readFileSync('data/high-value-pages.json'));for(const b of briefs){const h=fs.readFileSync('dist'+b.path+'index.html','utf8');assert.ok(h.includes('noindex,nofollow'));assert.ok(h.includes('<h1>'));}assert.equal(status.highValuePreviewPages,22);console.log('All 22 high-value preview routes checked; index still disabled');

import {metricPresets,pipePresets} from '../src/reference-data.mjs';
for(const s of [...metricPresets,...pipePresets]){const h=fs.readFileSync('dist'+s.path+'index.html','utf8');assert.ok(h.includes('noindex,nofollow'));assert.equal(s.productionApproved,false);assert.ok(h.includes('Reference sources'))}assert.equal(status.metricReferencePages,13);assert.equal(status.nptIdentificationPages,10);console.log('23 additional nominal reference pages checked');

const coverage=JSON.parse(fs.readFileSync('dist/route-coverage.json'));assert.equal(coverage.length,114);assert.ok(coverage.every(x=>x.generated&&!x.indexApproved));for(const r of coverage){assert.ok(fs.readFileSync('dist'+r.path+'index.html','utf8').includes('noindex,nofollow'))}console.log('All 114 candidate routes generated and preview gates retained');
