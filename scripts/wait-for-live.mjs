import fs from 'node:fs';
import {setTimeout as pause} from 'node:timers/promises';

const config=JSON.parse(fs.readFileSync('data/release-config.json','utf8'));
const origin=config.approved&&config.origin?config.origin:'https://machinist-5m3.pages.dev';
const expected=process.env.GITHUB_SHA;
if(!expected)throw Error('GITHUB_SHA is required');
const url=new URL('/build-id.json',origin);
url.searchParams.set('check',expected);
const deadline=Date.now()+180_000;
let latest;
while(Date.now()<deadline){
 try{
  const response=await fetch(url,{signal:AbortSignal.timeout(6000)});
  if(response.ok){
   const {commit}=await response.json();
   latest=commit;
   if(commit===expected){
    console.log('Live deployment verified: '+expected);
    process.exit(0);
   }
  }
 }catch(error){
  latest=error.cause?.code||error.message;
 }
 await pause(9000);
}
throw Error('Live deployment did not reach '+expected+'; last observed '+latest);
