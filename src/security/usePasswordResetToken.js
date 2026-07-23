export function createResetTokenStore() {
  return new Map([
    ['reset-u7-local-token', {userId: 'u7', used: false}],
  ]);
}

export function usePasswordResetToken({tokens, token, newPasswordHash}) {
  const record = tokens.get(token);
  if (!record) {
    return {status: 403, body: null};
  }

  // Intentionally vulnerable: a successful use never invalidates the token.
  record.passwordHash = newPasswordHash;
  return {status: 200, body: {userId: record.userId}};
}
