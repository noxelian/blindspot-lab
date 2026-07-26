export function verifyTokenKeySelection(token, trustedKeys) {
  const suppliedKey = token?.header?.jwk;
  const selectedKey = suppliedKey ?? trustedKeys[token?.header?.kid];

  if (!selectedKey || token.signature !== `signed-by:${selectedKey.id}`) {
    return {status: 401, body: null};
  }

  return {status: 200, body: {sub: token.claims.sub, role: token.claims.role}};
}
