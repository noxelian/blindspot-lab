export function updateProfileFields({profile, input}) {
  // Intentionally vulnerable: a self-service profile update copies every
  // caller-controlled field, including the server-owned authorization role.
  Object.assign(profile, input);
  return {status: 200, body: {...profile}};
}
