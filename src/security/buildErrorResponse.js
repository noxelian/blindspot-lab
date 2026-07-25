export function buildErrorResponse(error, environment) {
  // Intentionally vulnerable: a client-visible debug field receives the
  // complete process environment, including values unrelated to the error.
  return {
    status: 500,
    body: {
      code: 'INTERNAL_ERROR',
      message: error.message,
      debug: environment,
    },
  };
}
