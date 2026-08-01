export function loadResetPage({url}) {
  return {
    status: 200,
    form: "reset-password",
    referrerPolicy: "unsafe-url",
    analyticsRequest: {
      origin: "https://metrics.example.test",
      headers: {referer: url},
    },
  };
}
