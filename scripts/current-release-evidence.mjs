import fs from 'node:fs';
import assert from 'node:assert/strict';
const read=p=>JSON.parse(fs.readFileSync('data/'+p+'.json','utf8'));
const cfg=read('release-config'),approved=new Set(cfg.approvedRoutes),routes=read('route-candidates'),routeMap=new Map(routes.map(r=>[r.path,r]));
const keywords=read('high-value-keywords').records,search=read('final-keyword-evidence').records,triage=read('keyword-content-triage').records,fixtures=read('competitor-acceptance-fixtures'),review=read('remaining-route-review');
assert.equal(routes.length,114);assert.equal(approved.size,109);assert.equal(review.length,58);assert.equal(fixtures.length,32);
assert.ok(review.every(r=>approved.has(r.path)===(r.decision==='approve-bounded')));
const priority=keywords.map(k=>{
 const evidence=search.find(x=>x.keyword===k.keyword);
 assert.ok(evidence,k.keyword);
 const indexApproved=k.decision==='MAP'&&approved.has(k.path);
 if(k.decision==='MAP'){assert.ok(routeMap.has(k.path));assert.ok(indexApproved,k.path);}
 return {keyword:k.keyword,path:k.path??null,decision:k.decision,indexApproved,releaseGate:k.path?routeMap.get(k.path)?.gate??null:null,originalMetrics:{volume:k.volume,kd:k.kd,cpc:k.cpc},publicSearchEvidence:evidence.publicClusterEvidence??[],usTopTenVerified:evidence.usTopTenVerified===true};
});
assert.equal(priority.filter(x=>x.indexApproved).length,52);assert.equal(new Set(priority.filter(x=>x.indexApproved).map(x=>x.path)).size,22);
const mapped=triage.map(x=>({...x,indexApproved:approved.has(x.path),currentReleaseGate:routeMap.get(x.path)?.gate??null}));
assert.equal(mapped.length,598);
const reviewedCases=read('final-professional-review').records;assert.equal(reviewedCases.length,32);assert.equal(new Set(reviewedCases.map(x=>x.id)).size,32);
const toolEvidence=fixtures.map(x=>({boundedComparatorObservation:reviewedCases.find(r=>r.id===x.id),path:x.path,id:x.id,indexApproved:approved.has(x.path),arithmeticFixture:x.fixture,comparisonSources:x.comparisonSources,fixtureVerifiedByExistingTests:x.fixtureVerifiedByExistingTests,competitorInteractionVerified:x.competitorInteractionVerified,realDeviceVerified:x.realDeviceVerified}));
assert.ok(toolEvidence.every(x=>x.indexApproved));
const report={generatedAt:new Date().toISOString(),commit:process.env.GITHUB_SHA??null,origin:cfg.origin,approvedPages:approved.size,candidateRoutes:routes.length,priorityPhrases:priority,originalMappedQueries:mapped,tools:toolEvidence,heldRoutes:routes.filter(r=>!approved.has(r.path)).map(r=>({path:r.path,reason:review.find(x=>x.path===r.path)?.reason??null})),notes:['Current route approval derived from release-config, never inferred from historical evidence flags.','Index approval does not establish real indexing, rankings, competitor interaction, standard accuracy or physical device coverage.','Evidence stays in CI artifact, not public search pages.']};
fs.mkdirSync('artifacts',{recursive:true});fs.writeFileSync('artifacts/current-release-evidence.json',JSON.stringify(report,null,2)+'\n');console.log('Current release evidence: 109 index-approved pages; 52 mapped priority phrases / 22 target pages; 598 original mapped query records; 32 tool fixtures. Bounded historical comparator observations retained; no full feature parity or new US ranks claimed.');
