import test from 'node:test';
import assert from 'node:assert/strict';
import {specs,run} from '../src/engine.mjs';
import {batchCalculate} from '../src/workflow.mjs';
import {sitemapMatches,wwwRedirectMatches} from '../scripts/live-release-checks.mjs';

const mrr=specs.find(spec=>spec.id===23);
test('MRR validates only the dimensions used by the selected process',()=>{
 assert.equal(run(mrr,{kind:0,d:10,ap:2,ae:3,vf:1000})[0].value,6);
 assert.equal(run(mrr,{kind:1,d:10,ap:2,vf:1000})[0].value,16*Math.PI);
 assert.equal(run(mrr,{kind:2,d:10,ap:'',ae:'',vf:1000})[0].value,25*Math.PI);
 assert.throws(()=>run(mrr,{kind:0,d:10,ap:2,vf:1000}),/Radial width/);
 assert.throws(()=>run(mrr,{kind:1,d:10,ap:6,vf:1000}),/Depth exceeds radius/);
 assert.throws(()=>run(mrr,{kind:3,d:10,vf:1000}),/Invalid Process/);
 const [turning,drilling,bad]=batchCalculate(mrr,'1,10,2,,1000\n2,10,,,1000\n2,10,=1,,1000',run);
 assert.equal(turning.results[0].value,16*Math.PI);
 assert.equal(drilling.results[0].value,25*Math.PI);
 assert.ok(bad.error);
});

const origin='https://example.com',routes=['/','/tools/example/'];
const sitemap={status:200,finalUrl:origin+'/sitemap.xml',headers:{'content-type':'application/xml; charset=utf-8'},body:'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>'+origin+'/</loc></url><url><loc>'+origin+'/tools/example/</loc></url></urlset>'};
test('Production sitemap validates canonical origin, route coverage and response',()=>{
 assert.ok(sitemapMatches(sitemap,origin,routes));
 assert.equal(sitemapMatches({...sitemap,status:404},origin,routes),false);
 assert.equal(sitemapMatches({...sitemap,headers:{'content-type':'text/html'}},origin,routes),false);
 assert.equal(sitemapMatches({...sitemap,body:sitemap.body.replace('/tools/example/','/')},origin,routes),false);
 assert.equal(sitemapMatches({...sitemap,finalUrl:'https://preview.example/sitemap.xml'},origin,routes),false);
});
test('www must permanently redirect in one hop and preserve the path and query',()=>{
 const path='/tools/example/?audit=www',source='https://www.example.com'+path,location=origin+path;
 assert.ok(wwwRedirectMatches({status:301,headers:{location}},source,location));
 assert.ok(wwwRedirectMatches({status:308,headers:{location}},source,location));
 assert.equal(wwwRedirectMatches({status:302,headers:{location}},source,location),false);
 assert.equal(wwwRedirectMatches({status:301,headers:{location:origin+'/'}},source,location),false);
});
