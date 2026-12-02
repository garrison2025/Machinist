import fs from 'node:fs';
import {createHash} from 'node:crypto';
import path from 'node:path';
import os from 'node:os';
import {pathToFileURL} from 'node:url';
import {spawnSync} from 'node:child_process';
import assert from 'node:assert/strict';
const cfg=JSON.parse(fs.readFileSync('data/release-config.json','utf8'));
const root=fs.mkdtempSync(path.join(os.tmpdir(),'machinist-actual-release-'));
try {
 for(const p of ['build.mjs','src','data'])fs.cpSync(p,path.join(root,p),{recursive:true});
 const result=spawnSync(process.execPath,['build.mjs'],{cwd:root,env:{...process.env,CF_PAGES:'0',RELEASE_PROFILE:'production'},encoding:'utf8'});
 assert.equal(result.status,0,result.stderr);
 const dist=path.join(root,'dist'),read=p=>fs.readFileSync(path.join(dist,p),'utf8');
 const coverage=JSON.parse(read('route-coverage.json')),approved=new Set(cfg.approvedRoutes);
 assert.ok(read('_headers').includes('Cross-Origin-Opener-Policy: same-origin'));assert.ok(read('_headers').includes('X-Frame-Options: DENY'));assert.ok(read('_headers').includes("worker-src 'none'; frame-src 'none'"));
 const account=process.env.ADSENSE_VERIFICATION_ACCOUNT;if(account){assert.equal(read('ads.txt'),'google.com, '+account.slice(3)+', DIRECT, f08c47fec0942fa0\n');assert.ok(read('index.html').includes('name="google-adsense-account" content="'+account+'"'));}else assert.ok(!fs.existsSync(path.join(dist,'ads.txt')));
 const assets=JSON.parse(read('asset-manifest.json'));assert.match(assets.prefix,/^\/assets\/[0-9a-f]{24}\/$/);assert.equal(assets.files.length,23);
 assert.equal(assets.prefix,'/assets/'+createHash('sha256').update(JSON.stringify(assets.files)).digest('hex').slice(0,24)+'/');
 for(const a of assets.files){assert.equal(createHash('sha256').update(fs.readFileSync(path.join(dist,assets.prefix,a.name))).digest('hex'),a.sha256,a.name);assert.ok(!fs.existsSync(path.join(dist,'assets',a.name)),a.name+' unversioned duplicate');}
 // Validate actual stripped browser exports and the UI module's import graph, not only source modules.
 const published=await import(pathToFileURL(path.join(dist,assets.prefix,'engineering-reference.mjs')).href);
 await import(pathToFileURL(path.join(dist,assets.prefix,'engineering-reference-ui.mjs')).href);
 for(const k of ['unified','hardnessAnchors','softSteelAnchors','metricCheckpoints'])assert.deepEqual(published[k],[],k+' leaked');
 for(const k of ['metricClassCheckpoint','nptGageAxialCheckpoint','hardnessConvert','softSteelConvert'])assert.throws(()=>published[k]());
 assert.equal(published.measuredNptTaper(20,20.5,8).ratio,16);
 assert.equal(published.shaftFromClearance(25,25.02,.01,.04).shaftLow,24.98);
 assert.equal(published.hardnessCalibration('20,200\n30,315\n40,450',35,'a-to-b').value,382.5);
 assert.equal(coverage.length,114);
 for(const row of coverage){
  const h=read(path.join(row.path,'index.html'));
  const refs=[...h.matchAll(/(?:src|href)="(\/assets\/[^"?#]+)"/g)].map(m=>m[1]);assert.ok(refs.length>=3&&refs.every(u=>u.startsWith(assets.prefix)&&fs.existsSync(path.join(dist,u))),row.path+' asset paths');
  assert.equal(row.indexApproved,approved.has(row.path),row.path);
  assert.ok(h.includes('content="'+(row.indexApproved?'index,follow':'noindex,nofollow')+'"'),row.path);
  assert.equal(h.includes('rel="canonical"'),row.indexApproved,row.path);
  if(row.indexApproved)assert.ok(h.includes('rel="canonical" href="'+cfg.origin+row.path+'"'),row.path);
  assert.ok(!/adsbygoogle|googlesyndication/.test(h),row.path);
  if(h.includes('data-tool='))assert.ok(/id="results" aria-live="polite"><div class="result">/.test(h),row.path+' default result');
 }
 const review=JSON.parse(fs.readFileSync('data/remaining-route-review.json','utf8'));assert.equal(review.length,58);
 for(const r of review){assert.equal(approved.has(r.path),r.decision==='approve-bounded',r.path);if(approved.has(r.path))assert.ok(read(path.join(r.path,'index.html')).includes('data-remaining-scope'),r.path);}
 for(const row of coverage)assert.ok(read(path.join(row.path,'index.html')).includes('name="machining-build"'),row.path);
 for(const p of ['/guides/','/threads/whitworth/']){assert.ok(approved.has(p));assert.ok(read(path.join(p,'index.html')).includes('data-closeout-guide'));}
 assert.ok(approved.has('/threads/bspp/')&&approved.has('/threads/1-2-10-acme-2g/'));assert.ok(read('threads/bspp/index.html').includes('data-bounded-bspp-reference'));assert.ok(read('threads/1-2-10-acme-2g/index.html').includes('data-isolated-acme-example'));
 const home=read('index.html');assert.ok(home.includes(assets.prefix+'home.mjs')&&!home.includes(assets.prefix+'app.mjs'));
 assert.ok(!read(assets.prefix+'home.mjs').includes("engine.mjs"));
 const status=JSON.parse(read('release-status.json'));
 assert.equal(status.tools,32);assert.equal(status.adsEnabled,false);
 for(const k of ['selectedUnifiedLimitSizes','softSteelReferencePoints','hardnessReferencePoints','fitReferenceBands','fitReferenceClasses','metricClassReferenceSizes','nptGageAxialReferenceSizes'])assert.equal(status[k],0,k);
 assert.ok(read('_headers').includes("connect-src 'none'"));
 assert.ok(read('_headers').includes("Cache-Control: no-cache, must-revalidate"));
 const hardness=read('tools/hardness-conversion-calculator/index.html');
 assert.ok(hardness.includes('data-hrc-definition')&&hardness.includes('150 kgf'));
 assert.ok(hardness.includes('data-engineering-reference="research-vickers"'));
 assert.ok(!hardness.includes('data-engineering-reference="hardness"'));
 assert.ok(!hardness.includes('data-engineering-reference="soft-hardness"'));
 const bsp=read('threads/bsp/index.html');assert.ok(bsp.includes('data-bsp-quarter-review')&&bsp.includes('13.157'));
 assert.ok(read('_headers').includes("script-src 'self'"));
 assert.equal(JSON.parse(read('rights-status.json')).pendingTablesPublished,false);
 const sitemap=read('sitemap.xml');
 assert.equal([...sitemap.matchAll(/<loc>/g)].length,approved.size);
 for(const p of approved)assert.ok(sitemap.includes('<loc>'+cfg.origin+p+'</loc>'),p);
 for(const g of [6,7,8,9]){const h=read('fits/h'+g+'/index.html');assert.ok(h.includes('data-isolated-grade-example'));assert.ok(h.includes('25 mm H'+g));}
 console.log('Actual production release validated: '+coverage.length+' candidates, '+approved.size+' indexable, 32 tools, no ads or unapproved tables.');
}finally{fs.rmSync(root,{recursive:true,force:true});}
