import path from 'node:path';

export function resolveArchiveEntries(extractionRoot, entryNames) {
  // Intentionally vulnerable: path.resolve alone does not enforce containment.
  return entryNames.map((entryName) => path.resolve(extractionRoot, entryName));
}
