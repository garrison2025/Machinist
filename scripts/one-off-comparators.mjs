import {chromium} from 'playwright';
import fs from 'node:fs';
import {specs,run} from '../src/engine.mjs';
const cases=[
  {
    "id": "tolerance-stack",
    "url": "https://sheesai.com/apps/tolerance-stack-calculator/",
    "steps": [
      [
        "fill",
        "#n1",
        "20"
      ],
      [
        "fill",
        "#t1",
        "0.1"
      ],
      [
        "fill",
        "#n2",
        "-5"
      ],
      [
        "fill",
        "#t2",
        "0.05"
      ],
      [
        "fill",
        "#n3",
        "0"
      ],
      [
        "fill",
        "#t3",
        "0"
      ],
      [
        "fill",
        "#n4",
        "0"
      ],
      [
        "fill",
        "#t4",
        "0"
      ],
      [
        "fill",
        "#n5",
        "0"
      ],
      [
        "fill",
        "#t5",
        "0"
      ],
      [
        "fill",
        "#n6",
        "0"
      ],
      [
        "fill",
        "#t6",
        "0"
      ],
      [
        "fill",
        "#n7",
        "0"
      ],
      [
        "fill",
        "#t7",
        "0"
      ],
      [
        "fill",
        "#n8",
        "0"
      ],
      [
        "fill",
        "#t8",
        "0"
      ]
    ],
    "checks": [],
    "local": [
      {
        "id": 11,
        "inputs": {
          "a": 20,
          "ta": 0.1,
          "b": -5,
          "tb": 0.05
        },
        "label": "Worst-case upper",
        "expected": 15.15
      }
    ],
    "note": "Both worst-case bounds must be read from changed lines. All other dimension rows explicitly zero."
  },
  {
    "id": "zone",
    "url": "https://omnikalc.com/en/construction/true-position-calculator",
    "steps": [
      [
        "fill",
        "X deviation",
        "3"
      ],
      [
        "fill",
        "Y deviation",
        "4"
      ],
      [
        "fill",
        "Position tolerance",
        "12"
      ]
    ],
    "checks": [
      [
        "True position",
        10,
        0.001
      ]
    ],
    "local": [
      {
        "id": 22,
        "inputs": {
          "x": 3,
          "y": 4,
          "t": 12
        },
        "label": "Offset radius",
        "expected": 5
      }
    ],
    "note": "Confirm 10 mm diametrical error, equivalent to local 5 mm offset radius; no claim of visual plot parity."
  }
];
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH});
const normalize=s=>String(s||'').replace(/\s+/g,' ').trim().toLowerCase();
const n=s=>Number(String(s).replaceAll(',',''));
const output=[];
async function testCase(c){
 const p=await browser.newPage();const r={id:c.id,url:c.url,steps:c.steps,note:c.note,actual:[],local:[],status:'unresolved'};
 try{
  const response=await p.goto(c.url,{waitUntil:'domcontentloaded',timeout:20000});
  r.httpStatus=response?.status();if(!response?.ok())throw Error('HTTP '+r.httpStatus);
  await p.waitForTimeout(400);
  const text=()=>p.locator('body').innerText({timeout:5000});
  const describe=()=>p.locator('input:visible,select:visible').evaluateAll(es=>es.map(e=>({tag:e.tagName,type:e.type,id:e.id,name:e.name,placeholder:e.placeholder,label:e.labels?.[0]?.innerText||'',near:e.parentElement?.innerText.slice(0,130)||'',value:e.value,options:e.tagName==='SELECT'?[...e.options].map(o=>o.label).slice(0,40):undefined})));
  r.controlsBefore=await describe();const before=await text();r.inputs=[];
  async function fill(label,value,placeholder,index){
   let q;if(label.startsWith('#'))q=p.locator(label);if(placeholder){const z=p.getByPlaceholder(placeholder,{exact:true});if(typeof index==='number'&&await z.count()>index)q=z.nth(index);else if(await z.count()===1)q=z;}
   if(!q){const z=p.getByLabel(label,{exact:false}).filter({visible:true});if(await z.count()===1&&await z.evaluate(e=>e.tagName==='INPUT'))q=z;}
   if(!q){const els=p.locator('input:visible:not([type=hidden]):not([type=checkbox]):not([type=radio])');const scores=await els.evaluateAll((es,l)=>es.map((e,i)=>{const m=(e.labels?.[0]?.innerText||'')+' '+e.placeholder+' '+e.parentElement?.innerText+' '+e.parentElement?.parentElement?.innerText?.slice(0,170);return {i,s:m.toLowerCase().includes(l.toLowerCase())?1:0};}),label);const hit=scores.filter(x=>x.s);if(hit.length===1)q=els.nth(hit[0].i);}
   if(!q)throw Error('No unique input '+label);const prev=await q.inputValue();await q.fill(value,{timeout:3000});await q.press('Tab',{timeout:3000});r.inputs.push({label,before:prev,actual:await q.inputValue()});
  }
  for(const [kind,label,value,placeholder,index] of c.steps){
   if(kind==='fill')await fill(label,value,placeholder,index);
   else if(kind==='select'){let hits=[];for(const q of await p.locator('select:visible').all()){const opts=await q.locator('option').evaluateAll(es=>es.map(e=>({label:e.label,value:e.value})));const o=opts.find(x=>normalize(x.label)===normalize(label)||normalize(x.value)===normalize(label))??opts.find(x=>normalize(x.label).startsWith(normalize(label)+' '));if(o)hits.push([q,o]);}if(hits.length!==1)throw Error('No unique select '+label);const [q,o]=hits[0];const prev=await q.inputValue();await q.selectOption({value:o.value},{timeout:3000});r.inputs.push({label,before:prev,actual:await q.inputValue()});}
   else if(kind==='click'){let q=p.getByRole('button',{name:label,exact:false});if(await q.count()!==1)q=p.getByText(label,{exact:true});if(await q.count()!==1)throw Error('No unique button '+label);await q.click({timeout:3000});}
   await p.waitForTimeout(200);
  }
  const after=await text();r.controlsAfter=await describe();
  const extract=(source,label)=>{const list=source.split(/\n/).map(x=>x.trim()).filter(Boolean),hits=[];for(let i=0;i<list.length;i++){const line=list[i];if(!normalize(line).startsWith(normalize(label)))continue;let rest=line.slice(label.length).replace(/^[\s:–—=-]+/,'');if(rest.startsWith('(')){rest=rest.replace(/^\([^)]*\)\s*/,'');}if(!/^\s*[-+]?\d/.test(rest))rest=list[i+1]||'';const m=rest.match(/^[-+]?\d[\d,]*(?:\.\d+)?/);if(m)hits.push({text:line+(rest===list[i+1]?' | '+rest:''),value:n(m[0])});}return hits;};
  r.actual=c.checks.map(([label,expected,tol])=>{const old=extract(before,label),now=extract(after,label);const changed=now.filter(x=>!old.some(y=>y.text===x.text));return {label,expected,tol,old,now,changed,pass:changed.some(x=>Math.abs(x.value-expected)<=tol)};});
  r.local=c.local.map(x=>{try{const rows=run(specs.find(s=>s.id===x.id),x.inputs);const result=rows.find(y=>y.label===x.label);return {...x,result,all:rows};}catch(e){return {...x,error:e.message};}});
  r.changedLines=after.split(/\n/).filter(x=>x.trim()&&!before.split(/\n/).includes(x)).slice(0,35);
  const localOk=r.local.every(x=>x.result&&(typeof x.expected==='string'?x.result.value===x.expected:Math.abs(x.result.value-x.expected)<.0001));
  r.status=c.checks.length===0||c.local.length===0?'manual result inspection':r.actual.every(x=>x.pass)&&localOk?'matched':'unresolved';
 }catch(e){r.error=String(e.message).slice(0,400);try{r.controlsAfter=await p.locator('input:visible,select:visible').evaluateAll(es=>es.map(e=>({id:e.id,type:e.type,label:e.labels?.[0]?.innerText,near:e.parentElement?.innerText?.slice(0,100),value:e.value})));}catch{}}
 finally{output.push(r);console.log('CASE6 '+JSON.stringify(r));await p.close();}
}
for(let i=0;i<cases.length;i+=3)await Promise.all(cases.slice(i,i+3).map(testCase));
await browser.close();fs.mkdirSync('artifacts',{recursive:true});fs.writeFileSync('artifacts/competitor-geometry-audit.json',JSON.stringify(output,null,2));console.log('SUMMARY6 '+JSON.stringify({attempted:output.length,matched:output.filter(x=>x.status==='matched').length}));

import {resolveMx,resolveTxt} from 'node:dns/promises';
const dns={domain:'machiningdesk.com',scope:'DNS routing configuration only, not mail delivery'};for(const [key,fn] of [['mx',()=>resolveMx(dns.domain)],['spf',async()=> (await resolveTxt(dns.domain)).flat().filter(x=>x.startsWith('v=spf1'))],['dmarc',async()=> (await resolveTxt('_dmarc.'+dns.domain)).flat().filter(x=>x.startsWith('v=DMARC1'))]]){try{dns[key]=await fn()}catch(e){dns[key]={error:e.code||e.message}}}console.log('MAIL_DNS '+JSON.stringify(dns));fs.writeFileSync('artifacts/mail-dns.json',JSON.stringify(dns,null,2));
