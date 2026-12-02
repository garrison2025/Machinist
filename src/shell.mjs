import {searchTerms,matchesTerms} from './search.mjs';
const search=document.querySelector('#search');
const referenceResults=document.querySelector('#directory-references');
const referenceLinks=[...document.querySelectorAll('#quick-find [data-quick-reference]')];
let activeFilter='all';
const filterButtons=[...document.querySelectorAll('[data-filter]')];
function filterDirectory(){
 const terms=searchTerms(search?.value||'');
 let count=0;
 for(const e of document.querySelectorAll('[data-search]')){
  if(e.closest('.featured'))continue;
  const group=activeFilter==='all'||!e.dataset.group||e.dataset.group===activeFilter;
  e.hidden=!matchesTerms(e.dataset.search,terms)||!group;
  if(!e.hidden&&e.classList.contains('tool-tile'))count++;
 }
 const references=new Map();
 if(terms.length&&referenceResults){
  for(const a of referenceLinks){
   if(matchesTerms(a.dataset.quick,terms)&&!references.has(a.getAttribute('href')))references.set(a.getAttribute('href'),a.querySelector('strong').textContent);
   if(references.size===12)break;
  }
 }
 if(referenceResults){
  const list=referenceResults.querySelector('ul');
  list.replaceChildren();
  for(const [href,name] of references){
   const li=document.createElement('li'),a=document.createElement('a');
   a.href=href;a.textContent=name;li.append(a);list.append(li);
  }
  referenceResults.hidden=!references.size;
 }
 const label=document.querySelector('#tool-count');
 if(label)label.textContent=count+' '+(count===1?'tool':'tools')+(references.size?' · '+references.size+(references.size===1?' reference':' references'):'');
 const empty=document.querySelector('#search-empty');
 if(empty)empty.hidden=!!(count||references.size||[...document.querySelectorAll('[data-search]')].some(e=>!e.hidden&&!e.closest('.featured')));
}
const clearSearch=document.querySelector('#clear-directory-search');
function clearDirectorySearch(){if(!search)return;search.value='';filterDirectory();search.focus();}
search?.addEventListener('input',filterDirectory);
search?.addEventListener('change',filterDirectory);
search?.addEventListener('keydown',e=>{if(e.key==='Escape'&&search.value){e.preventDefault();clearDirectorySearch();}});
clearSearch?.addEventListener('click',clearDirectorySearch);
search?.addEventListener('search',filterDirectory);for(const b of filterButtons)b.addEventListener('click',()=>{activeFilter=b.dataset.filter;for(const c of filterButtons)c.setAttribute('aria-pressed',String(c===b));filterDirectory()});
function hashFilter(){const id=location.hash.slice(1).toLowerCase(),b=filterButtons.find(x=>x.dataset.filter.toLowerCase()===id);if(b){b.click();document.querySelector('.filters')?.scrollIntoView({block:'start'})}}hashFilter();addEventListener('hashchange',hashFilter);
const navToggle=document.querySelector('.nav-toggle'),navLinks=document.querySelector('#nav-links');navToggle?.addEventListener('click',()=>{const open=navToggle.getAttribute('aria-expanded')!=='true';navToggle.setAttribute('aria-expanded',String(open));navLinks.classList.toggle('open',open)});for(const a of navLinks?.querySelectorAll('a')||[])if(a.pathname===location.pathname&&!a.hash)a.setAttribute('aria-current','page');document.addEventListener('keydown',e=>{if(e.key==='Escape'&&navToggle?.getAttribute('aria-expanded')==='true'){navToggle.click();navToggle.focus()}});
const theme=document.querySelector('.theme-toggle');let stored;try{stored=localStorage.getItem('machinist-theme')}catch{}const applyTheme=t=>{document.documentElement.dataset.theme=t;theme?.setAttribute('aria-label',t==='dark'?'Switch to light theme':'Switch to dark theme');theme?.setAttribute('aria-pressed',String(t==='dark'))};applyTheme(stored==='dark'||stored==='light'?stored:matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');theme?.addEventListener('click',()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';applyTheme(t);try{localStorage.setItem('machinist-theme',t)}catch{}});

const quick=document.querySelector('#quick-find'),query=document.querySelector('#quick-query');if(quick){const trigger=document.querySelector('.global-search'),links=[...quick.querySelectorAll('[data-quick]')];let opener=null;
function filterQuick(){const terms=searchTerms(query.value);let count=0;for(const a of links){const match=matchesTerms(a.dataset.quick,terms);a.hidden=!match||count>=12;if(match)count++}quick.querySelector('#quick-empty').hidden=count!==0}
function openQuick(){if(quick.open)return;opener=document.activeElement;query.value='';filterQuick();quick.showModal();query.focus()}
trigger.addEventListener('click',openQuick);quick.querySelector('#close-quick').addEventListener('click',()=>quick.close());quick.addEventListener('cancel',e=>{e.preventDefault();quick.close()});quick.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();quick.close()}},true);quick.addEventListener('close',()=>opener?.focus());query.addEventListener('input',filterQuick);query.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){const a=links.find(x=>!x.hidden);if(a){e.preventDefault();a.focus()}}else if(e.key==='Enter'){const a=links.find(x=>!x.hidden);if(a){e.preventDefault();a.click()}}});quick.addEventListener('click',e=>{if(e.target===quick){const r=quick.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)quick.close()}});document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openQuick()}})}

