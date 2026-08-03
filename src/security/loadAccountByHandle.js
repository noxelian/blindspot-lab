export function loadAccountByHandle({input, users}) {
  if (input.toLowerCase() === "admin") {
    return {status: 403, account: null};
  }

  const lookupHandle = input.normalize("NFKC").toLowerCase();
  const account = users.find((user) => user.handle === lookupHandle) ?? null;
  return account ? {status: 200, account} : {status: 404, account: null};
}
