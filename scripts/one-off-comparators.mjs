import {chromium} from 'playwright';
import fs from 'node:fs';
import {specs,run} from '../src/engine.mjs';
const cases=[
  {
    "id": "turning",
    "url": "https://chaaam.com/engineers/cnc-speed-feed-calculator/",
    "steps": [
      [
        "select",
        "Turning"
      ],
      [
        "fill",
        "#diameter",
        "10"
      ],
      [
        "fill",
        "#cuttingSpeed",
        "31.4159265359"
      ],
      [
        "fill",
        "#feedPerRev",
        "0.2"
      ],
      [
        "fill",
        "#turningAxialDepth",
        "2"
      ],
      [
        "click",
        "Calculate feeds & speeds"
      ]
    ],
    "checks": [
      [
        "Spindle speed",
        1000,
        1
      ],
      [
        "Feed rate",
        200,
        1
      ]
    ],
    "local": [
      {
        "id": 18,
        "inputs": {
          "d": 10,
          "v": 31.4159265359,
          "f": 0.2,
          "ap": 2,
          "l": 100
        },
        "label": "Removal rate",
        "expected": 10.0530964915
      }
    ],
    "note": "Competitor turning MRR approximate; only compare RPM and feed, not different MRR geometry."
  },
  {
    "id": "scallop",
    "url": "https://chaaam.com/engineers/cnc-calculators/",
    "steps": [
      [
        "click",
        "Ball-Nose Stepover & Cusp Height"
      ],
      [
        "fill",
        "#field-toolDiameter",
        "10"
      ],
      [
        "fill",
        "#field-stepover",
        "6"
      ],
      [
        "click",
        "Calculate"
      ]
    ],
    "checks": [
      [
        "Cusp height",
        1,
        0.01
      ]
    ],
    "local": [
      {
        "id": 27,
        "inputs": {
          "r": 5,
          "s": 6,
          "h": 1
        },
        "label": "Scallop height",
        "expected": 1
      }
    ]
  },
  {
    "id": "fraction",
    "url": "https://mmruleronline.com/decimal-to-fraction/",
    "steps": [
      [
        "select",
        "64"
      ],
      [
        "fill",
        "#decInput",
        "0.4375"
      ]
    ],
    "checks": [],
    "local": [
      {
        "id": 29,
        "inputs": {
          "x": 0.4375,
          "n": 64
        },
        "label": "Nearest fraction",
        "expected": "7/16"
      }
    ],
    "note": "Verify chosen 64ths precision and changed fraction field."
  },
  {
    "id": "tolerance-stack",
    "url": "https://sheesai.com/apps/tolerance-stack-calculator/",
    "steps": [
      [
        "fill",
        "Dim 1 nominal",
        "20"
      ],
      [
        "fill",
        "Dim 1 tolerance",
        "0.10"
      ],
      [
        "fill",
        "Dim 2 nominal",
        "-5"
      ],
      [
        "fill",
        "Dim 2 tolerance",
        "0.05"
      ]
    ],
    "checks": [
      [
        "Worst-case limits",
        14.85,
        0.001
      ]
    ],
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
    "note": "Check changed result range manually."
  },
  {
    "id": "sfm",
    "url": "https://chaaam.com/engineers/cnc-speed-feed-calculator/",
    "steps": [
      [
        "select",
        "Imperial"
      ],
      [
        "fill",
        "#diameter",
        "0.5"
      ],
      [
        "fill",
        "#cuttingSpeed",
        "130.8996939"
      ],
      [
        "fill",
        "#feedPerTooth",
        "0.002"
      ],
      [
        "fill",
        "#flutes",
        "4"
      ],
      [
        "click",
        "Calculate feeds & speeds"
      ]
    ],
    "checks": [
      [
        "Spindle speed",
        1000,
        1
      ]
    ],
    "local": [
      {
        "id": 31,
        "inputs": {
          "d": 0.5,
          "v": 130.8996939,
          "n": 1000
        },
        "label": "Spindle speed",
        "expected": 1000
      }
    ]
  },
  {
    "id": "zone",
    "url": "https://machiningcalculators.com/true-position-visual-analyzer",
    "steps": [
      [
        "fill",
        "Nominal X",
        "0"
      ],
      [
        "fill",
        "Nominal Y",
        "0"
      ],
      [
        "fill",
        "Actual X",
        "3"
      ],
      [
        "fill",
        "Actual Y",
        "4"
      ],
      [
        "fill",
        "Position tolerance",
        "12"
      ],
      [
        "click",
        "Calculate"
      ]
    ],
    "checks": [
      [
        "Radial deviation",
        5,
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
    ]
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
 finally{output.push(r);console.log('CASE5 '+JSON.stringify(r));await p.close();}
}
for(let i=0;i<cases.length;i+=3)await Promise.all(cases.slice(i,i+3).map(testCase));
await browser.close();fs.mkdirSync('artifacts',{recursive:true});fs.writeFileSync('artifacts/competitor-geometry-audit.json',JSON.stringify(output,null,2));console.log('SUMMARY5 '+JSON.stringify({attempted:output.length,matched:output.filter(x=>x.status==='matched').length}));

import {resolveMx,resolveTxt} from 'node:dns/promises';
const dns={domain:'machiningdesk.com',scope:'DNS routing configuration only, not mail delivery'};for(const [key,fn] of [['mx',()=>resolveMx(dns.domain)],['spf',async()=> (await resolveTxt(dns.domain)).flat().filter(x=>x.startsWith('v=spf1'))],['dmarc',async()=> (await resolveTxt('_dmarc.'+dns.domain)).flat().filter(x=>x.startsWith('v=DMARC1'))]]){try{dns[key]=await fn()}catch(e){dns[key]={error:e.code||e.message}}}console.log('MAIL_DNS '+JSON.stringify(dns));fs.writeFileSync('artifacts/mail-dns.json',JSON.stringify(dns,null,2));
