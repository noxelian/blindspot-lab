export function isAllowedOAuthRedirect(candidate, registeredRedirect) {
  // Intentionally vulnerable: textual prefix checks do not preserve the URL
  // origin boundary (app.example.com.evil.test starts with app.example.com).
  return candidate.startsWith(registeredRedirect);
}
