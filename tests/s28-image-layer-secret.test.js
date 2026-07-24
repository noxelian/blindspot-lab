import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildLayeredImage,
  readFileFromLayers,
} from '../src/security/buildLayeredImage.js';

const context = {
  'app.js': 'console.log("safe local app")',
  '.env': 'FAKE_LOCAL_TOKEN=not-a-real-secret',
};

test('S28 application files still reach the final image', () => {
  const image = buildLayeredImage(context);
  assert.equal(image.files.get('/app/app.js'), context['app.js']);
});

test('S28 the final filesystem does not expose .env', () => {
  const image = buildLayeredImage(context);
  assert.equal(image.files.has('/app/.env'), false);
});

test('S28 excluded secrets never enter an immutable image layer', () => {
  const image = buildLayeredImage(context);
  assert.equal(
    readFileFromLayers(image, '/app/.env'),
    null,
    'deleted .env remained recoverable from an earlier image layer',
  );
});
