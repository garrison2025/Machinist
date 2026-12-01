import {specs,run} from './engine.mjs';
const form=document.querySelector('[data-tool]'), fmt=x=>typeof x==='number'?new Intl.NumberFormat('en-US',{maximumSignificantDigits:9}).format(x):x;
if(form){const s=specs.find(x=>x.id===Number(form.dataset.tool));const result=document.querySelector('#results'),status=document.querySelector('#status');let last=[];
function render(){try{last=run(s,Object.fromEntries(new FormData(form)));result.replaceChildren();for(const r of last){const div=document.createElement('div');div.className='result';const a=document.createElement('span'),b=document.createElement('strong');a.textContent=r.label;b.textContent=fmt(r.value)+' '+r.unit;div.append(a,b);result.append(div)}status.textContent='Calculated from your inputs. Verify before use.';document.querySelector('#copy').disabled=false;document.querySelector('#export').disabled=false}catch(e){last=[];result.replaceChildren();status.textContent=e.message;document.querySelector('#copy').disabled=true;document.querySelector('#export').disabled=true}}
form.addEventListener('submit',e=>{e.preventDefault();render()});form.addEventListener('input',render);form.addEventListener('reset',()=>queueMicrotask(render));render();
const report=()=>[s.name,...Array.from(new FormData(form)).map(([k,v])=>s.inputs.find(f=>f.id===k).label+': '+v),...last.map(r=>r.label+': '+fmt(r.value)+' '+r.unit),'Preview; not a certified engineering result.'].join('\n');
document.querySelector('#copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(report());status.textContent='Copied.'}catch{status.textContent='Clipboard unavailable; use Download.'}});
document.querySelector('#export').addEventListener('click',()=>{const u=URL.createObjectURL(new Blob([report()],{type:'text/plain'}));const a=document.createElement('a');a.href=u;a.download=s.slug+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)});
}
const search=document.querySelector('#search');if(search)search.addEventListener('input',()=>{const q=search.value.trim().toLowerCase();for(const e of document.querySelectorAll('[data-search]'))e.hidden=!e.dataset.search.includes(q)});

import {modes,runAdvanced} from './advanced.mjs';
for(const form of document.querySelectorAll('form[data-advanced]')){
 const s=modes.find(m=>m.id===form.dataset.advanced),panel=form.closest('[data-mode]'),result=panel.querySelector('[data-mode-results]'),status=panel.querySelector('[data-mode-status]');
 const render=()=>{result.replaceChildren();try{for(const r of runAdvanced(s,Object.fromEntries(new FormData(form)))){const div=document.createElement('div');div.className='result';const a=document.createElement('span'),b=document.createElement('strong');a.textContent=r.label;b.textContent=fmt(r.value)+' '+r.unit;div.append(a,b);result.append(div)}status.textContent='Mathematical result · not certification'}catch(e){status.textContent=e.message}};
 form.addEventListener('submit',e=>{e.preventDefault();render()});form.addEventListener('input',render);render();
}
if(form){const svgNS='http://www.w3.org/2000/svg',id=Number(form.dataset.tool),out=document.querySelector('#results');
 const mk=(tag,attrs)=>{const e=document.createElementNS(svgNS,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);return e};
 const graphic=document.createElement('div');graphic.className='plot';out.after(graphic);
 function draw(){graphic.replaceChildren();const vals=Object.fromEntries(Array.from(new FormData(form)).map(([k,v])=>[k,Number(v)]));try{run(specs.find(s=>s.id===id),Object.fromEntries(new FormData(form)))}catch{return}
 const svg=mk('svg',{viewBox:'0 0 320 200',role:'img','aria-label':'Calculated geometry visualization'});
 if(id===24){svg.append(mk('circle',{cx:160,cy:100,r:76,fill:'none',stroke:'#7b92a6','stroke-dasharray':'4 4'}));for(let i=0;i<vals.n;i++){let a=(vals.a+i*360/vals.n)*Math.PI/180;svg.append(mk('circle',{cx:160+76*Math.cos(a),cy:100-76*Math.sin(a),r:3,fill:'#155da1'}))}}
 else if(id===22){let r=vals.t/2,m=Math.max(r,Math.hypot(vals.x,vals.y),.000001),k=76/m;svg.append(mk('circle',{cx:160,cy:100,r:r*k,fill:'#e7effa',stroke:'#155da1','stroke-width':2}),mk('circle',{cx:160+vals.x*k,cy:100-vals.y*k,r:5,fill:Math.hypot(vals.x,vals.y)<=r?'#087d49':'#bb3636'}))}
 else if(id===9||id===10){let min=Math.min(vals.hl,vals.sl),max=Math.max(vals.hu,vals.su),k=250/Math.max(max-min,1e-12),pos=v=>35+(v-min)*k;svg.append(mk('rect',{x:pos(vals.hl),y:40,width:Math.max(1,(vals.hu-vals.hl)*k),height:30,fill:'#78a5d5'}),mk('rect',{x:pos(vals.sl),y:115,width:Math.max(1,(vals.su-vals.sl)*k),height:30,fill:'#df9c24'}));for(const [txt,y] of [['Hole limits',30],['Shaft limits',105]]){const t=mk('text',{x:35,y,fill:'#15263b','font-size':13});t.textContent=txt;svg.append(t)}}
 else return;
 svg.append(mk('path',{d:'M25 100 H295 M160 15 V185',stroke:'#b2c1cf','stroke-width':'.65','stroke-dasharray':'2 4',fill:'none'}));graphic.append(svg);
 }form.addEventListener('input',draw);form.addEventListener('submit',draw);form.addEventListener('reset',()=>queueMicrotask(draw));draw();
}

if(form){let current=[],saved=null;
 const bar=document.createElement('div');bar.className='actions';const save=document.createElement('button');save.type='button';save.textContent='Pin comparison';const clear=document.createElement('button');clear.type='button';clear.textContent='Clear comparison';clear.hidden=true;bar.append(save,clear);const compare=document.createElement('div');compare.className='comparison';const out=document.querySelector('#results');out.after(bar,compare);
 const s=specs.find(s=>s.id===Number(form.dataset.tool));
 function refresh(){try{current=run(s,Object.fromEntries(new FormData(form)));save.disabled=false}catch{current=[];save.disabled=true}compare.replaceChildren();if(!saved)return;const heading=document.createElement('h3');heading.textContent='Pinned vs current';compare.append(heading);for(let i=0;i<saved.length;i++){const old=saved[i],next=current[i],row=document.createElement('div');row.className='result';const a=document.createElement('span'),b=document.createElement('strong');a.textContent=old.label;b.textContent=fmt(old.value)+' '+old.unit+' → '+(next?fmt(next.value)+' '+next.unit:'—');row.append(a,b);compare.append(row)}}
 save.addEventListener('click',()=>{if(current.length){saved=current.map(x=>({...x}));clear.hidden=false;refresh()}});
 clear.addEventListener('click',()=>{saved=null;clear.hidden=true;refresh()});form.addEventListener('input',refresh);form.addEventListener('submit',refresh);form.addEventListener('reset',()=>queueMicrotask(refresh));refresh();
}
