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
