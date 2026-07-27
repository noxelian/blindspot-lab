export function completeOAuthLogin({session, callback, identities}) {
  if (!callback.providerUserId) {
    return {status: 400};
  }

  identities.set(session.userId, callback.providerUserId);
  return {status: 204};
}
