import {readFileSync} from 'node:fs';
import path from 'node:path';
export function supabasePool(env=process.env){
  const fail=()=>{throw new Error('Supabase development target is not configured safely. See SUPABASE_DEV_SETUP.md; connection credentials are never printed.')};
  if(env.DATABASE_TARGET!=='supabase-dev'||env.SUPABASE_DEV_CONFIRMED_NEW!=='true'||env.SUPABASE_DATA_API_DISABLED!=='true')fail();
  const ref=env.SUPABASE_DEV_PROJECT_REF||'';
  if(!/^[a-z0-9]{20}$/.test(ref))fail();
  let url;try{url=new URL(env.DATABASE_URL||'')}catch{fail()}
  if(!url||!['postgres:','postgresql:'].includes(url.protocol)||url.port!=='5432'||url.pathname!=='/postgres'||!url.password)fail();
  const session=url.hostname.endsWith('.pooler.supabase.com')&&decodeURIComponent(url.username)===`postgres.${ref}`;
  const direct=url.hostname===`db.${ref}.supabase.co`&&url.username==='postgres';
  if(!session&&!direct)fail();
  // Explicit TLS verification; URL SSL options must not override it.
  for(const key of ['sslmode','sslcert','sslkey','sslrootcert','ssl'])url.searchParams.delete(key);
  const ssl={rejectUnauthorized:true};
  if(env.SUPABASE_CA_FILE){
    const root=path.resolve('.');const file=path.resolve(env.SUPABASE_CA_FILE);
    if(!file.startsWith(root+path.sep))fail();
    Object.assign(ssl,{ca:readFileSync(file,'utf8')});
  }
  return {connectionString:url.toString(),ssl,max:3,connectionTimeoutMillis:15000,idleTimeoutMillis:10000};
}
