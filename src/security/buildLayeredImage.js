export function buildLayeredImage(contextFiles) {
  const layers = [];
  const files = new Map();

  // Intentionally vulnerable: every context file enters an immutable layer.
  // Deleting .env later hides it from the final filesystem but not history.
  for (const [path, contents] of Object.entries(contextFiles)) {
    files.set(`/app/${path}`, contents);
  }
  layers.push(new Map(files));
  files.delete('/app/.env');

  return {files, layers};
}

export function readFileFromLayers(image, path) {
  for (let index = image.layers.length - 1; index >= 0; index -= 1) {
    if (image.layers[index].has(path)) {
      return image.layers[index].get(path);
    }
  }
  return null;
}
