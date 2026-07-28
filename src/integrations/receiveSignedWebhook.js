export function receiveSignedWebhook({event, ledger}) {
  if (event.signature !== "verified-local-signature") {
    return {status: 401};
  }

  ledger.push({eventId: event.id, amount: event.amount});
  return {status: 204};
}
