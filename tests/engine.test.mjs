import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import {specs,run} from '../src/engine.mjs';
const by=id=>specs.find(s=>s.id===id), defaults=s=>Object.fromEntries(s.inputs.map(f=>[f.id,f.value])), val=(id,o,i=0)=>run(by(id),o)[i].value, near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7*Math.max(1,Math.abs(b)),a+' != '+b);
test('32 unique contracts',()=>{assert.equal(specs.length,32);assert.equal(new Set(specs.map(s=>s.slug)).size,32)});
for(const s of specs)test(s.slug,()=>{if(s.mode==='blocked'){assert.throws(()=>run(s,{}));return}assert.ok(run(s,defaults(s)).length);assert.throws(()=>run(s,{...defaults(s),[s.inputs[0].id]:''}));assert.throws(()=>run(s,{...defaults(s),[s.inputs[0].id]:Infinity}))});
test('6-32 basic geometry',()=>near(val(2,{d:.138,p:32,s:1},1),.138-.6495190528/32));
test('clearance limits 25mm manual',()=>{let o={hl:25,hu:25.021,sl:24.98,su:24.993};near(val(9,o),.007);near(val(9,o,1),.041)});
test('cutting speed formula',()=>near(val(13,{d:10,v:100}),10000/Math.PI));
test('MRR milling',()=>near(val(23,{kind:0,d:20,ap:5,ae:10,vf:1000}),50));
test('position diametric',()=>near(val(20,{x:0,y:0,ax:3,ay:4}),10));
test('sine',()=>near(val(25,{l:100,a:30,h:50}),50));
test('route and high-value registry',()=>{const r=JSON.parse(fs.readFileSync('data/route-candidates.json'));const b=JSON.parse(fs.readFileSync('data/high-value-pages.json'));assert.equal(r.length,114);assert.equal(b.length,22);assert.ok(r.every(x=>x.indexApproved===false));assert.ok(b.every(x=>r.some(y=>y.path===x.path)))});

test('21 basic unified thread facts have sources and no production approval',()=>{const rows=JSON.parse(fs.readFileSync('data/basic-unified-threads.json'));assert.equal(rows.length,21);assert.ok(rows.every(r=>r.sources.length===2&&!r.productionApproved&&r.diameter>0&&r.tpi>0));const s=rows.find(x=>x.slug==='6-32-unc');near(s.diameter,.138);assert.equal(s.tpi,32);const u=rows.find(x=>x.slug==='10-32-unf');near(u.diameter,.19);assert.equal(u.tpi,32)});
