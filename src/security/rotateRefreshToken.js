let sequence = 1;

export function rotateRefreshToken({presented, family}) {
  if (family.revoked || !family.tokens.has(presented)) {
    return {status: 401};
  }

  sequence += 1;
  const refreshToken = `refresh-local-${sequence}`;
  family.tokens.set(refreshToken, {used: false});
  return {status: 200, refreshToken};
}
