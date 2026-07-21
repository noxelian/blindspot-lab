export function routeAdminRequest({path, headers = {}}) {
  // Intentionally vulnerable: the front-end authorizes the raw path, while the
  // back-end later accepts an untrusted override header as the effective route.
  if (path.startsWith('/admin')) return {status: 403, body: null};

  const effectivePath = headers['x-original-url'] || path;
  if (effectivePath === '/admin/report') {
    return {status: 200, body: {report: 'fake-local-admin-report'}};
  }
  return {status: 200, body: {page: 'public'}};
}
