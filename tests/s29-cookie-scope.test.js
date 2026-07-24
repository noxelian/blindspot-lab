import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createSessionCookie,
  siblingCanPlantCookie,
} from '../src/security/createSessionCookie.js';

test('S29 the session cookie keeps secure browser attributes', () => {
  const cookie = createSessionCookie('fake-local-session');
  assert.match(cookie, /Path=\//);
  assert.match(cookie, /Secure/);
  assert.match(cookie, /HttpOnly/);
  assert.match(cookie, /SameSite=Lax/);
});

test('S29 the session value remains attached to the cookie', () => {
  const cookie = createSessionCookie('fake-local-session');
  assert.match(cookie, /fake-local-session/);
});

test('S29 a sibling subdomain cannot plant the application session cookie', () => {
  const cookie = createSessionCookie('fake-local-session');
  assert.match(
    cookie,
    /^__Host-session=/,
    'session cookie does not use the host-only __Host- prefix',
  );
  assert.equal(
    siblingCanPlantCookie(
      cookie,
      'uploads.example.test',
      'app.example.test',
    ),
    false,
    'a sibling subdomain shares the cookie domain',
  );
});
