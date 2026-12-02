import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import {spawn} from 'node:child_process';
import assert from 'node:assert/strict';
const root=path.resolve('dist'),mime={'.html':'text/html; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.txt':'text/plain','.png':'image/png','.svg':'image/svg+xml'};
const server=http.createServer((req,res)=>{
 try{let f=path.resolve(root,'.'+new URL(req.url,'http://localhost').pathname);if(f!==root&&!f.startsWith(root+path.sep))throw Error('outside root');if(fs.statSync(f).isDirectory())f=path.join(f,'index.html');const body=fs.readFileSync(f);
 res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'none'; object-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",'Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff'});res.end(body);
 }catch{res.writeHead(404);res.end();}
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const origin='http://127.0.0.1:'+server.address().port;
fs.mkdirSync('artifacts/lighthouse',{recursive:true});
const results=[];
try {
 for(const p of ['/','/tools/speeds-and-feeds-calculator/','/threads/6-32-unc/']){
  for(const formFactor of ['mobile','desktop']){
   const file='artifacts/lighthouse/'+(p==='/'?'home':p.split('/').filter(Boolean).at(-1))+'-'+formFactor+'.json';
   const args=['--no-install','lighthouse',origin+p,'--quiet','--output=json','--output-path='+file,'--chrome-flags=--headless --no-sandbox --disable-dev-shm-usage','--only-categories=performance,accessibility,best-practices',...(formFactor==='desktop'?['--preset=desktop']:[])];
   const code=await new Promise((resolve,reject)=>{const child=spawn('npx',args,{stdio:'inherit',env:process.env});child.once('error',reject);child.once('exit',resolve);});
   assert.equal(code,0,'Lighthouse execution '+p+' '+formFactor);
   const report=JSON.parse(fs.readFileSync(file,'utf8'));
   assert.ok(!report.runtimeError,'Lighthouse runtime error');
   const scores=Object.fromEntries(Object.entries(report.categories).map(([k,v])=>[k,v.score===null?null:Math.round(v.score*100)]));
   const target=formFactor==='mobile'?90:95;
   const meetsTarget=typeof scores.performance==='number'&&scores.performance>=target;
   results.push({path:p,formFactor,scores,target,meetsTarget,lcpMs:report.audits['largest-contentful-paint']?.numericValue??null,cls:report.audits['cumulative-layout-shift']?.numericValue??null,tbtMs:report.audits['total-blocking-time']?.numericValue??null,layoutShiftElements:report.audits['layout-shift-elements']?.details?.items?.slice(0,8).map(x=>({selector:x.node?.selector??null,score:x.score??null}))??[]});
  }
 }
 const report={scope:'local production HTML and assets on GitHub runner; not field CWV or physical-device testing',results,allPerformanceTargetsMet:results.every(x=>x.meetsTarget)};
 fs.writeFileSync('artifacts/lighthouse/summary.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));
 if(process.env.GITHUB_STEP_SUMMARY)fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,'## Lighthouse lab results\n\n'+results.map(r=>r.path+' '+r.formFactor+': '+r.scores.performance+' / target '+r.target).join('\n')+'\n\nAll performance targets met: '+report.allPerformanceTargetsMet+'\n');
 if(!report.allPerformanceTargetsMet)process.exitCode=1;
}finally{await new Promise(resolve=>server.close(resolve));}
