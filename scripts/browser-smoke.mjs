import {chromium} from 'playwright';
import fs from 'node:fs';
import {specs,run} from '../src/engine.mjs';
const origin='https://www.cncmachiningshops.com/tools/';
const num=x=>Number(String(x).replaceAll(',',''));
const cases=[
 {id:'speed-feed',toolIds:[12,13,15],page:'feeds-and-speeds-calculator/',fields:[['Tool Diameter','Enter diameter','12.5'],['Cutting Speed','Enter cutting speed','78.53981634'],['Number of Flutes','Enter flutes','3'],['Chip Load','Enter chip load','0.04']],checks:[['RPM',2000,1],['Feed Rate',240,1]],local:[{id:12,inputs:{d:12.5,v:78.53981634,z:3,f:0.04,maxn:10000,maxf:2000},labels:['Spindle speed','Feed rate']}]},
 {id:'mrr',toolIds:[23],page:'mrr-calculator/',fields:[['Width of Cut','','7'],['Depth of Cut','','3'],['Feed Rate','','250']],checks:[['MRR',5250,1]],local:[{id:23,inputs:{kind:0,d:20,ap:3,ae:7,vf:250},labels:['Removal rate']}]},
 {id:'time',toolIds:[28],page:'machining-time-calculator/',fields:[['Cutting Length','','180'],['Feed Rate','','120'],['Number of Passes','','3']],checks:[['Machining Time',4.5,0.01]],local:[{id:28,inputs:{l:180,vf:120,n:3,extra:0},labels:['Total time']}]},
 {id:'tap-drill',toolIds:[6],page:'thread-tap-drill-calculator/',selects:[['M10 × 1.5','M10']],checks:[['Tap Drill',8.5,0.01]],local:[{id:6,inputs:{d:10,p:1.5},labels:['Approximate cutting tap drill']}]},
 {id:'interference',toolIds:[10],page:'press-fit-calculator/',fields:[['Shaft OD','Example: 50.05','50.04'],['Hub Bore ID','Example: 50','50'],['Hub OD','Example: 100','100'],['Fit Length','Example: 60','60'],['Elastic Modulus','Example: 210','210'],['Poisson Ratio','Example: 0.3','0.3'],['Friction Coefficient','Example: 0.12','0.12']],checks:[['Diametral Interference',0.04,0.001]],local:[{id:10,inputs:{hl:50,hu:50,sl:50.04,su:50.04},labels:['Minimum interference']}]},
 {id:'fit',toolIds:[7,8,9],page:'tolerance-fit-calculator/',fields:[['Nominal Diameter','','25']],selects:[['h6','h6'],['H7','H7']],checks:[['Maximum shaft diameter',25,0.001],['Minimum shaft diameter',24.987,0.001],['Maximum hole diameter',25.021,0.001],['Minimum hole diameter',25,0.001]],local:[{id:7,inputs:{d:25,lo:0,hi:0.021},labels:['Upper limit']},{id:9,inputs:{hl:25,hu:25.021,sl:24.987,su:25},labels:['Maximum clearance']}]}
];
const browser=await chromium.launch({headless:true});
const out=[];
for(const c of cases){const p=await browser.newPage();const result={id:c.id,url:origin+c.page,toolIds:c.toolIds,scope:'one-time live public UI comparison; not a standards certification',status:'not verified',actual:[],local:[],fields:[]};try{
 const resp=await p.goto(result.url,{waitUntil:'domcontentloaded',timeout:18000});
 result.httpStatus=resp?.status();
 if(!resp?.ok())throw Error('HTTP '+result.httpStatus);
 const fields=p.locator('input:visible, select:visible');
 await p.waitForTimeout(800);
 result.controls=await fields.evaluateAll(es=>es.filter(e=>e.tagName==='SELECT'||['number','text'].includes(e.type)).map(e=>({tag:e.tagName,id:e.id,name:e.name,placeholder:e.placeholder,label:e.labels?.[0]?.innerText||'',near:e.parentElement?.innerText.slice(0,110)||'',options:e.tagName==='SELECT'?[...e.options].map(o=>o.label).slice(0,20):undefined})));
 // Restrict the result lookup to the smallest ancestor containing the calculator fields and result.
 let first;
 async function findField(label,placeholder){
  if(placeholder){const q=p.getByPlaceholder(placeholder,{exact:true});if(await q.count()===1)return q;}
  const q=p.getByLabel(new RegExp(label.replace(/[.*+?^$(){}|[\]\\]/g,'\\$&'),'i'));if(await q.count()===1)return q;
  const labels=p.getByText(new RegExp('^'+label.replace(/[.*+?^$(){}|[\]\\]/g,'\\$&')+'(?:\\s*\\(.*\\))?$','i'),{exact:false});
  for(const el of await labels.all()){for(let i=1;i<=4;i++){const parent=el.locator('xpath='+('../'.repeat(i).replace(/\/$/,'')));const inputs=parent.locator('input:visible');if(await inputs.count()===1)return inputs.first();if(await inputs.count()>1)break;}}
  throw Error('No unique field: '+label);
 }
 const readResults=async()=>p.evaluate(({labels})=>{
  const esc=s=>s.replace(/[.*+?^$(){}|[\]\\]/g,'\\$&');
  return labels.map(label=>{const re=new RegExp('^'+esc(label)+'\\s*[:\\-]?\\s*([-+]?\\d[\\d,]*(?:\\.\\d+)?)\\b','i');const matches=[];
   for(const e of document.querySelectorAll('div,p,span,strong,b,output,td,li')){if(!e.getClientRects().length)continue;const text=e.innerText?.trim().replace(/\s+/g,' ');if(!text||text.length>110)continue;const m=text.match(re);if(m)matches.push({text,value:Number(m[1].replaceAll(',','')),length:text.length});}
   matches.sort((a,b)=>a.length-b.length);return {label,found:matches.slice(0,6)};
  });
 },{labels:c.checks.map(x=>x[0])});
 const before=await readResults();
 for(const [label,placeholder,value] of c.fields||[]){const q=await findField(label,placeholder);if(!first)first=q;await q.fill(value,{timeout:3000});await q.press('Tab',{timeout:3000});result.fields.push({label,value,actual:await q.inputValue()});}
 for(const [label,needle] of c.selects||[]){const selects=await p.locator('select:visible').all();let matched=0;for(const q of selects){const options=await q.locator('option').evaluateAll(es=>es.map(e=>({label:e.label,value:e.value})));const exact=options.find(e=>e.label===label)||options.find(e=>e.label.startsWith(needle));if(exact){await q.selectOption({value:exact.value},{timeout:3000});result.fields.push({label,value:exact.label,actual:await q.inputValue()});matched++;break;}}if(matched!==1)throw Error('No unique select option '+label);}
 await p.waitForTimeout(800);
 const after=await readResults();
 result.actual=c.checks.map(([label,expected,tolerance],i)=>{const old=before[i]?.found??[],now=after[i]?.found??[];const changed=now.filter(x=>!old.some(y=>y.text===x.text));const match=changed.find(x=>Math.abs(x.value-expected)<=tolerance);return {label,expected,tolerance,observed:changed,passed:!!match};});
 result.local=c.local.map(t=>{try{return {id:t.id,inputs:t.inputs,results:run(specs.find(s=>s.id===t.id),t.inputs).map(x=>({label:x.label,value:x.value,unit:x.unit}))}}catch(e){return {id:t.id,error:e.message}}});
 result.status=result.actual.every(x=>x.passed)?'live competitor results matched arithmetic':'unresolved result/selector or numerical discrepancy';
 }catch(e){result.error=String(e.message).slice(0,400);}finally{out.push(result);console.log('COMPETITOR_CASE '+JSON.stringify(result));await p.close();}
}
await browser.close();
fs.mkdirSync('artifacts',{recursive:true});fs.writeFileSync('artifacts/one-time-competitor-audit.json',JSON.stringify(out,null,2));
console.log('COMPETITOR_SUMMARY '+JSON.stringify({attempted:out.length,matched:out.filter(x=>x.status==='live competitor results matched arithmetic').length,notes:'No claim for untested tools; input and changed live output required; diagnostic branch not for merge.'}));