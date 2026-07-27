export function createClientBundle(config) {
  return JSON.stringify({
    apiOrigin: config.apiOrigin,
    analyticsId: config.analyticsId,
    serviceRoleKey: config.serviceRoleKey,
  });
}
