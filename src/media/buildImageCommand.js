export function buildImageCommand(filename) {
  return `convert uploads/${filename} -strip output/preview.png`;
}
