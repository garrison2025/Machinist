import {specs,run} from './engine.mjs';
import './shell.mjs';
import {prepareControls,nativeInputs,displayInputs,shownResults,saveCsv} from './controls.mjs';
import {formatPrecision,lengthResultView} from './units.mjs';
const form=document.querySelector('[data-tool]'), fmt=x=>typeof x==='number'?formatPrecision(x,9):x;
if(form){const s=specs.find(x=>x.id===Number(form.dataset.tool));const result=document.querySelector('#results'),status=document.querySelector('#status');let last=[],initialRender=true,precision=9;prepareControls(form,s);
const precisionLabel=document.createElement('label'),precisionSelect=document.createElement('select');precisionLabel.className='precision-control';precisionLabel.textContent='Display precision ';precisionSelect.setAttribute('aria-label','Display precision');for(const n of [6,9,12]){const o=document.createElement('option');o.value=n;o.textContent=n+' significant digits';o.selected=n===9;precisionSelect.append(o)}precisionLabel.append(precisionSelect);result.before(precisionLabel);precisionSelect.addEventListener('change',()=>{precision=Number(precisionSelect.value);render();document.dispatchEvent(new Event('machinist:precision'))});
const unitLabel=document.createElement('label'),unitSelect=document.createElement('select');unitLabel.className='precision-control';unitLabel.textContent='Result length units ';unitSelect.setAttribute('aria-label','Primary result length units');for(const [v,t] of [['native','As calculated'],['mm','Millimeters'],['in','Inches'],['µm','Micrometers'],['mil','Thousandths of an inch (mil)']]){const o=document.createElement('option');o.value=v;o.textContent=t;unitSelect.append(o)}unitLabel.append(unitSelect);result.before(unitLabel);unitSelect.addEventListener('change',render);const visibleRows=()=>lengthResultView(shownResults(form,last),unitSelect.value);
function render(){try{const before=new Map([...result.querySelectorAll('.result')].map(row=>[row.querySelector('span')?.textContent,row.querySelector('strong')?.textContent]));last=run(s,nativeInputs(form));result.replaceChildren();const shown=shownResults(form,last);unitLabel.hidden=!shown.some(r=>['mm','in','µm','mil'].includes(r.unit)&&typeof r.value==='number');for(const r of visibleRows()){const div=document.createElement('div');div.className='result';const a=document.createElement('span'),b=document.createElement('strong');a.textContent=r.label;b.textContent=typeof r.value==='number'?formatPrecision(r.value,precision):r.value;if(r.unit){const u=document.createElement('small');u.className='result-unit';u.textContent=r.unit;b.append(u)}div.append(a,b);if(!initialRender&&!document.hidden&&before.get(a.textContent)!==b.textContent)div.classList.add('result-flash');result.append(div)}status.textContent='Calculated from your inputs. Verify before use.';status.dataset.error='false';initialRender=false;document.querySelector('#copy').disabled=false;document.querySelector('#export').disabled=false;document.querySelector('#csv').disabled=false;document.querySelector('#print').disabled=false}catch(e){last=[];result.replaceChildren();status.textContent=e.message;status.dataset.error='true';document.querySelector('#copy').disabled=true;document.querySelector('#export').disabled=true;document.querySelector('#csv').disabled=true;document.querySelector('#print').disabled=true}}
form.addEventListener('submit',e=>{e.preventDefault();render()});form.addEventListener('input',render);form.addEventListener('reset',()=>queueMicrotask(render));render();
const report=()=>[s.name,...displayInputs(form,s).map(([k,v])=>k+': '+v),...visibleRows().map(r=>r.label+': '+(typeof r.value==='number'?formatPrecision(r.value,precision):r.value)+' '+r.unit),'Displayed precision: '+precision+' significant digits; CSV retains unrounded numeric values in selected result units.','Not a certified engineering result.'].join('\n');
document.querySelector('#print').addEventListener('click',()=>printCalculation({title:s.name,fields:displayInputs(form,s),rows:visibleRows().map(r=>[r.label,typeof r.value==='number'?formatPrecision(r.value,precision):r.value,r.unit]),method:s.formula,scope:s.description+' · Display precision: '+precision+' significant digits. Verify all inputs before use.'}));
document.querySelector('#csv').addEventListener('click',()=>saveCsv(s.name,displayInputs(form,s),visibleRows(),s.slug));
document.querySelector('#copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(report());status.textContent='Copied.'}catch{status.textContent='Clipboard unavailable; use Download.'}});
document.querySelector('#export').addEventListener('click',()=>{const u=URL.createObjectURL(new Blob([report()],{type:'text/plain'}));const a=document.createElement('a');a.href=u;a.download=s.slug+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)});
}
if(form){for(const b of document.querySelectorAll('[data-mobile]'))b.addEventListener('click',()=>{if(b.dataset.mobile==='reset')form.reset();else document.querySelector('#copy')?.click()})}


