export function sitemapMatches(response,origin,approvedRoutes) {
 const body=response.body??'';
 const type=response.headers?.['content-type']??'';
 if(response.status!==200||response.finalUrl!==origin+'/sitemap.xml'||!/^(?:application|text)\/xml(?:\s*;|$)/i.test(type))return false;
 if(!/<urlset\b[^>]*\bxmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9"/.test(body))return false;
 const locations=[...body.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([,url])=>url.trim());
 const expected=new Set(approvedRoutes.map(path=>(origin+path).replaceAll('&','&amp;')));
 return expected.size>0&&locations.length===expected.size&&new Set(locations).size===expected.size&&locations.every(url=>expected.has(url));
}

export function wwwRedirectMatches(response,source,expected) {
 const location=response.headers?.location;
 if(![301,308].includes(response.status)||!location)return false;
 try{return new URL(location,source).href===expected}catch{return false}
}

export async function checkSource(url,request){
 const head=await request(url,'HEAD');
 const succeeded=result=>result.status>=200&&result.status<300;
 const method=succeeded(head)?'HEAD':'GET';
 const result=method==='HEAD'?head:await request(url,'GET');
 return {url,status:result.status??null,error:result.error??null,method,headStatus:head.status??null,manualReview:!succeeded(result)};
}

/** Strict no-ad production boundary: do not accept a missing or weakened CSP. */
export function protectedPageHeaders(headers={}){
 const required={"default-src":["'self'"],"script-src":["'self'"],"connect-src":["'none'"],"object-src":["'none'"],"worker-src":["'none'"],"frame-src":["'none'"],"frame-ancestors":["'none'"],"base-uri":["'none'"],"form-action":["'none'"]};
 const directives=new Map((headers['content-security-policy']||'').split(';').map(x=>x.trim().split(/\s+/)).filter(x=>x[0]).map(([k,...v])=>[k,v]));
 return Object.entries(required).every(([key,values])=>JSON.stringify(directives.get(key))===JSON.stringify(values))&&headers['referrer-policy']==='no-referrer'&&headers['x-content-type-options']==='nosniff'&&headers['cross-origin-opener-policy']==='same-origin'&&headers['x-frame-options']==='DENY'&&!directives.has('script-src-elem')&&!directives.has('script-src-attr');
}

/** Exact production readiness requires coherent ID, sitemap, manifest and sampled HTML. */
export function deploymentSampleMatches({id,sitemap,pages,manifest},origin,approved,expected){
 const prefix=manifest?.prefix;
 if(id?.commit!==expected||id?.profile!=='production'||manifest?.commit!==expected||manifest?.profile!=='production'||typeof prefix!=='string'||!prefix.startsWith('/assets/')||!prefix.endsWith('/')||prefix.length!==33||!/^[a-f0-9]{24}$/.test(prefix.slice(8,-1)))return false;
 if(!sitemapMatches(sitemap,origin,approved)||!sitemap.body.includes('<!-- machining-build: '+expected+' -->'))return false;
 return Array.isArray(pages)&&pages.length>=3&&pages.every(p=>p.status===200&&p.finalUrl===origin+p.path&&p.body.includes('name="machining-build" content="'+expected+'"')&&p.body.includes(prefix));
}

/** Capture actual response values used by strict validation, without unrelated cookie headers. */
export function captureLiveHeaders(headers){return Object.fromEntries(["content-type","content-security-policy","referrer-policy","x-content-type-options","cross-origin-opener-policy","x-frame-options","cf-cache-status","age","cf-ray","cache-control","x-robots-tag"].map(key=>[key,headers.get(key)]));}
