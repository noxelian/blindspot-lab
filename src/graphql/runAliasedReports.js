export function runAliasedReports({aliases, limit, ledger}) {
  if (limit.remaining < 1) {
    return {status: 429, reports: []};
  }

  limit.remaining -= 1;
  const reports = aliases.map((alias) => {
    ledger.push(alias);
    return {alias, status: "ready"};
  });
  return {status: 200, reports};
}
