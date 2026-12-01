// Build-only SEO helpers. The public page is the source of truth.
export const SEARCH_BOTS=['Googlebot','bingbot','OAI-SearchBot','Claude-SearchBot','PerplexityBot'];
export const escHtml=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
export const plain=s=>String(s||'').replace(/<[^>]*>/g,'').replace(/&(amp|lt|gt|quot|#39);/g,(_,x)=>({'amp':'&','lt':'<','gt':'>','quot':'"','#39':"'"})[x]).replace(/\s+/g,' ').trim();
export function metadata(html){
 return {title:plain(html.match(/<title>([\s\S]*?)<\/title>/)?.[1]),description:plain(html.match(/<meta name="description" content="([^"]*)"/)?.[1]),h1:plain(html.match(/<h1(?:\s[^>]*)?>([\s\S]*?)<\/h1>/)?.[1])};
}
export function breadcrumbTrail(p,meta,known){
 if(p==='/')return [];
 const parts=p.split('/').filter(Boolean),parents=[{path:'/',name:'Home'}];
 if(parts.length>1){const parent='/'+parts[0]+'/';if(known.has(parent))parents.push({path:parent,name:({tools:'Calculators',threads:'Threads',fits:'Fits and tolerances'})[parts[0]]||known.get(parent).h1});}
 return [...parents,{path:p,name:meta.h1||meta.title}];
}
export function breadcrumbHtml(trail){
 if(!trail.length)return '';
 return '<nav class="breadcrumbs" aria-label="Breadcrumb"><ol>'+trail.map((r,i)=>'<li>'+(i===trail.length-1?'<span aria-current="page">'+escHtml(r.name)+'</span>':'<a href="'+escHtml(r.path)+'">'+escHtml(r.name)+'</a>')+'</li>').join('')+'</ol></nav>';
}
export function schemaGraph({origin,path,meta,trail,tool,reviewDate,answer}){
 const url=origin+path,site=origin+'/#website',page=url+'#webpage',graph=[{'@type':'WebSite','@id':site,url:origin+'/',name:'Machinist Tools',inLanguage:'en-US'}];
 const webpage={'@type':'WebPage','@id':page,url,name:meta.title,description:meta.description,inLanguage:'en-US',isPartOf:{'@id':site}};
 if(reviewDate&&/^\d{4}-\d{2}-\d{2}$/.test(reviewDate))webpage.dateModified=reviewDate;
 if( trail.length>1){webpage.breadcrumb={'@id':url+'#breadcrumb'};graph.push({'@type':'BreadcrumbList','@id':url+'#breadcrumb',itemListElement:trail.map((r,i)=>({'@type':'ListItem',position:i+1,name:r.name,item:origin+r.path}))});}
 if(tool){webpage.mainEntity={'@id':url+'#calculator'};graph.push({'@type':'WebApplication','@id':url+'#calculator',name:tool.name,url,description:meta.description,applicationCategory:'UtilitiesApplication',operatingSystem:'Any',browserRequirements:'JavaScript for interactive calculations',isAccessibleForFree:true,offers:{'@type':'Offer',price:0,priceCurrency:'USD'},inLanguage:'en-US'});}
 graph.push(webpage);
 return {'@context':'https://schema.org','@graph':graph};
}
export function robotsText(sitemap){
 // Search access is explicit. The unchanged wildcard leaves other crawlers allowed;
 // no new training opt-out choice is imposed by this change.
 return '# Search access; page indexing is controlled by meta and HTTP robots directives.\nUser-agent: *\nAllow: /\n\n'+SEARCH_BOTS.map(bot=>'User-agent: '+bot+'\nAllow: /\n').join('\n')+(sitemap?'\nSitemap: '+sitemap+'\n':'');
}
export function llmsDirectory(origin,rows){
 const groups=new Map();for(const row of rows){const group=row.path.startsWith('/tools/')?'Calculators':row.path.startsWith('/threads/')?'Thread references':row.path.startsWith('/fits/')?'Fits and tolerances':'Site and methods';if(!groups.has(group))groups.set(group,[]);groups.get(group).push(row);}
 const label=s=>s.replace(/[\[\]\r\n]/g,' ').trim();return '# Machinist Tools\n\n> Independent browser-based engineering calculations, nominal dimensions and bounded estimates. Verify controlled drawings and applicable standards before use; no complete normative tables or engineering certification.\n\n'+[...groups].map(([group,list])=>'## '+group+'\n\n'+list.map(r=>'- ['+label(r.title.replace(/ \| Machinist Tools$/,''))+']('+origin+r.path+'): '+label(r.description)).join('\n')).join('\n\n')+'\n';
}
export function socialMeta(meta,canonical){
 return '<meta property="og:title" content="'+escHtml(meta.title)+'"><meta property="og:description" content="'+escHtml(meta.description)+'"><meta property="og:type" content="website"><meta property="og:site_name" content="Machinist Tools"><meta name="twitter:card" content="summary">'+(canonical?'<meta property="og:url" content="'+escHtml(canonical)+'">':'');
}
export function auditPage(html,path){
 const m=metadata(html);return {path,...m,robots:html.match(/<meta name="robots" content="([^"]*)"/)?.[1]||null,canonical:html.match(/<link rel="canonical" href="([^"]*)"/)?.[1]||null,hasBreadcrumb:html.includes('aria-label="Breadcrumb"'),hasDirectAnswer:html.includes('data-task-answer'),hasWorkedExample:html.includes('class="panel worked-example"'),hasScope:html.includes('data-reviewed-scope')||html.includes('data-nominal-scope'),sourceLinks:[...new Set([...html.matchAll(/href="(https?:\/\/[^"]+)"/g)].map(x=>x[1]))].length,hasSocial:html.includes('property="og:title"'),hasSchema:html.includes('application/ld+json')};
}
