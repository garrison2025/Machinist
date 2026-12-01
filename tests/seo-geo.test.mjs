import test from 'node:test';import fs from 'node:fs';import assert from 'node:assert/strict';import {metadata,breadcrumbTrail,breadcrumbHtml,schemaGraph,robotsText,llmsDirectory,socialMeta} from '../src/seo.mjs';
test('Visible content, canonical URLs and real breadcrumb schema',()=>{const m=metadata('<title>6-32 UNC &amp; dimensions</title><meta name="description" content="Nominal size &amp; pitch"><h1>6-32 <span>UNC</span></h1>'),known=new Map([['/threads/',{h1:'Thread library'}]]),p='/threads/6-32-unc/',trail=breadcrumbTrail(p,m,known);assert.equal(m.title,'6-32 UNC & dimensions');assert.equal(m.h1,'6-32 UNC');assert.deepEqual(trail.map(x=>x.path),['/','/threads/',p]);assert.ok(breadcrumbHtml(trail).includes('aria-current="page"'));const graph=schemaGraph({origin:'https://example.com',path:p,meta:m,trail});assert.equal(graph['@graph'].find(x=>x['@type']==='BreadcrumbList').itemListElement[2].item,'https://example.com'+p);assert.ok(!JSON.stringify(graph).includes('aggregateRating'));assert.ok(socialMeta(m,null).includes('6-32 UNC &amp; dimensions'));});
test('No invented canonical host or training opt-out and no unapproved llms routes',()=>{const preview=robotsText(null);assert.ok(preview.includes('OAI-SearchBot'));assert.ok(!preview.includes('Sitemap:'));assert.ok(robotsText('https://example.com/sitemap.xml').includes('Sitemap: https://example.com/sitemap.xml'));const llms=llmsDirectory('https://example.com',[{path:'/tools/x/',title:'Calculator | Machining Desk',description:'An independent calculation.'}]);assert.ok(llms.includes('[Calculator](https://example.com/tools/x/): An independent calculation.'));assert.ok(!llms.includes('pages.dev'));});

test('Search task notes point to distinct indexable pages and useful next actions',()=>{
 const entries=JSON.parse(fs.readFileSync('data/search-content.json','utf8'));
 const {approvedRoutes}=JSON.parse(fs.readFileSync('data/release-config.json','utf8'));
 assert.equal(new Set(entries.map(e=>e.path)).size,entries.length);
 assert.equal(new Set(entries.flatMap(e=>e.description?[e.description]:[])).size,entries.filter(e=>e.description).length);
 for(const entry of entries){
  assert.ok(approvedRoutes.includes(entry.path),entry.path);
  assert.ok(entry.heading&&entry.body&&entry.links.length>=2,entry.path);
  for(const [url,label] of entry.links){
   assert.ok(approvedRoutes.includes(url)&&entry.path!==url&&label,entry.path+' → '+url);
  }
 }
});
