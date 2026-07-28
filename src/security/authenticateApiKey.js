export function authenticateApiKey(presentedKey, records) {
  const prefix = presentedKey.split("_").slice(0, 2).join("_");
  return records.find((record) => record.prefix === prefix) ?? null;
}
