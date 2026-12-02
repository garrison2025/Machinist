// Local-only result actions. Never persist, submit or put inputs/results in a URL.
export function convertLengthText(value,target){
 if(target==='native'||typeof value!=='string')return value;
 const num='[+-]?(?:\\d+(?:\\.\\d*)?|\\.\\d+)(?:e[+-]?\\d+)?',m=value.match(new RegExp('^('+num+')(?:\\s*(mm|in|µm|mil))?(?:\\s*[–—]\\s*('+num+'))?\\s*(mm|in|µm|mil)$','i'));
 if(!m)return value;const unit=m[4],first=m[2]||unit,factor={mm:1,in:25.4,'µm':.001,mil:.0254},fmt=(v,u)=>Number((Number(v)*factor[u]/factor[target]).toPrecision(10))+' '+target;
 return m[3]?fmt(m[1],first)+' – '+fmt(m[3],unit):fmt(m[1],unit);
}
const quote=x=>'"'+String(x??'').replaceAll('"','""')+'"';
export const reportCsv=rows=>rows.map(r=>r.map(quote).join(',')).join('\r\n')+'\r\n';
export const rawCalculationRows=rows=>rows.map(r=>[r.label,r.value,r.unit??'']);
function node(tag,text){const e=document.createElement(tag);if(text!==undefined)e.textContent=String(text);return e;}
export function reportFields(form){return [...form.querySelectorAll('input[name]:not([disabled]),select[name]:not([disabled]),textarea[name]:not([disabled])')].map(e=>{const label=e.labels?.[0]||e.closest('label'),text=label?[...label.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join(' ').trim():e.name,legend=e.closest('fieldset')?.querySelector('legend')?.textContent;return [(legend?legend+' — ':'')+(text||e.name),e.type==='checkbox'?(e.checked?'Confirmed':'Not confirmed'):e.tagName==='SELECT'?e.selectedOptions[0]?.textContent:e.value];});}
// No new tab, iframe, inline script, network or persistent report. The print DOM is removed after printing.
export function printCalculation({title,fields,rows,method,scope,extra}){
 if(!rows?.length)return false;
 document.querySelector('[data-print-report]')?.remove();
 const report=node('article');report.dataset.printReport='';report.className='calculation-print-report';
 report.append(node('p','MACHINING DESK · CALCULATION REPORT'),node('h1',title));
 const section=(heading,values,headers)=>{const s=node('section');s.append(node('h2',heading));const table=node('table'),thead=node('thead'),tr=node('tr');for(const text of headers){const th=node('th',text);th.scope='col';tr.append(th);}thead.append(tr);const tbody=node('tbody');for(const row of values){const tr=node('tr');for(let i=0;i<headers.length;i++)tr.append(node('td',row[i]??''));tbody.append(tr);}table.append(thead,tbody);s.append(table);report.append(s);};
 section('Input parameters',fields,['Parameter','Entered value']);const hasUnits=rows.some(r=>r.length>2);section('Calculated results',rows,hasUnits?['Result','Value','Unit']:['Result','Value']);
 if(extra){const s=node('section');s.append(node('h2','Coordinate details'),extra.cloneNode(true));report.append(s)}
 report.append(node('h2','Calculation method'),node('p',method||'Mathematical reference calculation from the displayed inputs. See the source calculator for formula details.'),node('h2','Scope and limitations'),node('p',scope||'Verify all supplied inputs and applicable standards.'),node('p','Mathematical calculation only — not a certified engineering or inspection report. Verify the controlled drawing, applicable standard and machine constraints.'));
 document.body.append(report);document.body.classList.add('printing-calculation');
 const cleanup=()=>{report.remove();if(!document.querySelector('[data-print-report]'))document.body.classList.remove('printing-calculation')};
 window.addEventListener('afterprint',cleanup,{once:true});try{window.print()}catch(e){window.removeEventListener('afterprint',cleanup);cleanup();throw e;}return true;
}
export function attachResultActions(form,result,status,{convert=false,rawRows=null,title:customTitle,method:customMethod,fields:customFields,extraPrint}={}){
 const bar=document.createElement('div');bar.className='actions';let select=null,callback=()=>{};
 if(convert){const label=document.createElement('label');label.textContent='Result units ';select=document.createElement('select');select.setAttribute('aria-label','Result length units');for(const [v,t] of [['native','Native'],['mm','Millimeters'],['in','Inches'],['µm','Micrometers'],['mil','Thousandths of an inch (mil)']]){const o=document.createElement('option');o.value=v;o.textContent=t;select.append(o)}label.append(select);bar.append(label);select.addEventListener('change',()=>callback())}
 const button=(name,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=name;b.addEventListener('click',fn);bar.append(b);return b};
 const rows=()=>[...result.querySelectorAll('.result')].map(r=>[r.querySelector('span')?.textContent||'',r.querySelector('strong')?.textContent||'']);
 const fields=()=>customFields?customFields():reportFields(form);
 const section=()=>form.closest('section,details'),title=()=>customTitle||section()?.querySelector('h2,summary')?.textContent||'Engineering calculation';
 const method=()=>customMethod||section()?.querySelector('.formula')?.textContent||section()?.querySelector('p:not(.status)')?.textContent||'See the stated calculation method and source reference.';
 const report=(raw=false)=>{const rr=raw&&rawRows?rawRows():rows();return [[title(),''],['Input','Value'],...fields(),rr.some(r=>r.length>2)?['Result','Value','Unit']:['Result','Value'],...rr,['Method',method()],['Scope',status.textContent],['Note',raw&&rawRows?'Unrounded numeric engine results in the selected units; floating-point representation is not an accuracy guarantee.':'Displayed reference precision; verify the underlying method and applicable standard.']];};
 const feedback=document.createElement('span');feedback.setAttribute('role','status');
 const copy=button('Copy results',async()=>{if(!rows().length)return;try{await navigator.clipboard.writeText(report().map(r=>r.join(': ')).join('\n'));feedback.textContent='Copied.'}catch{feedback.textContent='Clipboard unavailable; use CSV.'}});
 const csv=button('Export results CSV',()=>{if(!rows().length)return;const blob=new Blob([reportCsv(report(true))],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=(form.dataset.engineeringReference||form.dataset.advanced||form.closest('[data-workbench]')?.dataset.workbench||'calculation')+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});
 button('Reset inputs',()=>form.reset());const print=button('Print results',()=>printCalculation({title:title(),fields:fields(),rows:rows(),method:method(),scope:status.textContent,extra:extraPrint?.()}));bar.append(feedback);result.after(bar);
 return {unit:()=>select?.value||'native',onUnit:fn=>{callback=fn},refresh:()=>{const disabled=!rows().length;copy.disabled=disabled;csv.disabled=disabled;print.disabled=disabled;feedback.textContent=''}};
}
