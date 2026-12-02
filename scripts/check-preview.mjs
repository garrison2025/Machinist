import fs from 'node:fs';import assert from 'node:assert/strict';import {specs} from '../src/engine.mjs';
for(const s of specs){const h=fs.readFileSync('dist/tools/'+s.slug+'/index.html','utf8');assert.ok(h.includes('noindex,nofollow'));assert.ok(h.includes(s.mode==='blocked'?'Standard data not available':'data-tool="'+s.id+'"'));assert.ok(!h.includes('adsbygoogle'))}
const status=JSON.parse(fs.readFileSync('dist/release-status.json'));assert.equal(status.indexApproved,false);assert.equal(status.adsEnabled,false);assert.equal(status.tools,32);console.log('All 32 preview routes and release isolation checked');

for(const s of JSON.parse(fs.readFileSync('data/basic-unified-threads.json'))){const html=fs.readFileSync('dist'+s.path+'index.html','utf8');assert.ok(html.includes('Basic internal minor diameter'));assert.ok(html.includes('noindex,nofollow'));assert.ok(html.includes('Current class-specific limits remain unapproved'))}console.log('22 nominal/basic thread preview pages checked');

assert.equal(status.advancedModes,15);console.log('Advanced mode registry checked');

const briefs=JSON.parse(fs.readFileSync('data/high-value-pages.json'));for(const b of briefs){const h=fs.readFileSync('dist'+b.path+'index.html','utf8');assert.ok(h.includes('noindex,nofollow'));assert.ok(h.includes('<h1>'));}assert.equal(status.highValuePreviewPages,22);console.log('All 22 high-value preview routes checked; index still disabled');

import {metricPresets,pipePresets} from '../src/reference-data.mjs';
for(const s of [...metricPresets,...pipePresets]){const h=fs.readFileSync('dist'+s.path+'index.html','utf8');assert.ok(h.includes('noindex,nofollow'));assert.equal(s.productionApproved,false);assert.ok(h.includes('Reference sources'))}assert.equal(status.metricReferencePages,13);assert.equal(status.nptIdentificationPages,10);console.log('23 additional nominal reference pages checked');

const coverage=JSON.parse(fs.readFileSync('dist/route-coverage.json'));assert.equal(coverage.length,114);assert.ok(coverage.every(x=>x.generated&&!x.indexApproved));for(const r of coverage){assert.ok(fs.readFileSync('dist'+r.path+'index.html','utf8').includes('noindex,nofollow'))}console.log('All 114 candidate routes generated and preview gates retained');

const seo=JSON.parse(fs.readFileSync('dist/seo-preview-audit.json'));assert.equal(seo.length,114);assert.ok(seo.every(x=>x.title&&x.description&&x.h1Count===1&&!x.brokenLinks.length&&!x.indexApproved));assert.equal(new Set(seo.map(x=>x.title)).size,114);assert.equal(status.workedExamples,32);assert.ok(fs.readFileSync('dist/robots.txt','utf8').includes('Allow: /'));assert.ok(fs.readFileSync('dist/_headers','utf8').includes('X-Robots-Tag: noindex, nofollow'));assert.ok(!fs.existsSync('dist/sitemap.xml'));console.log('114 page metadata and internal link checks; 32 worked examples; preview indexing disabled');

assert.equal(status.fitReferenceBands,0);assert.equal(status.fitReferenceClasses,0);for(const p of ['/fits/h6/','/fits/h7/','/fits/h8/','/fits/h9/','/tools/iso-fits-calculator/'])assert.ok(fs.readFileSync('dist'+p+'index.html','utf8').includes('data-engineering-reference="hh-formula"'));console.log('Public fit estimates retained; pending table excluded');

const keywordAudit=JSON.parse(fs.readFileSync('data/keyword-route-audit.json','utf8'));assert.equal(Object.values(keywordAudit.groups).reduce((n,r)=>n+r.count,0),598);assert.equal(Object.keys(keywordAudit.groups).length,93);console.log('598 mapped keyword records resolve to 93 generated routes; semantic review remains separate');

assert.equal(status.selectedUnifiedLimitSizes,0);assert.equal(status.nptBasicDimensionSizes,13);assert.equal(status.hardnessReferencePoints,0);assert.equal(status.metricClassReferenceSizes,0);assert.equal(status.nptGageAxialReferenceSizes,0);for(const [path,k] of [['/tools/thread-calculator/','unified-estimate'],['/tools/npt-thread-calculator/','npt']])assert.ok(fs.readFileSync('dist'+path+'index.html','utf8').includes('data-engineering-reference="'+k+'"'));console.log('Independent public reference calculations retained');

