import fs from 'node:fs';
import {sitemapMatches,wwwRedirectMatches,checkSource} from './live-release-checks.mjs';
const config=JSON.parse(fs.readFileSync('data/release-config.json','utf8')),report={date:new Date().toISOString(),productionConfigured:config.approved===true&&!!config.origin,checks:[],sourceChecks:[]};
const get=async(url,method='GET',redirect='follow',readBody=true)=>{const start=Date.now();try{const r=await fetch(url,{method,redirect,signal:AbortSignal.timeout(12000),headers:{'user-agent':'Machinist-monthly-audit/1.0','cache-control':'no-cache'}});const body=method==='GET'&&readBody?(await r.text()).slice(0,1500000):'';if(!readBody)await r.body?.cancel().catch(()=>{});return {url,status:r.status,finalUrl:r.url,ms:Date.now()-start,headers:Object.fromEntries(r.headers),body}}catch(e){return {url,error:String(e.cause?.code||e.message),ms:Date.now()-start}}};
let productionSitemap,robotsTxt;
const origin=report.productionConfigured?config.origin:'https://machinist-5m3.pages.dev';report.origin=origin;report.scope=report.productionConfigured?'production':'preview only; formal domain not configured';
for(const [p,r] of await Promise.all(['/','/robots.txt','/sitemap.xml','/build-id.json','/rights-status.json','/tools/spindle-speed-calculator/','/fits/h7/'].map(async p=>[p,await get(origin+p)]))){let check={path:p,status:r.status??null,finalUrl:r.finalUrl??null,ms:r.ms,error:r.error??null,cache:{status:r.headers?.['cf-cache-status']??null,age:r.headers?.age??null,ray:r.headers?.['cf-ray']??null,control:r.headers?.['cache-control']??null}};if(p==='/sitemap.xml')productionSitemap=r;if(p==='/robots.txt')robotsTxt=r;if(p==='/build-id.json'&&r.status===200){try{check.version=JSON.parse(r.body);check.commitMatchesCurrent=check.version.commit===process.env.GITHUB_SHA}catch{check.parseError=true}}if(p==='/rights-status.json'&&r.status===200){try{check.rights=JSON.parse(r.body)}catch{check.parseError=true}}if(p.endsWith('/')&&r.status===200){check.pageCommit=r.body.match(/<meta name="machining-build" content="([^"]+)"/)?.[1]??null;check.robots=r.body.match(/<meta name="robots" content="([^"]+)"/)?.[1]??null;check.canonical=r.body.match(/<link rel="canonical" href="([^"]+)"/)?.[1]??null;check.csp=r.headers['content-security-policy']||null;check.referrerPolicy=r.headers['referrer-policy']||null;check.adScripts=/adsbygoogle|googlesyndication/.test(r.body);}report.checks.push(check)}
const productionChecks=[];
if(report.productionConfigured){
 const approved=config.approvedRoutes;
 const sitemapUrl=origin+'/sitemap.xml';
 const sitemapOk=sitemapMatches(productionSitemap,origin,approved)&&productionSitemap.body?.includes('<!-- machining-build: '+process.env.GITHUB_SHA+' -->');
 const robotsOk=robotsTxt.status===200&&robotsTxt.finalUrl===origin+'/robots.txt'&&robotsTxt.body.split(/\r?\n/).some(line=>line.trim()==='Sitemap: '+sitemapUrl);
 productionChecks.push({name:'production sitemap',ok:sitemapOk,status:productionSitemap.status??null},{name:'robots sitemap declaration',ok:robotsOk,status:robotsTxt.status??null});
 const alias=new URL(origin);
 if(alias.hostname.startsWith('www.')){
  productionChecks.push({name:'apex configured for www redirect',ok:false});
 }else{
  alias.hostname='www.'+alias.hostname;
  const tool=approved.find(path=>path.startsWith('/tools/')&&path!=='/tools/')??approved.find(path=>path!=='/')??'/tools/spindle-speed-calculator/';
  const redirects=await Promise.all(['/',tool+'?audit=www'].map(async path=>{
   const source=alias.origin+path,expected=origin+path;
   const result=await get(source,'GET','manual');
   return {name:'www permanent redirect '+path,source,expected,status:result.status??null,location:result.headers?.location??null,error:result.error??null,ok:wwwRedirectMatches(result,source,expected)};
  }));
  productionChecks.push(...redirects);
 }
}
report.productionChecks=productionChecks;
const refs=JSON.parse(fs.readFileSync('data/commercial-rights-policy.json')).authorities.map(x=>x.url),scope=JSON.parse(fs.readFileSync('data/independent-scope-review.json')).flatMap(x=>x.sources);const additional=JSON.parse(fs.readFileSync('data/remaining-route-review.json')).flatMap(x=>x.sources??[]);const guides=JSON.parse(fs.readFileSync('data/closeout-guides.json')).flatMap(g=>g.links.map(([url])=>url).filter(url=>url.startsWith('https://')));const sourceUrls=[...new Set([...refs,...scope,...additional,...guides])];for(let i=0;i<sourceUrls.length;i+=5){const results=await Promise.all(sourceUrls.slice(i,i+5).map(url=>checkSource(url,(u,method)=>get(u,method,'follow',false))));report.sourceChecks.push(...results)}
report.sourceManualReview=report.sourceChecks.filter(r=>r.manualReview);report.notes=['HTTP checks are not real browser/physical device, search ranking or permission confirmation.','Public repository schedules may be disabled after inactivity; workflow_dispatch remains available.','No automatic standard data mutation or Cloudflare rollback.'];
const root=report.checks.find(x=>x.path==='/'),id=report.checks.find(x=>x.path==='/build-id.json'),rights=report.checks.find(x=>x.path==='/rights-status.json');report.verified=!!(root?.status===200&&id?.commitMatchesCurrent&&rights?.rights?.pendingTablesPublished===false);report.blockers=report.checks.filter(x=>x.error||x.parseError||x.status!==200||x.adScripts||(x.path.endsWith('/')&&x.pageCommit!==process.env.GITHUB_SHA)).map(x=>x.path);report.blockers.push(...productionChecks.filter(check=>!check.ok).map(check=>check.name));if(!report.productionConfigured)report.blockers.push('formal domain not configured');if(!report.verified)report.blockers.push('live version/rights not verified');if(report.productionConfigured&&(root?.canonical!==origin+'/'||root?.robots!=='index,follow'))report.blockers.push('production root index/canonical mismatch');fs.mkdirSync('artifacts',{recursive:true});fs.writeFileSync('artifacts/monthly-live-audit.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));if(process.env.GITHUB_STEP_SUMMARY)fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,'## Monthly live audit\\n'+report.scope+'\\n\\nVerified current commit and rights: '+report.verified+'\\n\\nBlockers: '+report.blockers.join('; ')+'\\n');if(process.argv.includes('--strict')&&report.blockers.length)process.exitCode=1;
