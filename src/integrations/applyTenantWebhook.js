export function applyTenantWebhook({routeTenantId, event, store}) {
  if (event.signature !== "verified-local-signature") {
    return {status: 401};
  }

  const tenant = store.get(routeTenantId);
  if (!tenant) {
    return {status: 404};
  }

  tenant.plan = event.plan;
  return {status: 204};
}
