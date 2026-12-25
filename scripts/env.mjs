import { randomBytes } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

const template = readFileSync('.env.example', 'utf8');
try {
  writeFileSync('.env', template.replaceAll('__LOCAL_SECRET__', randomBytes(32).toString('hex')),
    { flag: 'wx', mode: 0o600 });
} catch (error) {
  if (error.code !== 'EEXIST') throw error;
  console.log('.env existente preservado.');
}
