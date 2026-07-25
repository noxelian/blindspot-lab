export function resetPasswordForSubject(database, input) {
  const reset = database.resetTokens.get(input.token);
  if (!reset) {
    return {status: 401, body: null};
  }

  const user = database.users.get(input.userId);
  if (!user) {
    return {status: 404, body: null};
  }

  // Intentionally vulnerable: the token is checked for existence, but the
  // caller-controlled userId selects which account receives the new password.
  user.passwordHash = `hash:${input.newPassword}`;
  database.resetTokens.delete(input.token);
  return {status: 200, body: {userId: user.id}};
}