import {modes,runAdvanced} from './advanced.mjs';
import {attachResultActions,printCalculation,rawCalculationRows} from './result-actions.mjs';
for(const form of document.querySelectorAll('form[data-advanced]')){
 const s=modes.find(m=>m.id===form.dataset.advanced),panel=form.closest('[data-mode]'),result=panel.querySelector('[data-mode-results]'),status=panel.querySelector('[data-mode-status]');prepareControls(form,s);
 let advancedRows=[];const actions=attachResultActions(form,result,status,{title:s.title,method:s.formula,fields:()=>displayInputs(form,s),rawRows:()=>rawCalculationRows(advancedRows)});const render=()=>{advancedRows=[];result.replaceChildren();try{advancedRows=shownResults(form,runAdvanced(s,nativeInputs(form)));for(const r of advancedRows){const div=document.createElement('div');div.className='result';const a=document.createElement('span'),b=document.createElement('strong');a.textContent=r.label;b.textContent=(typeof r.value==='number'?formatPrecision(r.value,Number(document.querySelector('select[aria-label="Display precision"]')?.value||9)):r.value)+' '+r.unit;div.append(a,b);result.append(div)}status.textContent='Mathematical result · not certification'}catch(e){status.textContent=e.message}actions.refresh()};
 form.addEventListener('submit',e=>{e.preventDefault();render()});form.addEventListener('input',render);form.addEventListener('reset',()=>queueMicrotask(render));document.addEventListener('machinist:precision',render);render();
}
if(form){const svgNS='http://www.w3.org/2000/svg',id=Number(form.dataset.tool),out=document.querySelector('#results');
 const mk=(tag,attrs)=>{const e=document.createElementNS(svgNS,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);return e};
 const graphic=document.querySelector('[data-plot]')||document.createElement('div');graphic.className='plot';if(!graphic.isConnected)out.after(graphic);
 function draw(){
 graphic.replaceChildren();
 const raw=nativeInputs(form);
 const vals=Object.fromEntries(Object.entries(raw).filter(([,value])=>String(value).trim()!=='').map(([key,value])=>[key,Number(value)]));
 let calculated;
 try{calculated=run(specs.find(s=>s.id===id),raw)}catch{graphic.hidden=true;return}graphic.hidden=false;
 const resultValue=label=>calculated.find(r=>r.label===label)?.value;
 const svg=mk('svg',{viewBox:'0 0 320 200',role:'img','aria-label':'Calculated geometry visualization'});
 if(id===24){svg.append(mk('circle',{cx:160,cy:100,r:76,fill:'none',stroke:'#7b92a6','stroke-dasharray':'4 4'}));for(let i=0;i<vals.n;i++){let a=(vals.a+i*360/vals.n)*Math.PI/180;svg.append(mk('circle',{cx:160+76*Math.cos(a),cy:100-76*Math.sin(a),r:3,fill:'#155da1'}))}}
 else if(id===22){let r=vals.t/2,m=Math.max(r,Math.hypot(vals.x,vals.y),.000001),k=76/m;svg.append(mk('circle',{cx:160,cy:100,r:r*k,fill:'#e7effa',stroke:'#155da1','stroke-width':2}),mk('circle',{cx:160+vals.x*k,cy:100-vals.y*k,r:5,fill:Math.hypot(vals.x,vals.y)<=r?'#087d49':'#bb3636'}))}
 else if(id===9||id===10){let min=Math.min(vals.hl,vals.sl),max=Math.max(vals.hu,vals.su),k=250/Math.max(max-min,1e-12),pos=v=>35+(v-min)*k;svg.append(mk('rect',{x:pos(vals.hl),y:40,width:Math.max(1,(vals.hu-vals.hl)*k),height:30,fill:'#78a5d5'}),mk('rect',{x:pos(vals.sl),y:115,width:Math.max(1,(vals.su-vals.sl)*k),height:30,fill:'#df9c24'}));for(const [txt,y] of [['Hole limits',30],['Shaft limits',105]]){const t=mk('text',{x:35,y,fill:'#15263b','font-size':13});t.textContent=txt;svg.append(t)}}
 else if([1,2,3,4].includes(id)){const p=(id===2||id===3)?1/vals.p:vals.p;const u=(id===2||id===3)?'in':'mm';let d='M25 125';for(let i=0;i<5;i++)d+=' L'+(25+i*54+27)+' 65 L'+(25+(i+1)*54)+' 125';svg.append(mk('path',{d,stroke:'#155da1','stroke-width':2.6,fill:'none'}),mk('path',{d:'M25 65H295 M25 95H295 M25 125H295 M79 145H133 M79 139V151 M133 139V151',stroke:'#7b92a6','stroke-width':1,fill:'none'}));const t=mk('text',{x:160,y:174,'text-anchor':'middle',fill:'#15263b','font-size':12});t.textContent='Pitch '+fmt(p)+' '+u+' · schematic';svg.append(t)}
 else if([12,13,14,17,18,19].includes(id)){const n=id===14?vals.n:1000*vals.v/(Math.PI*vals.d);const v=id===14?Math.PI*vals.d*n/1000:vals.v;svg.append(mk('circle',{cx:90,cy:95,r:53,fill:'#d8e6f0',stroke:'#155da1','stroke-width':2}),mk('circle',{cx:90,cy:95,r:11,fill:'#fff',stroke:'#155da1'}),mk('path',{d:'M90 42V148 M37 95H143 M42 65 Q20 98 48 128',stroke:'#7b92a6',fill:'none','stroke-width':1.4}));for(const [str,x,y] of [['Effective diameter',160,65],[fmt(vals.d)+' mm',160,83],['Surface speed',160,109],[fmt(v)+' m/min',160,127],[fmt(n)+' RPM',160,153]]){const t=mk('text',{x,y,fill:'#15263b','font-size':12});t.textContent=str;svg.append(t)}}
 else if(id===20){const dx=vals.ax-vals.x,dy=vals.ay-vals.y,k=68/Math.max(Math.hypot(dx,dy),1e-9);svg.append(mk('circle',{cx:160,cy:100,r:Math.hypot(dx,dy)*k,fill:'none',stroke:'#7b92a6','stroke-dasharray':'4 4'}),mk('path',{d:'M160 100 L'+(160+dx*k)+' '+(100-dy*k),stroke:'#155da1','stroke-width':2}),mk('circle',{cx:160+dx*k,cy:100-dy*k,r:5,fill:'#155da1'}));const t=mk('text',{x:160,y:187,'text-anchor':'middle',fill:'#15263b','font-size':11});t.textContent='Offset × 2 = '+fmt(2*Math.hypot(dx,dy))+' mm';svg.append(t)}
 else if(id===25||id===26){const a=(vals.a??resultValue('Reverse angle'))*Math.PI/180,x=35,y=157,l=120;svg.append(mk('path',{d:'M35 157 H285 M35 157 L'+(x+l*Math.cos(a))+' '+(y-l*Math.sin(a)),stroke:'#155da1','stroke-width':3,fill:'none'}),mk('circle',{cx:x,cy:y,r:8,fill:'#d8e6f0',stroke:'#155da1'}),mk('circle',{cx:x+l*Math.cos(a),cy:y-l*Math.sin(a),r:8,fill:'#d8e6f0',stroke:'#155da1'}));const t=mk('text',{x:180,y:45,fill:'#15263b','font-size':11});t.textContent='Height = '+fmt(resultValue('Gauge block height')??vals.h)+' mm';svg.append(t)}
 else if(id===27){const h=resultValue('Scallop height')??vals.h,t=mk('text',{x:160,y:178,'text-anchor':'middle',fill:'#15263b','font-size':11});t.textContent='Scallop = '+fmt(h)+' mm';svg.append(mk('path',{d:'M20 125 Q80 55 160 125 Q240 55 300 125 M20 145H300',stroke:'#155da1',fill:'none','stroke-width':2}),t)}
 else {graphic.hidden=true;return;}
 svg.append(mk('path',{d:'M25 100 H295 M160 15 V185',stroke:'#b2c1cf','stroke-width':'.65','stroke-dasharray':'2 4',fill:'none'}));graphic.append(svg);
 }form.addEventListener('input',draw);form.addEventListener('submit',draw);form.addEventListener('reset',()=>queueMicrotask(draw));draw();
}

