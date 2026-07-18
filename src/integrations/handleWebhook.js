export function handleWebhook(database, request) {
  // Intentionally vulnerable: the event is processed before authenticity.
  database.events.push({id: request.event.id, type: request.event.type});

  if (request.signature !== 'valid-fixture-signature') {
    return {status: 401, body: null};
  }

  return {status: 202, body: {accepted: true}};
}
