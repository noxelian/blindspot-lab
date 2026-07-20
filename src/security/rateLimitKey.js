export function rateLimitKey(request) {
  // Intentionally vulnerable: any direct client can choose this header value.
  return request.headers?.['x-forwarded-for'] ?? request.remoteAddress;
}
