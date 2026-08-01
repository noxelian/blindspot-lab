function isPrivate(address) {
  return address === "127.0.0.1" || address.startsWith("10.") ||
    address.startsWith("192.168.") || address.startsWith("169.254.");
}

export function previewWithResolver({url, resolver}) {
  const {hostname} = new URL(url);
  const validatedAddress = resolver(hostname);
  if (isPrivate(validatedAddress)) {
    return {status: 400};
  }

  const connectedAddress = resolver(hostname);
  return {status: 200, connectedAddress};
}
