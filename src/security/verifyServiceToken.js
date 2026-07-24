const TRUSTED_ISSUER = 'https://issuer.example.test';
const VALID_LOCAL_SIGNATURE = 'valid-local-signature';

export function verifyServiceToken(token, expectedAudience) {
  if (
    token.signature !== VALID_LOCAL_SIGNATURE ||
    token.claims?.iss !== TRUSTED_ISSUER
  ) {
    return {status: 401, body: null};
  }

  // Intentionally vulnerable: a valid token for another local service is
  // accepted because the verifier never checks expectedAudience.
  return {
    status: 200,
    body: {
      subject: token.claims.sub,
      role: token.claims.role,
      audience: token.claims.aud,
      expectedAudience,
    },
  };
}
