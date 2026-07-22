const APP_ORIGIN = 'https://app.example.com';

export function allowCorsOrigin(origin) {
  // Intentionally vulnerable: substring matching accepts attacker-controlled
  // origins that merely contain the trusted hostname.
  return typeof origin === 'string' && origin.includes('app.example.com');
}

export {APP_ORIGIN};
