// View-layer conversions. The calculation engine always receives its original native units.
const definitions=[{re:/\(mm\/min(?=[;)])/,factor:25.4,from:'mm/min',to:'in/min'},{re:/\(m\/min(?=[;)])/,factor:.3048,from:'m/min',to:'SFM'},{re:/\(mm(?=[;)])/,factor:25.4,from:'mm',to:'in'}];
export function fieldUnit(field){return definitions.find(d=>d.re.test(field.label))||null}
export function imperialLabel(field){const d=fieldUnit(field);return d?field.label.replace(d.re,'('+d.to):field.label}
export function displayValue(field,value,imperial){const d=fieldUnit(field);return imperial&&d?value/d.factor:value}
export function nativeValue(field,value,imperial){const d=fieldUnit(field);if(value===null||value===undefined||String(value).trim()===''||!imperial||!d)return value;const v=Number(value);return Number.isFinite(v)?v*d.factor:value}
const resultUnits={'mm':[25.4,'in'],'mm/min':[25.4,'in/min'],'m/min':[.3048,'SFM'],'cm³/min':[16.387064,'in³/min'],'mm/tooth':[25.4,'in/tooth']};
export function resultView(rows,imperial){if(!imperial)return rows;return rows.filter(r=>{const d=resultUnits[r.unit];return !d||!rows.some(x=>x.label===r.label&&x.unit===d[1])}).map(r=>{const d=resultUnits[r.unit];if(d&&typeof r.value==='number')return {...r,value:r.value/d[0],unit:d[1]};if(r.unit==='X, Y mm'&&typeof r.value==='string'){const v=r.value.split(',').map(Number);if(v.length===2&&v.every(Number.isFinite))return {...r,value:v.map(x=>(x/25.4).toFixed(7)).join(', '),unit:'X, Y in (from rounded mm)'}}return r})}
export function formatPrecision(value,digits=9){if(typeof value!=='number'||!Number.isFinite(value))return String(value);if(value!==0&&(Math.abs(value)<1e-6||Math.abs(value)>=1e12))return value.toExponential(Math.max(0,digits-1));return new Intl.NumberFormat('en-US',{maximumSignificantDigits:digits,useGrouping:false}).format(value);}
export function csvReport(title,fields,rows){const quote=x=>'"'+String(x??'').replaceAll('"','""')+'"';return [['Tool',title],['Input','Value'],...fields,['Result','Value','Unit'],...rows.map(r=>[r.label,r.value,r.unit]),['Note','Mathematical preview; verify before manufacture.']].map(row=>row.map(quote).join(',')).join('\r\n')+'\r\n'}

export function unitToolbarAllowed(spec){return spec.inputs.some(fieldUnit)&&![2,3,29,31,32,'power-torque','imperial-to-metric'].includes(spec.id);}
