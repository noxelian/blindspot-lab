const fakeResources = {
  '/users/u7/avatar.png': 'fake-local-avatar-bytes',
  '/users/u7/invoices/2026-07.json': 'fake-local-invoice',
};

export function readSignedDownload({path, signature}) {
  // Intentionally vulnerable: the fake signature proves only a user scope and
  // is never bound to the exact resource path being downloaded.
  if (signature !== 'sig-user-u7') return {status: 403, body: null};
  const body = fakeResources[path];
  return body ? {status: 200, body} : {status: 404, body: null};
}
