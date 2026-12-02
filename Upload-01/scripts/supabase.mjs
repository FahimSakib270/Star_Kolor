import {readFileSync} from 'node:fs';
import {parseEnv} from 'node:util';
import {createRequire} from 'node:module';
import {spawn} from 'node:child_process';
import {supabasePool} from './supabase-pool.mjs';
const action=process.argv[2];
const commands={dev:['node_modules/next/dist/bin/next','dev','--hostname','127.0.0.1'],status:['node_modules/payload/bin.js','migrate:status'],migrate:['node_modules/payload/bin.js','migrate'],owner:['--import','tsx','scripts/owner.ts'],seed:['--import','tsx','scripts/seed.ts']};
if(action!=='check'&&!commands[action])throw new Error('Use check, status, migrate, owner, seed or dev.');
let env;
try{env={...process.env,...parseEnv(readFileSync('.env.supabase','utf8'))};supabasePool(env)}catch{console.error('Configure the gitignored .env.supabase first. See SUPABASE_DEV_SETUP.md.');process.exit(1)}
if(!env.PAYLOAD_SECRET||env.PAYLOAD_SECRET.length<32){console.error('Copy the existing PAYLOAD_SECRET locally into .env.supabase.');process.exit(1)}
const require=createRequire(new URL('../node_modules/@payloadcms/db-postgres/package.json',import.meta.url));
const {Client}=require('pg');
const client=new Client(supabasePool(env));
try{
  await client.connect();
  const tls=await client.query('SELECT ssl FROM pg_stat_ssl WHERE pid=pg_backend_pid()');
  if(!tls.rows[0]?.ssl)throw new Error('TLS not confirmed');
  const tables=await client.query("SELECT tablename FROM pg_tables WHERE schemaname='public'");
  const names=tables.rows.map(r=>r.tablename);
  if(action==='migrate'&&names.length&&!names.includes('payload_migrations'))throw new Error('Existing public tables without Payload migration history');
  if(action==='migrate'&&names.length){
    const expected=['users','products','categories','media','compatibility_brands','homepage','payload_'];
    if(names.some(n=>!expected.some(prefix=>n===prefix||n.startsWith(prefix+'_')||n.startsWith('_products_v'))))throw new Error('Unrecognized public tables');
  }
  console.log(`Verified pinned Supabase development target over TLS; public table count: ${names.length}.`);
}catch{console.error('Connection/preflight failed. No migration was started. Check the selected new project, TLS certificate, credentials and public tables locally. No connection details were printed.');process.exitCode=1}
finally{await client.end().catch(()=>{})}
if(process.exitCode)process.exit(process.exitCode);
if(action==='check')process.exit(0);
const child=spawn(process.execPath,commands[action],{env,stdio:'inherit',shell:false});
child.on('exit',code=>{process.exitCode=code??1});
