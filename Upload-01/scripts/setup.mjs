import {existsSync,readFileSync,writeFileSync} from 'node:fs';
import {randomBytes} from 'node:crypto';
if(!existsSync('.env')) writeFileSync('.env',readFileSync('.env.example','utf8').replace('PAYLOAD_SECRET=','PAYLOAD_SECRET='+randomBytes(48).toString('hex')));
console.log('Local environment ready. Start PostgreSQL and Mailpit before running the application.');
