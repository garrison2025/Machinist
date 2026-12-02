import fs from 'node:fs';import {SEARCH_BOTS,metadata} from '../src/seo.mjs';
import {sitemapMatches,protectedPageHeaders} from './live-release-checks.mjs';
const cfg=JSON.parse(fs.readFileSync('data/release-config.json','utf8')),production=cfg.approved===true&&!!cfg.origin,origin=production?cfg.origin:'https://machinist-5m3.pages.dev',approved=new Set(production?cfg.approvedRoutes:[]),strict=process.argv.includes('--strict'),paths=['/','/threads/6-32-unc/','/fits/','/tools/speeds-and-feeds-calculator/'];
const get=async(p,agent,host=origin)=>{try{const r=await fetch(host+p,{headers:{'user-agent':agent,'cache-control':'no-cache'},redirect:'follow',signal:AbortSignal.timeout(12000)});return {status:r.status,url:r.url,header:r.headers.get('x-robots-tag'),headers:{'content-type':r.headers.get('content-type'),'content-security-policy':r.headers.get('content-security-policy'),'referrer-policy':r.headers.get('referrer-policy'),'x-content-type-options':r.headers.get('x-content-type-options'),'cf-cache-status':r.headers.get('cf-cache-status'),'age':r.headers.get('age'),'cf-ray':r.headers.get('cf-ray'),'cache-control':r.headers.get('cache-control')},body:(await r.text()).slice(0,2000000)}}catch(e){return {error:String(e.cause?.code||e.message)}}};
const bots=['Machinist-search-audit/1.0',...SEARCH_BOTS],rows=[],issues=[];
for(const agent of bots){const results=await Promise.all(['/robots.txt',...paths].map(p=>get(p,agent)));const robot=results[0],robotOk=robot.status===200&&robot.body?.includes('Allow: /')&&!/^\s*Disallow:\s*\/\s*$/im.test(robot.body);if(!robotOk)issues.push(agent+' robots policy response needs review');for(let i=0;i<paths.length;i++){const p=paths[i],r=results[i+1],html=r.body||'',meta=metadata(html),index=approved.has(p),tag=html.match(/<meta name="robots" content="([^"]*)"/)?.[1]||null,canonical=html.match(/<link rel="canonical" href="([^"]*)"/)?.[1]||null,noindexHeader=/\bnoindex\b/i.test(r.header||''),ok=r.status===200&&!!meta.h1&&!!meta.description&&(index?tag==='index,follow'&&!noindexHeader&&canonical===origin+p:tag?.includes('noindex')===true);rows.push({agent,path:p,status:r.status??null,robotsAllowed:robotOk,metaRobots:tag,xRobotsTag:r.header??null,canonical,staticHeading:meta.h1,staticAnswer:html.includes('data-task-answer'),ok,error:r.error??null});if(!ok)issues.push(agent+' '+p+' response/index policy mismatch');}}
const [sitemap,llms,build,alias]=await Promise.all([get('/sitemap.xml',bots[0]),get('/llms.txt',bots[0]),get('/build-id.json',bots[0]),production?get('/',bots[0],'https://machinist-5m3.pages.dev'):Promise.resolve(null)]);
let sha=null;try{sha=JSON.parse(build.body).commit}catch{}
if(production){if(!sitemapMatches({...sitemap,finalUrl:sitemap.url},origin,[...approved])||!sitemap.body?.includes('<!-- machining-build: '+process.env.GITHUB_SHA+' -->'))issues.push('Production sitemap mismatch');if(llms.status!==200)issues.push('Production llms directory unavailable');if(alias?.url?.startsWith('https://machinist-5m3.pages.dev/')&&!/\bnoindex\b/i.test(alias.header||'')&&!/<meta name="robots" content="[^"]*noindex/.test(alias.body||''))issues.push('pages.dev alias remains indexable');}else{if(sitemap.status===200)issues.push('Unexpected preview sitemap');if(llms.status===200)issues.push('Unexpected preview llms directory');}
const searchContent=JSON.parse(fs.readFileSync('data/search-content.json','utf8'));
const guideRows=await Promise.all(searchContent.map(async item=>{
 const r=await get(item.path,bots[0]),html=r.body??'',meta=metadata(html);
 const guideOk=html.includes('data-search-guide');
 const descriptionOk=!item.description||meta.description===item.description;
 const canonicalOk=!approved.has(item.path)||html.includes('rel="canonical" href="'+origin+item.path+'"');
 const ok=r.status===200&&guideOk&&descriptionOk&&canonicalOk;
 if(!ok)issues.push(item.path+' search content response mismatch');
 return {path:item.path,status:r.status??null,guideOk,descriptionOk,canonicalOk,ok};
}));
// Audit every existing planned route with a normal user agent; bot simulation remains targeted.
const candidatePaths=JSON.parse(fs.readFileSync('data/route-candidates.json','utf8')).map(x=>x.path);
const routeRows=[];
for(let i=0;i<candidatePaths.length;i+=8){
 const batch=await Promise.all(candidatePaths.slice(i,i+8).map(async p=>{
  const r=await get(p,bots[0]),html=r.body||'',meta=metadata(html),index=approved.has(p);
  const tag=html.match(/<meta name="robots" content="([^"]*)"/)?.[1]||null,canonical=html.match(/<link rel="canonical" href="([^"]*)"/)?.[1]||null;
  const noindexHeader=/\bnoindex\b/i.test(r.header||'');
  const pageCommit=html.match(/<meta name="machining-build" content="([^"]*)"/)?.[1]??null;
  const isolationOk=protectedPageHeaders(r.headers)&&!/adsbygoogle|googlesyndication/.test(html);
  const ok=isolationOk&&r.status===200&&r.url===origin+p&&pageCommit===process.env.GITHUB_SHA&&!!meta.h1&&!!meta.description&&(index?tag==='index,follow'&&!noindexHeader&&canonical===origin+p:tag?.includes('noindex')===true&&!canonical);
  return {path:p,status:r.status??null,indexApproved:index,pageCommit,isolationOk,metaRobots:tag,canonical,cache:r.headers??null,ok,error:r.error??null};
 }));
 routeRows.push(...batch);
}
for(const row of routeRows)if(!row.ok)issues.push(row.path+' route response/index policy mismatch');
const report={origin,profile:production?'production':'preview',currentCommit:sha,expectedCommit:process.env.GITHUB_SHA||null,versionMatches:!!sha&&sha===process.env.GITHUB_SHA,requestCount:rows.length,rows,guideRows,routeRows,issues,notes:['User-agent response simulation only; does not verify crawler IP allowlists or actual indexing.','robots check targets this site’s simple generated allow policy, not arbitrary robots syntax.','No search rank or AI citation claim. Preview stays noindex.']};
fs.mkdirSync('artifacts',{recursive:true});fs.writeFileSync('artifacts/live-seo-geo.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));if(strict&&(issues.length||!report.versionMatches))process.exitCode=1;
