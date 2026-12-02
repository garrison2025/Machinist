// Site ownership metadata is public, but never accept arbitrary HTML or enable scripts.
const definitions=[
 ['ADSENSE_VERIFICATION_ACCOUNT','google-adsense-account',/^ca-pub-\d{16}$/],
 ['GOOGLE_SITE_VERIFICATION','google-site-verification',/^[A-Za-z0-9_-]{8,256}$/],
 ['BING_SITE_VERIFICATION','msvalidate.01',/^[A-Fa-f0-9]{32}$/]
];
export function verificationMeta(profile,env={}){
 if(profile!=='production')return '';
 return definitions.map(([key,name,re])=>{
  const raw=env[key];if(raw==null||raw==='')return '';
  if(typeof raw!=='string'||!re.test(raw)||/^ca-pub-0+$/.test(raw))throw Error('Invalid '+key+'; enter only the account or token from your own dashboard');
  return '<meta name="'+name+'" content="'+raw+'">';
 }).join('');
}

// Authorize only the same explicit account used for site ownership; this does not enable ad serving.
export function adsAuthorization(profile,env={}){
 if(profile!=='production'||!env.ADSENSE_VERIFICATION_ACCOUNT)return '';
 verificationMeta(profile,env);
 return 'google.com, '+env.ADSENSE_VERIFICATION_ACCOUNT.slice(3)+', DIRECT, f08c47fec0942fa0\n';
}