assert.equal(status.bspBasicSizes,10);assert.ok(fs.readFileSync('dist/threads/acme/index.html','utf8').includes('data-engineering-reference="acme"'));assert.ok(fs.readFileSync('dist/threads/1-4-bspp/index.html','utf8').includes('13.157'));assert.ok(fs.readFileSync('dist/tools/inch-fraction-calculator/index.html','utf8').includes('Show all 65 fractions'));console.log('ACME basic geometry, BSP dimensions and static reference charts checked');

const queryReview=JSON.parse(fs.readFileSync('data/keyword-content-triage.json'));assert.equal(queryReview.records.length,598);assert.equal(new Set(queryReview.records.map(x=>x.sourceRow)).size,598);assert.ok(queryReview.records.every(x=>keywordAudit.groups[x.path]&&!x.serpRechecked));console.log('598 mapped queries categorized by task coverage; not live SERP validation');

assert.equal(status.softSteelReferencePoints,0);const rights=JSON.parse(fs.readFileSync('data/commercial-rights-policy.json'));const publicStatus=JSON.parse(fs.readFileSync('dist/rights-status.json'));assert.equal(publicStatus.pendingTablesPublished,false);assert.ok(fs.readFileSync('dist/sources/index.html','utf8').includes('data-rights-policy'));for(const r of coverage){const h=fs.readFileSync('dist'+r.path+'index.html','utf8');for(const marker of rights.excludedMarkers)assert.ok(!h.includes(marker),r.path+' '+marker);}const prefix=JSON.parse(fs.readFileSync('dist/asset-manifest.json')).prefix;const asset=fs.readFileSync('dist'+prefix+'engineering-reference.mjs','utf8');for(const name of ['unified','hardnessAnchors','softSteelAnchors','metricCheckpoints'])assert.ok(asset.includes('export const '+name+'=[];'),name+' leaked');assert.ok(fs.readFileSync('dist'+prefix+'fit-reference.mjs','utf8').includes('bands=[]'));console.log('Public preview rights exclusion checked on 114 routes and browser bundles');

const taskAnswers=JSON.parse(fs.readFileSync('data/high-value-task-answers.json'));for(const r of taskAnswers){const html=fs.readFileSync('dist'+r.path+'index.html','utf8');assert.ok(html.includes('data-task-answer'));assert.ok(html.includes('Quick reference'));}assert.ok(fs.readFileSync('dist/threads/acme/index.html','utf8').includes('data-engineering-reference="acme-wire"'));console.log('52 mapped priority phrases and 22 direct task answers; independent ACME geometry mode present');

const geo=JSON.parse(fs.readFileSync('dist/seo-geo-audit.json'));assert.equal(geo.length,114);assert.equal(geo.filter(x=>x.hasBreadcrumb).length,113);assert.equal(geo.filter(x=>x.hasDirectAnswer).length,22);assert.equal(geo.filter(x=>x.hasWorkedExample).length,32);assert.ok(geo.every(x=>x.hasSocial&&x.robots==='noindex,nofollow'&&!x.canonical&&!x.hasSchema));assert.ok(!fs.existsSync('dist/llms.txt'));for(const bot of ['Googlebot','bingbot','OAI-SearchBot','Claude-SearchBot','PerplexityBot'])assert.ok(fs.readFileSync('dist/robots.txt','utf8').includes('User-agent: '+bot+'\nAllow: /'));for(const r of taskAnswers){const html=fs.readFileSync('dist'+r.path+'index.html','utf8');assert.ok(html.indexOf('data-task-answer')-html.indexOf('</h1>')<100);}console.log('SEO/GEO: 114 social metadata, 113 breadcrumb trails, 22 near-heading answers, 32 static worked examples; preview index gates intact');

const searchContent=JSON.parse(fs.readFileSync('data/search-content.json','utf8'));
for(const {path:url,heading,links} of searchContent){
 const html=fs.readFileSync('dist'+url+'index.html','utf8');
 const guide=html.match(/<section class="panel" data-search-guide>(.*?)<\/section>/s)?.[1];
 assert.ok(guide?.includes(heading),url+' missing visible search guidance');
 for(const [path] of links)assert.ok(guide?.includes('href="'+path+'"'),url+' missing '+path);
}
console.log(searchContent.length+' task pages include static guidance and crawlable links.');
