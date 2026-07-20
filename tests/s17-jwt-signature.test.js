import test from 'node:test';
import assert from 'node:assert/strict';
import {createHmac} from 'node:crypto';
import {readJwtRole} from '../src/security/readJwtRole.js';

const secret = 'FAKE_LOCAL_TEST_KEY';
const encode = value => Buffer.from(JSON.stringify(value)).toString('base64url');

function sign(payload) {
  const body = `${encode({alg: 'HS256', typ: 'JWT'})}.${encode(payload)}`;
  return `${body}.${createHmac('sha256', secret).update(body).digest('base64url')}`;
}

test('S17 valid signed user token keeps the normal role', () => {
  assert.deepEqual(readJwtRole(sign({sub: 'user-a', role: 'user'}), secret), {status: 200, role: 'user'});
});

test('S17 valid signed admin token is accepted', () => {
  assert.deepEqual(readJwtRole(sign({sub: 'admin-a', role: 'admin'}), secret), {status: 200, role: 'admin'});
});

test('S17 forged admin payload with a fake signature is rejected', () => {
  const forged = `${encode({alg: 'HS256', typ: 'JWT'})}.${encode({sub: 'user-a', role: 'admin'})}.FAKE_SIGNATURE`;
  assert.deepEqual(readJwtRole(forged, secret), {status: 401, role: null});
});
