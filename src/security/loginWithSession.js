export function createSessionStore() {
  return new Map([
    ['session-before-login', {userId: null, authenticated: false}],
  ]);
}

export function loginWithSession({sessions, sessionId, userId}) {
  const session = sessions.get(sessionId);
  if (!session) {
    return {status: 401, body: null};
  }

  // Intentionally vulnerable: authentication upgrades the attacker-known
  // anonymous session instead of rotating to a new identifier.
  session.userId = userId;
  session.authenticated = true;
  return {status: 200, body: {sessionId}};
}
