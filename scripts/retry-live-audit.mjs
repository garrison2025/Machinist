import {spawnSync} from 'node:child_process';
import {setTimeout as pause} from 'node:timers/promises';
const allowed=new Set(['scripts/monthly-live-audit.mjs','scripts/check-live-seo.mjs']);
const script=process.argv[2];
if(!allowed.has(script))throw Error('Unknown strict audit');
for(let attempt=1;attempt<=3;attempt++){
 console.log('Strict exact-URL audit '+attempt+'/3: '+script);
 const result=spawnSync(process.execPath,[script,'--strict'],{stdio:'inherit',env:process.env});
 if(result.status===0){process.exit(0);}
 if(attempt<3)await pause(15000);
}
process.exitCode=1;
