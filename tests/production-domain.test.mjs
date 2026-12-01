import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {deploymentProfile,releaseConfig,assertRouteGates} from '../src/release.mjs';
import {specs} from '../src/engine.mjs';

test('Only an approved main Cloudflare Pages build selects production',()=>{
 const config=JSON.parse(fs.readFileSync('data/release-config.json','utf8'));
 assert.equal(deploymentProfile(config,{}),undefined);
 assert.equal(deploymentProfile(config,{RELEASE_PROFILE:'production'}),'production');
 assert.equal(deploymentProfile(config,{CF_PAGES:'1',CF_PAGES_BRANCH:'main'}),'production');
 assert.equal(deploymentProfile(config,{CF_PAGES:'1',CF_PAGES_BRANCH:'preview',RELEASE_PROFILE:'production'}),'preview');
 assert.equal(deploymentProfile({...config,approved:false},{CF_PAGES:'1',CF_PAGES_BRANCH:'main'}),'preview');
 const routes=JSON.parse(fs.readFileSync('data/route-candidates.json','utf8'));
 const release=releaseConfig(config,'production',routes.map(x=>x.path));
 assert.equal(release.origin,'https://machiningdesk.com');
 assert.ok(release.approved.has('/'));
 assert.doesNotThrow(()=>assertRouteGates(release,routes,specs));
 for(const tool of specs.filter(x=>x.mode==='blocked')){
  assert.ok(!release.approved.has('/tools/'+tool.slug+'/'));
 }
});
