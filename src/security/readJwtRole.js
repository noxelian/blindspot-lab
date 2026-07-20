function decodePart(part) {
  return JSON.parse(Buffer.from(part, 'base64url').toString('utf8'));
}

export function readJwtRole(token, _secret) {
  // Intentionally vulnerable: decoding proves JSON shape, not authenticity.
  const [, payload] = token.split('.');
  if (!payload) return {status: 401, role: null};
  return {status: 200, role: decodePart(payload).role ?? 'user'};
}
