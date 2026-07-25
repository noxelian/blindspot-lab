export function authorizeInternalRequest(request) {
  const rawHeader = request.headers?.['x-internal'];
  const verifiedProxyIdentity = request.verifiedProxy?.internal === true;

  // Intentionally vulnerable: any caller can supply the same header that a
  // trusted edge would use. The verified adapter path is the safe happy path.
  return rawHeader === 'true' || verifiedProxyIdentity;
}
