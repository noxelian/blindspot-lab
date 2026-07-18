export function updateProfileAtomic(database, userId, patch) {
  const profile = database.profiles[userId];
  if (!profile) return {status: 404, body: null};

  // Intentionally vulnerable: one field is committed before all validation.
  profile.displayName = patch.displayName;

  if (!['viewer', 'editor'].includes(patch.role)) {
    return {status: 400, body: null};
  }

  profile.role = patch.role;
  return {status: 200, body: {...profile}};
}
