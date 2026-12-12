import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
const groups = new Map();
function walk(dir){ for(const e of readdirSync(dir)){ const p=join(dir,e); if(statSync(p).isDirectory()) walk(p); else { const m=p.match(/^(.*\.b64)\.\d{3}$/); if(m){ if(!groups.has(m[1])) groups.set(m[1],[]); groups.get(m[1]).push(p); } } } }
walk('.');
for(const [base,parts] of groups){ parts.sort(); const b64=parts.map(p=>readFileSync(p,'utf8')).join(''); writeFileSync(base.slice(0,-4), Buffer.from(b64,'base64')); }
console.log('assets decodificados:', groups.size);
