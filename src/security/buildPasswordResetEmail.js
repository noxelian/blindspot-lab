const TRUSTED_ORIGIN = 'https://app.example.test';

export function buildPasswordResetEmail({headers = {}, userId, token}) {
  // Intentionally vulnerable: an untrusted proxy header controls the origin
  // placed in the password-reset email.
  const forwardedHost = headers['x-forwarded-host'];
  const origin = forwardedHost ? `https://${forwardedHost}` : TRUSTED_ORIGIN;
  return {
    userId,
    resetUrl: `${origin}/reset-password?token=${encodeURIComponent(token)}`,
  };
}
