import {threadPresets} from './thread-presets.mjs';
export function threadLabel(p){return p.slug.replace(/-(unc|unf)$/,'').replace(/^(\d+)-(\d+)-(\d+)$/,'$1/$2-$3')+' '+p.series}
export function threadRows(query='',series='all',sort='diameter',desc=false){const terms=query.toLowerCase().trim().replace(/×/g,'x').split(/\s+/);const key=['diameter','tpi','pitch','mid','minor'].includes(sort)?sort:'diameter';return threadPresets.map(p=>({...p,name:threadLabel(p),pitch:1/p.tpi,mid:p.diameter-.6495190528/p.tpi,minor:p.diameter-1.0825317547/p.tpi})).filter(p=>(series==='all'||p.series===series)&&terms.every(t=>(p.name+' '+p.slug+' '+p.diameter+' '+p.tpi+' tpi').toLowerCase().includes(t))).sort((a,b)=>(desc?-1:1)*(a[key]-b[key])||a.slug.localeCompare(b.slug))}
export function validIds(raw,allowed,max=32){if(!Array.isArray(raw))return [];return [...new Set(raw.filter(x=>typeof x==='string'&&allowed.includes(x)))].slice(0,max)}
export function recordRecent(raw,id,allowed){return validIds([id,...validIds(raw,allowed)],allowed,8)}
export function toggleFavorite(raw,id,allowed){const a=validIds(raw,allowed);return !allowed.includes(id)?a:a.includes(id)?a.filter(x=>x!==id):[id,...a]}
