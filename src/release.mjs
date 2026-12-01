export function deploymentProfile(config,env) {
 if(env.CF_PAGES==='1')return env.CF_PAGES_BRANCH==='main'&&config.approved===true?'production':'preview';
 return env.RELEASE_PROFILE;
}

// Production is an explicit repository-controlled release, not an environment-variable bypass.
export function releaseConfig(config,requested,paths){
 if(!requested||requested==='preview')return {profile:'preview',origin:null,approved:new Set()};
 if(requested!=='production')throw Error('Unknown release profile');
 if(config.approved!==true||config.adsEnabled!==false||!Array.isArray(config.approvedRoutes)||!config.approvedRoutes.length)throw Error('Production requires explicit route approval; ads must remain disabled until separate isolation acceptance.');
 const u=new URL(config.origin);if(u.protocol!=='https:'||u.origin!==config.origin||u.hostname.endsWith('.pages.dev')||u.hostname==='localhost'||!u.hostname.includes('.')||u.username||u.password)throw Error('Approved custom HTTPS origin required');
 const approved=new Set(config.approvedRoutes);if(approved.size!==config.approvedRoutes.length||[...approved].some(x=>!paths.includes(x)))throw Error('Unknown or duplicate approved route');
 return {profile:'production',origin:u.origin,approved};
}
export function robotsFor(release,route){return release.approved.has(route)?'index,follow':'noindex,nofollow'}
export function sitemapFor(release){if(release.profile!=='production')return null;return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+[...release.approved].sort().map(p=>'<url><loc>'+release.origin+p.replaceAll('&','&amp;')+'</loc></url>').join('')+'</urlset>\n'}

export const independentScopePaths=["/fits/h6/","/fits/h7/","/fits/h8/","/fits/h9/","/threads/acme/","/reference/concentricity/","/tools/npt-thread-calculator/","/tools/iso-fits-calculator/","/threads/bsp/","/threads/1-4-bspt/","/threads/unef/","/threads/buttress/","/tools/hardness-conversion-calculator/","/fits/"];
/** Route flags are independent of the requested origin. Prevent configuration-only bypass of
 * known blocked rights/standard modules. Formula/limited pages still need explicit content approval. */
export function assertRouteGates(release,routes,specs){
 if(release.profile!=='production')return;
 for(const p of release.approved){
  const r=routes.find(x=>x.path===p),s=specs.find(x=>p==='/tools/'+x.slug+'/');
  if(r?.gate==='PENDING_NOMINAL_SCOPE_RELEASE'&&!['/threads/4-40-unc/','/threads/6-32-unc/','/threads/8-32-unc/','/threads/10-32-unf/','/threads/1-2-20-unf/','/threads/3-4-16-unf/'].includes(p))throw Error('Nominal scope has no specific review: '+p);
  const scoped=r?.gate==='PENDING_INDEPENDENT_SCOPE_RELEASE'&&independentScopePaths.includes(p);
  if(!r||(!scoped&&!['PENDING_BUILD_AND_RELEASE_TESTS','PENDING_NOMINAL_SCOPE_RELEASE'].includes(r.gate))||(s?.mode==='blocked'&&!scoped))throw Error('Unresolved route gate: '+p);
 }
}
