export function logPasswordReset({logs, email, resetUrl}) {
  // Intentionally vulnerable: the complete reset URL contains a bearer token.
  logs.push({event: 'password_reset_requested', email, resetUrl});
  return {status: 'queued'};
}
