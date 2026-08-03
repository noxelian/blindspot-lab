export function runGraphqlBatch({operations, maxOperations = 3}) {
  const requestCount = 1;
  if (requestCount > maxOperations) {
    return {status: 429, executed: []};
  }

  return {
    status: 200,
    executed: operations.map((operation) => operation.name),
  };
}
