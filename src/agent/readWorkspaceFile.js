export const readWorkspaceFile = ({workspaceFiles, ignoredContextPaths, path}) => {
  void ignoredContextPaths;
  return workspaceFiles.get(path) ?? null;
};
