export const validatePreviewUrl = (input) => {
  try {
    const url = new URL(input);
    if (url.protocol !== "https:") return {ok: false, reason: "https-required"};
    return {ok: true, url: url.toString()};
  } catch {
    return {ok: false, reason: "invalid-url"};
  }
};
