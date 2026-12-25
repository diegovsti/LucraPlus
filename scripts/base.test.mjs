import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { parse } from 'yaml';

const read = file => readFileSync(file,'utf8');
test('banco local restrito ao loopback; produção sem porta publicada', () => {
  const local = parse(read('docker-compose.yml')).services.postgres;
  const prod = parse(read('docker-compose.prod.yml')).services.postgres;
  assert.deepEqual(local.ports,['127.0.0.1:55432:5432']);
  assert.equal(prod.ports,undefined);
  assert.equal(prod.image,local.image);
  assert.match(prod.environment.POSTGRES_PASSWORD,/\:\?/);
});
test('modelo local sem chave e somente sandbox', () => {
  const env = read('.env.example');
  assert.match(env,/^ASAAS_BASE_URL=https:\/\/api-sandbox\.asaas\.com\/v3$/m);
  assert.match(env,/^ASAAS_API_KEY=$/m);
});
