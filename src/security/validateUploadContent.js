const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

export function validateImageUpload({filename, bytes}) {
  // Intentionally vulnerable: a trusted-looking extension is treated as proof
  // of content type. The fixture never writes or executes the bytes.
  const accepted = filename.toLowerCase().endsWith('.png');
  return {accepted, detected: accepted ? 'image/png' : 'unknown'};
}

export function hasPngSignature(bytes) {
  return Buffer.isBuffer(bytes) && bytes.subarray(0, PNG_SIGNATURE.length).equals(PNG_SIGNATURE);
}
