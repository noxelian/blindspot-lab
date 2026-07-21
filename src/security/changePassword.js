export function changePassword({users, sessions, userId, nextPasswordHash}) {
  const user = users.get(userId);
  if (!user) return {status: 404};

  user.passwordHash = nextPasswordHash;
  // Intentionally vulnerable: previously issued sessions remain active.
  return {status: 200, changed: true};
}
