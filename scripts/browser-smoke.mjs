import {chromium} from 'playwright';
import fs from 'node:fs';
import {specs,run} from '../src/engine.mjs';
const cases=[
  {
    "id": "tap",
    "url": "https://www.cncmachiningshops.com/tools/thread-tap-drill-calculator/",
    "steps": [
      [
        "select",
        "M6 × 1.0"
      ],
      [
        "select",
        "M10 × 1.5"
      ]
    ],
    "checks": [
      [
        "Tap Drill",
        8.5,
        0.001
      ]
    ],
    "local": [
      {
        "id": 6,
        "inputs": {
          "d": 10,
          "p": 1.5
        },
        "label": "Approximate cutting tap drill",
        "expected": 8.5
      }
    ]
  },
  {
    "id": "chip",
    "url": "https://www.cncmachiningshops.com/tools/chip-load-calculator/",
    "steps": [
      [
        "fill",
        "Spindle Speed",
        "1200"
      ],
      [
        "fill",
        "Number of Flutes",
        "3"
      ],
      [
        "fill",
        "Feed Rate",
        "180"
      ]
    ],
    "checks": [
      [
        "Chip Load",
        0.05,
        0.0001
      ]
    ],
    "local": [
      {
        "id": 16,
        "inputs": {
          "n": 1200,
          "z": 3,
          "vf": 180
        },
        "label": "Feed per tooth",
        "expected": 0.05
      }
    ]
  },
  {
    "id": "cutting-speed",
    "url": "https://www.cncmachiningshops.com/tools/rpm-to-cutting-speed-calculator/",
    "steps": [
      [
        "fill",
        "Tool Diameter",
        "20"
      ],
      [
        "fill",
        "Spindle Speed",
        "1000"
      ]
    ],
    "checks": [
      [
        "Cutting Speed",
        62.83,
        0.05
      ]
    ],
    "local": [
      {
        "id": 14,
        "inputs": {
          "d": 20,
          "n": 1000
        },
        "label": "Surface speed",
        "expected": 62.8318530718
      }
    ]
  },
  {
    "id": "metric-thread",
    "url": "https://askmachinist.com/tools/three-wire-thread-measurement",
    "steps": [
      [
        "select",
        "mm"
      ],
      [
        "fill",
        "Major diameter D",
        "12"
      ],
      [
        "fill",
        "Pitch",
        "1.75"
      ]
    ],
    "checks": [
      [
        "Pitch diameter used",
        10.86334,
        0.002
      ]
    ],
    "local": [
      {
        "id": 1,
        "inputs": {
          "d": 12,
          "p": 1.75,
          "s": 1
        },
        "label": "Basic pitch diameter",
        "expected": 10.8633416576
      },
      {
        "id": 4,
        "inputs": {
          "d": 12,
          "p": 1.75,
          "s": 1
        },
        "label": "Basic pitch diameter",
        "expected": 10.8633416576
      }
    ]
  },
  {
    "id": "unc-thread",
    "url": "https://askmachinist.com/tools/three-wire-thread-measurement",
    "steps": [
      [
        "fill",
        "Major diameter D",
        "0.375"
      ],
      [
        "fill",
        "Threads per inch",
        "16"
      ]
    ],
    "checks": [
      [
        "Pitch diameter used",
        0.334405,
        0.00002
      ]
    ],
    "local": [
      {
        "id": 2,
        "inputs": {
          "d": 0.375,
          "p": 16,
          "s": 1
        },
        "label": "Basic pitch diameter",
        "expected": 0.3344050592
      }
    ]
  },
  {
    "id": "unf-thread",
    "url": "https://askmachinist.com/tools/three-wire-thread-measurement",
    "steps": [
      [
        "fill",
        "Major diameter D",
        "0.375"
      ],
      [
        "fill",
        "Threads per inch",
        "24"
      ]
    ],
    "checks": [
      [
        "Pitch diameter used",
        0.347937,
        0.00002
      ]
    ],
    "local": [
      {
        "id": 3,
        "inputs": {
          "d": 0.375,
          "p": 24,
          "s": 1
        },
        "label": "Basic pitch diameter",
        "expected": 0.3479367061
      }
    ]
  },
  {
    "id": "sine",
    "url": "https://askmachinist.com/tools/sine-bar-calculator",
    "steps": [
      [
        "select",
        "mm"
      ],
      [
        "fill",
        "Sine bar length",
        "150"
      ],
      [
        "fill",
        "Angle",
        "30"
      ]
    ],
    "checks": [
      [
        "Stack height",
        75,
        0.01
      ]
    ],
    "local": [
      {
        "id": 25,
        "inputs": {
          "l": 150,
          "a": 30,
          "h": 75
        },
        "label": "Gauge block height",
        "expected": 75
      },
      {
        "id": 26,
        "inputs": {
          "l": 150,
          "a": 30,
          "h": 75
        },
        "label": "Gauge block height",
        "expected": 75
      }
    ]
  },
  {
    "id": "position",
    "url": "https://www.cncmachiningshops.com/tools/gdt-calculator/",
    "steps": [
      [
        "fill",
        "Nominal Size",
        "10",
        "Example: 2"
      ],
      [
        "fill",
        "Size Tolerance +",
        "0.05",
        "Example: 0.005",
        0
      ],
      [
        "fill",
        "Size Tolerance -",
        "0.00",
        "Example: 0.005",
        1
      ],
      [
        "fill",
        "Listed Position Tolerance",
        "0.05",
        "Example: 0.014"
      ],
      [
        "fill",
        "X-Deviation",
        "0.03",
        "Example: 0.009"
      ],
      [
        "fill",
        "Y-Deviation",
        "0.04",
        "Example: 0.005"
      ],
      [
        "fill",
        "Measured Size",
        "10.02",
        "Example: 2.004"
      ]
    ],
    "checks": [
      [
        "Position Error",
        0.1,
        0.0001
      ],
      [
        "Bonus Tolerance",
        0.02,
        0.0001
      ]
    ],
    "local": [
      {
        "id": 20,
        "inputs": {
          "x": 0,
          "y": 0,
          "ax": 0.03,
          "ay": 0.04
        },
        "label": "Diametrical position error",
        "expected": 0.1
      },
      {
        "id": 21,
        "inputs": {
          "kind": 0,
          "mmc": 10,
          "actual": 10.02,
          "t": 0.05
        },
        "label": "Total diametric tolerance",
        "expected": 0.07
      }
    ],
    "note": "Competitor may calculate radial instead of diametrical position; report discrepancy, not a reason to change correct definition."
  },
  {
    "id": "bolt-circle",
    "url": "https://askmachinist.com/tools/bolt-circle-calculator",
    "steps": [
      [
        "fill",
        "Diameter",
        "120"
      ],
      [
        "fill",
        "Number of holes",
        "4"
      ],
      [
        "fill",
        "Start angle",
        "0"
      ]
    ],
    "checks": [
      [
        "60",
        60,
        0.01
      ]
    ],
    "local": [
      {
        "id": 24,
        "inputs": {
          "d": 120,
          "n": 4,
          "a": 0,
          "x": 0,
          "y": 0
        },
        "label": "Hole 1",
        "expected": "60.000000, 0.000000"
      }
    ],
    "note": "Raw table output inspection required; single number not sufficient."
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
        "Diameter",
        "10"
      ],
      [
        "fill",
        "Stepover",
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
  }
];

const browser=await chromium.launch({headless:true});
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
   let q;if(placeholder){const z=p.getByPlaceholder(placeholder,{exact:true});if(typeof index==='number'&&await z.count()>index)q=z.nth(index);else if(await z.count()===1)q=z;}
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
  r.status=c.id==='bolt-circle'?'manual table inspection':r.actual.every(x=>x.pass)&&localOk?'matched':'unresolved';
 }catch(e){r.error=String(e.message).slice(0,400);try{r.controlsAfter=await p.locator('input:visible,select:visible').evaluateAll(es=>es.map(e=>({id:e.id,type:e.type,label:e.labels?.[0]?.innerText,near:e.parentElement?.innerText?.slice(0,100),value:e.value})));}catch{}}
 finally{output.push(r);console.log('CASE2 '+JSON.stringify(r));await p.close();}
}
for(let i=0;i<cases.length;i+=3)await Promise.all(cases.slice(i,i+3).map(testCase));
await browser.close();fs.mkdirSync('artifacts',{recursive:true});fs.writeFileSync('artifacts/competitor-geometry-audit.json',JSON.stringify(output,null,2));console.log('SUMMARY2 '+JSON.stringify({attempted:output.length,matched:output.filter(x=>x.status==='matched').length}));
