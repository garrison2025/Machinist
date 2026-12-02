// Local-only result actions. Never persist, submit or put inputs/results in a URL.
export function convertLengthText(value,target){
 if(target==='native'||typeof value!=='string')return value;
 const num='[+-]?(?:\\d+(?:\\.\\d*)?|\\.\\d+)(?:e[+-]?\\d+)?',m=value.match(new RegExp('^('+num+')(?:\\s*(mm|in|µm|mil))?(?:\\s*[–—]\\s*('+num+'))?\\s*(mm|in|µm|mil)$','i'));
 if(!m)return value;const unit=m[4],first=m[2]||unit,factor={mm:1,in:25.4,'µm':.001,mil:.0254},fmt=(v,u)=>Number((Number(v)*factor[u]/factor[target]).toPrecision(10))+' '+target;
 return m[3]?fmt(m[1],first)+' – '+fmt(m[3],unit):fmt(m[1],unit);
}
const quote=x=>'"'+String(x??'').replaceAll('"','""')+'"';
export function attachResultActions(form,result,status,{convert=false,rawRows=null}={}){
 const bar=document.createElement('div');bar.className='actions';let select=null,callback=()=>{};
 if(convert){const label=document.createElement('label');label.textContent='Result units ';select=document.createElement('select');select.setAttribute('aria-label','Result length units');for(const [v,t] of [['native','Native'],['mm','Millimeters'],['in','Inches'],['µm','Micrometers'],['mil','Thousandths of an inch (mil)']]){const o=document.createElement('option');o.value=v;o.textContent=t;select.append(o)}label.append(select);bar.append(label);select.addEventListener('change',()=>callback())}
 const button=(name,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=name;b.addEventListener('click',fn);bar.append(b);return b};
 const rows=()=>[...result.querySelectorAll('.result')].map(r=>[r.querySelector('span')?.textContent||'',r.querySelector('strong')?.textContent||'']);
 const fields=()=>[...form.querySelectorAll('input[name]:not([disabled]),select[name]:not([disabled]),textarea[name]:not([disabled])')].map(e=>[e.name,e.tagName==='SELECT'?e.selectedOptions[0]?.textContent:e.value]);
 const title=()=>form.closest('section,details')?.querySelector('h2,summary')?.textContent||'Engineering calculation';
 const report=(raw=false)=>[[title(),''],['Input','Value'],...fields(),['Result','Value'],...(raw&&rawRows?rawRows():rows()),['Scope',status.textContent],['Note','Verify controlled drawings and applicable standards.']];
 const feedback=document.createElement('span');feedback.setAttribute('role','status');
 const copy=button('Copy results',async()=>{if(!rows().length)return;try{await navigator.clipboard.writeText(report().map(r=>r.join(': ')).join('\n'));feedback.textContent='Copied.'}catch{feedback.textContent='Clipboard unavailable; use CSV.'}});
 const csv=button('Export results CSV',()=>{if(!rows().length)return;const blob=new Blob([report(true).map(r=>r.map(quote).join(',')).join('\r\n')+'\r\n'],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=(form.dataset.engineeringReference||form.dataset.advanced||'calculation')+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});
 button('Reset inputs',()=>form.reset());button('Print results',()=>window.print());bar.append(feedback);result.after(bar);
 return {unit:()=>select?.value||'native',onUnit:fn=>{callback=fn},refresh:()=>{const disabled=!rows().length;copy.disabled=disabled;csv.disabled=disabled;feedback.textContent=''}};
}
