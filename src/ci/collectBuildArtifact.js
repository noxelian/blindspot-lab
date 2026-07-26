export function collectBuildArtifact(files) {
  return files.filter((file) => file.path.startsWith("app/"));
}