if(form){let current=[],saved=null;
 const bar=document.querySelector('[data-comparison-actions]'),save=bar.querySelector('[data-pin-comparison]'),clear=bar.querySelector('[data-clear-comparison]'),compare=document.querySelector('[data-comparison-output]');
 const s=specs.find(s=>s.id===Number(form.dataset.tool));
 function refresh(){try{current=run(s,nativeInputs(form));save.disabled=false}catch{current=[];save.disabled=true}compare.replaceChildren();if(!saved)return;const heading=document.createElement('h3');heading.textContent='Pinned vs current';compare.append(heading);const before=shownResults(form,saved),after=shownResults(form,current);for(let i=0;i<before.length;i++){const old=before[i],next=after.find(r=>r.label===old.label&&r.unit===old.unit),row=document.createElement('div');row.className='result';const a=document.createElement('span'),b=document.createElement('strong');a.textContent=old.label;b.textContent=fmt(old.value)+' '+old.unit+' → '+(next?fmt(next.value)+' '+next.unit:'—');row.append(a,b);compare.append(row)}}
 save.addEventListener('click',()=>{if(current.length){saved=current.map(x=>({...x}));clear.hidden=false;refresh()}});
 clear.addEventListener('click',()=>{saved=null;clear.hidden=true;refresh()});form.addEventListener('input',refresh);form.addEventListener('submit',refresh);form.addEventListener('reset',()=>queueMicrotask(refresh));refresh();
}

import {initWorkspace,initLinkedWorkbenches} from './workspace.mjs';
initWorkspace();

import {initLibrary} from './library-ui.mjs';
initLibrary();
import {initPreferences} from './preferences.mjs';
initPreferences();

import {initFitReference} from './fit-ui.mjs';
initFitReference();

import {initEngineeringReference} from './engineering-reference-ui.mjs';
initEngineeringReference();
initLinkedWorkbenches();

document.documentElement.dataset.appReady='true';
