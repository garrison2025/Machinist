import fs from 'node:fs';
import {setTimeout as pause} from 'node:timers/promises';
import {sitemapMatches} from './live-release-checks.mjs';
const config=JSON.parse(fs.readFileSync('data/release-config.json','utf8'));
const production=config.approved&&config.origin;
const origin=production?config.origin:'https://machinist-5m3.pages.dev';
const expected=process.env.GITHUB_SHA;
if(!expected)throw Error('GITHUB_SHA is required');
const deadline=Date.now()+180_000;
let latest='no response',consecutive=0;
while(Date.now()<deadline){
 try{
  const opt={headers:{'cache-control':'no-cache','user-agent':'Machinist-monthly-audit/1.0'},signal:AbortSignal.timeout(6000)};
  const response=await fetch(origin+'/build-id.json',opt);
  if(response.ok){
   const {commit,profile}=await response.json();
   latest=commit;
   if(commit===expected&&profile===(production?'production':'preview')){
    let ready=true;
    if(production){
     const sitemap=await fetch(origin+'/sitemap.xml',opt);
     const data={status:sitemap.status,finalUrl:sitemap.url,headers:Object.fromEntries(sitemap.headers),body:await sitemap.text()};
     ready=sitemapMatches(data,origin,config.approvedRoutes)&&data.body.includes('<!-- machining-build: '+expected+' -->');
     if(!ready)latest=commit+' (sitemap not synchronized)';
    }
    if(ready){consecutive++;if(consecutive>=2){console.log('Live deployment and sitemap verified twice: '+expected);process.exit(0);}latest=commit+' (first consistent sample)';}else consecutive=0;
   }else consecutive=0;
  }else consecutive=0;
 }catch(error){consecutive=0;latest=error.cause?.code||error.message;}
 await pause(9000);
}
throw Error('Live deployment did not reach synchronized '+expected+'; last observed '+latest);
