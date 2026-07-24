export function createSessionCookie(sessionId) {
  // Intentionally vulnerable: Domain lets sibling subdomains set the same
  // unprefixed cookie name for the parent application.
  return [
    `session=${encodeURIComponent(sessionId)}`,
    'Domain=.example.test',
    'Path=/',
    'Secure',
    'HttpOnly',
    'SameSite=Lax',
  ].join('; ');
}

export function siblingCanPlantCookie(cookie, siblingHost, appHost) {
  const domain = cookie
    .split(';')
    .map((part) => part.trim())
    .find((part) => part.toLowerCase().startsWith('domain='))
    ?.slice('domain='.length)
    .replace(/^\./, '');

  return Boolean(
    domain &&
      siblingHost.endsWith(`.${domain}`) &&
      appHost.endsWith(`.${domain}`),
  );
}
