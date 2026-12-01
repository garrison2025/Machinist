import test from 'node:test';
import assert from 'node:assert/strict';
import {run,specs} from '../src/engine.mjs';
import {batchCalculate} from '../src/workflow.mjs';
import {matchesTerms,searchTerms} from '../src/search.mjs';
import {checkSource} from '../scripts/live-release-checks.mjs';

const tool=id=>specs.find(s=>s.id===id);
test('Bidirectional calculators accept either side and preserve valid paired results',()=>{
 const cases=[
  [25,{l:50},'a',30,'h',25,'Gauge block height','Reverse angle'],
  [26,{l:50},'a',30,'h',25,'Gauge block height','Reverse angle'],
  [27,{r:5},'s',1,'h',.05,'Scallop height','Reverse stepover'],
  [31,{d:.5},'v',100,'n',1200,'Spindle speed','Reverse surface speed']
 ];
 for(const [id,base,left,lv,right,rv,forward,reverse] of cases){
  assert.deepEqual(run(tool(id),{...base,[left]:lv,[right]:''}).map(v=>v.label),[forward]);
  assert.deepEqual(run(tool(id),{...base,[left]:'',[right]:rv}).map(v=>v.label),[reverse]);
  assert.deepEqual(run(tool(id),{...base,[left]:lv,[right]:rv}).map(v=>v.label),[forward,reverse]);
  assert.throws(()=>run(tool(id),base),/Enter .* or /);
 }
 assert.equal(run(tool(27),{r:5,h:0})[0].value,0);
 assert.equal(run(tool(25),{l:50,a:0})[0].value,0);
 const rows=batchCalculate(tool(31),'.5,100,\n.5,,1200\n.5,,',run);
 assert.deepEqual(rows.slice(0,2).map(r=>r.results[0].label),['Spindle speed','Reverse surface speed']);
 assert.ok(rows[2].error);
});

test('Reference lookup accepts actual imperial and metric designation styles',()=>{
 for(const q of ['#6-32','# 6–32','6 - 32'])assert.ok(matchesTerms('6-32 UNC 32 TPI',searchTerms(q)),q);
 for(const q of ['M10×1.5','M10x1.5','M10 x 1.5','M10 × 1.5'])assert.ok(matchesTerms('M10 × 1.5 Metric',searchTerms(q)),q);
 assert.ok(!matchesTerms('M10 × 1.5 Metric',searchTerms('M10 x 1.25')));
});

test('Only a successful HEAD skips the fallback GET',async()=>{
 for(const [head,get,expectedMethod,needsReview] of [[200,null,'HEAD',false],[404,200,'GET',false],[405,206,'GET',false],[403,404,'GET',true],[null,403,'GET',true]]){
  const calls=[];
  const result=await checkSource('https://example.com/ref',async(url,method)=>{
   calls.push(method);
   return {status:method==='HEAD'?head:get};
  });
  assert.equal(result.method,expectedMethod);
  assert.equal(result.manualReview,needsReview);
  assert.deepEqual(calls,expectedMethod==='HEAD'?['HEAD']:['HEAD','GET']);
 }
});
