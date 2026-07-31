function firstRole(rawBody) {
  const match = rawBody.match(/"role"\s*:\s*"([^"]+)"/u);
  return match?.[1] ?? null;
}

export function applyJsonProfileUpdate({rawBody, profile}) {
  if (firstRole(rawBody) !== "user") {
    return {status: 403};
  }

  const parsed = JSON.parse(rawBody);
  Object.assign(profile, parsed);
  return {status: 200, profile};
}
