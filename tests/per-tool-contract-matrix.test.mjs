import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {specs,run} from '../src/engine.mjs';
import {modes,runAdvanced} from '../src/advanced.mjs';
import {fieldUnit,displayValue,nativeValue,resultView} from '../src/units.mjs';

// Original mathematical scenarios, not digitized standard tables or competitor captures.
// Each tool: 5 normal, 5 domain/boundary, 5 invalid input, 5 unit/reverse cases.
const fixtures=JSON.parse(fs.readFileSync('data/competitor-acceptance-fixtures.json'));
const PI=Math.PI;
const near=(a,b,context='')=>assert.ok(Number.isFinite(a)&&Math.abs(a-b)<=1e-9*Math.max(1,Math.abs(b)),context+' '+a+' != '+b);
const gcd=(a,b)=>b?gcd(b,a%b):a;
function oracle(id,o){
 switch(id){
 case 1:case 2:case 3:return o.d-Math.sqrt(3)*3/8*(id===1?o.p:1/o.p);
 case 4:return o.d-Math.sqrt(3)*5/8*o.p;
 case 5:return o.d+o.x/o.ratio;
 case 6:return o.d-o.p;
 case 7:return o.d+o.hi;
 case 8:return o.h+o.s;
 case 9:return o.hu-o.sl;
 case 10:return o.sl-o.hu;
 case 11:return (o.a+o.ta)+(o.b+o.tb);
 case 12:case 13:return o.v/(PI*o.d/1000);
 case 14:return o.n*PI*o.d/1000;
 case 15:return o.f*o.z*o.n;
 case 16:return o.vf/o.z/o.n;
 case 17:return o.ap*o.ae*o.f*o.z*o.v/(PI*o.d);
 case 18:return (o.d*o.d-(o.d-2*o.ap)**2)*o.f*o.v/(4*o.d);
 case 19:return o.d*o.v*o.f/4;
 case 20:return 2*Math.sqrt((o.ax-o.x)**2+(o.ay-o.y)**2);
 case 21:return o.t+(o.kind===0?o.actual-o.mmc:o.mmc-o.actual);
 case 22:return Math.sqrt(o.x**2+o.y**2);
 case 23:return (o.kind===0?o.ap*o.ae:o.kind===1?PI*(o.d**2-(o.d-2*o.ap)**2)/4:PI*(o.d/2)**2)*o.vf/1000;
 case 24:return [o.x+o.d/2*Math.cos(o.a*PI/180),o.y+o.d/2*Math.sin(o.a*PI/180)].map(x=>x.toFixed(6)).join(', ');
 case 25:case 26:return o.l*Math.sin(o.a*PI/180);
 case 27:{const half=o.s/2;return half*half/(o.r+Math.sqrt(o.r*o.r-half*half));}
 case 28:return o.n*o.l/o.vf+o.extra;
 case 29:{const n=Math.sign(o.x)*Math.floor(Math.abs(o.x)*o.n+.5),g=gcd(Math.abs(n),o.n);return n/g+'/'+o.n/g;}
 case 30:return ((o.x1-o.x)*o.y0+(o.x-o.x0)*o.y1)/(o.x1-o.x0);
 case 31:return o.v/((PI*o.d)/12);
 case 32:return o.x/[25.4,.3048,16.387064][o.kind];
 default:throw Error('unknown fixture');
 }
}
const normals={
 1:k=>({d:10+k,p:.5+k/4,s:k}),2:k=>({d:.125+k/32,p:16+k*4,s:k}),3:k=>({d:.25+k/32,p:20+k*4,s:k}),4:k=>({d:8+k,p:.5+k/4,s:k}),
 5:k=>({d:10+k,x:k-3,ratio:16}),6:k=>({d:8+k,p:.5+k/4}),7:k=>({d:20+k,lo:-k/1000,hi:k/100}),8:k=>({d:20+k,h:k/100,s:k/200}),
 9:k=>({hl:25,hu:25+k/100,sl:24.9,su:24.95}),10:k=>({hl:25,hu:25.01,sl:25.01+k/100,su:25.1+k/100}),11:k=>({a:20+k,b:-k,ta:k/100,tb:.05}),
 12:k=>({d:10+k,v:20*k,z:k,f:.025*k,maxn:10000,maxf:2000}),13:k=>({d:10+k,v:20*k}),14:k=>({d:10+k,n:100*k}),15:k=>({n:100*k,z:k,f:.05}),16:k=>({n:100*k,z:k,vf:20*k}),
 17:k=>({d:10+k,v:20*k,z:k,f:.05,ap:1+k/10,ae:k,l:100}),18:k=>({d:10+k,v:20*k,f:.1*k,ap:1+k/10,l:100}),19:k=>({d:10+k,v:20*k,f:.1*k,l:100}),
 20:k=>({x:1,y:-2,ax:1+3*k,ay:-2+4*k}),21:k=>({kind:k%2,mmc:10,actual:10+(k%2?-1:1)*k/100,t:.02}),22:k=>({x:3*k,y:-4*k,t:12*k}),23:k=>({kind:(k-1)%3,d:20+k,ap:2,ae:3,vf:100*k}),
 24:k=>({d:20*k,n:k+1,a:0,x:k,y:-k}),25:k=>({l:20*k,a:15+k*5,h:5*k}),26:k=>({l:40*k,a:10+k*5,h:5*k}),27:k=>({r:5+k,s:k,h:.2*k}),28:k=>({l:50*k,vf:100+k,n:k,extra:k/10}),
 29:k=>({x:k/16,n:64}),30:k=>({x0:10,y0:100,x1:30,y1:500,x:10+k}),31:k=>({d:.25+k/8,v:50*k,n:100*k}),32:k=>({x:10*k,kind:(k-1)%3})
};
const metricThreadEdges=[{d:2e-6,p:1e-6},{p:1e-6},{s:100},{d:1e9},{d:1.082533,p:1}];
const inchThreadEdges=[{d:1e-6,p:1e9},{p:1e9},{s:100},{d:1e9},{d:.25,p:5}];
const edge={
 1:metricThreadEdges,2:inchThreadEdges,3:inchThreadEdges,4:metricThreadEdges,
 5:[{x:0},{x:-319.999},{ratio:1e9},{ratio:1e-6,x:0},{d:1e-6,x:0}],
 6:[{p:1e-6},{d:2e-6,p:1e-6},{d:1e9},{p:9.999999},{d:1.000001,p:1}],
 7:[{lo:0,hi:0},{d:0,lo:0,hi:0},{lo:-25,hi:0},{lo:-.1,hi:-.1},{hi:1e9}],
 8:[{h:0},{s:0},{h:0,s:0},{s:24.999999},{d:1e-6,s:0}],
 9:[{hl:25,hu:25,sl:25,su:25},{hl:25,hu:25.01,sl:25,su:25},{hl:0,hu:0,sl:0,su:0},{hl:24,hu:25,sl:25,su:26},{hl:1e9,hu:1e9}],
 10:[{hl:25,hu:25,sl:25,su:25},{hl:25,hu:25.01,sl:25.01,su:25.02},{hl:0,hu:0,sl:0,su:0},{hl:25,hu:26,sl:25.5,su:26.5},{sl:1e9,su:1e9}],
 11:[{ta:0},{tb:0},{a:0,b:0,ta:0,tb:0},{a:-1000000},{b:1e9}],
 12:[{maxn:0,maxf:0},{z:1},{z:10000},{d:1e-6},{v:1e-6}],
 13:[{d:1e-6},{d:1e9},{v:1e-6},{v:1e9},{d:1e-6,v:1e-6}],
 14:[{d:1e-6},{d:1e9},{n:1e-6},{n:1e9},{d:1e-6,n:1e-6}],
 15:[{z:1},{z:10000},{n:1e-6},{f:1e-6},{n:1e9}],
 16:[{z:1},{z:10000},{n:1e-6},{vf:1e-6},{n:1e9}],
 17:[{ae:10},{ae:1e-6},{ap:1e-6},{l:0},{z:1}],
 18:[{ap:5},{ap:1e-6},{l:0},{f:1e-6},{d:4,ap:2}],
 19:[{d:1e-6},{v:1e-6},{f:1e-6},{l:0},{d:1e9}],
 20:[{ax:0,ay:0},{ax:0},{ay:0},{x:-1000000},{ax:1e9}],
 21:[{actual:10},{t:0},{kind:1,actual:10},{kind:1,actual:1e-6},{actual:1e9}],
 22:[{x:0,y:0},{x:0},{y:0},{t:1e-6},{x:-1000000}],
 23:[{ae:20},{kind:1,ap:10},{kind:2},{ap:1e-6},{vf:1e-6}],
 24:[{n:1},{n:360},{d:1e-6},{a:36000},{x:-1000000}],
 25:[{a:0},{a:90},{h:0},{h:100},{l:1e-6,h:0}],
 26:[{a:0},{a:90},{h:0},{h:200},{l:1e-6,h:0}],
 27:[{s:0},{s:10},{h:0},{h:5},{r:1e-6,s:2e-6,h:0}],
 28:[{l:0},{extra:0},{n:1},{n:100000},{vf:1e-6}],
 29:[{x:0},{x:-.3125},{n:1},{n:100000},{x:1e9,n:1}],
 30:[{x:20},{x:40},{x:20.000001},{x:39.999999},{x0:0,y0:0,x:0}],
 31:[{d:1e-6},{v:1e-6},{n:1e-6},{d:1e9},{v:1e9}],
 32:[{x:0},{x:-1e9},{x:1e9},{kind:1},{kind:2}]
};
for(const {id,path,fixture:f} of fixtures){
 const spec=f.mode?modes.find(x=>x.id===f.mode):specs.find(x=>x.id===id);
 const calc=o=>f.mode?runAdvanced(spec,o):run(spec,o);
 const get=(o,rows=calc(o))=>{const r=rows.find(v=>v.label===f.label&&(id===32||v.unit===f.unit));assert.ok(r,path+' result '+f.label);return r};
 const verify=o=>{const rows=calc(o);assert.ok(rows.every(r=>typeof r.value==='number'?Number.isFinite(r.value):typeof r.value==='string'&&r.value.length));const value=get(o,rows).value,expected=oracle(id,o);if(typeof expected==='string')assert.equal(value,expected);else near(value,expected,path);return rows;};
 for(let k=1;k<=5;k++)test(path+' normal '+k,()=>verify(normals[id](k)));
 assert.equal(edge[id].length,5);
 for(const [i,o] of edge[id].entries())test(path+' boundary '+(i+1),()=>verify({...f.inputs,...o}));
 const field=spec.inputs[0];
 for(const [i,bad] of [field.min-1,field.max+1,Infinity,'not-a-number',''].entries())test(path+' invalid '+(i+1),()=>assert.throws(()=>calc({...f.inputs,[field.id]:bad})));
 for(let k=1;k<=5;k++)test(path+' unit or inverse '+k,()=>{
  const o=normals[id](k+5),rows=verify(o);
  if(id===2||id===3){const v=get(o,rows).value;const metric=run(specs.find(x=>x.id===1),{d:o.d*25.4,p:25.4/o.p,s:o.s});near(metric.find(r=>r.label==='Basic pitch diameter').value,v*25.4);}
  else if(id===29){const [a,b]=get(o,rows).value.split('/').map(Number);const reverse=runAdvanced(modes.find(x=>x.id==='fraction-to-decimal'),{a,b});near(reverse[0].value,o.x);}
  else if(id===31){const n=get(o,rows).value;const reverse=calc({d:o.d,n,v:''});near(reverse.find(r=>r.label==='Reverse surface speed').value,o.v);}
  else if(id===32){const result=get(o,rows).value;const reverse=runAdvanced(modes.find(x=>x.id==='imperial-to-metric'),{x:result,kind:o.kind});near(reverse[0].value,o.x);}
  else if(id===30){const reverse=calc({x0:o.y0,x1:o.y1,y0:o.x0,y1:o.x1,x:get(o,rows).value});near(reverse[0].value,o.x);}
  else{
   const restored={...o};let count=0;
   for(const f of spec.inputs)if(fieldUnit(f)&&Object.hasOwn(o,f.id)){const v=displayValue(f,o[f.id],true);restored[f.id]=nativeValue(f,v,true);near(restored[f.id],o[f.id]);count++;}
   assert.ok(count>0,path+' no unit field');const actual=get(restored,calc(restored)).value,expected=get(o,rows).value;if(typeof expected==='number')near(actual,expected);else assert.equal(actual,expected);
   const converted=resultView(rows,true);assert.ok(converted.length>0);
  }
 });
}
