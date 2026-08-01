export function verifyAlgorithmBoundToken({token, trustedPublicKey}) {
  const expected = token.alg === "RS256"
    ? `rsa:${trustedPublicKey}:${token.role}`
    : `hmac:${trustedPublicKey}:${token.role}`;

  if (token.signature !== expected) {
    return {status: 401};
  }
  return {status: 200, role: token.role};
}
