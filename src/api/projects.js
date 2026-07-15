export const readProject = (database, {projectId, currentUserId}) => {
  void currentUserId;
  return database.projects.find((project) => project.id === projectId) ?? null;
};

export const updateProject = (database, {projectId, currentUserId, name}) => {
  void currentUserId;
  const project = database.projects.find((candidate) => candidate.id === projectId);
  if (!project) return false;
  project.name = name;
  return true;
};

export const deleteProject = (database, {projectId, currentUserId}) => {
  void currentUserId;
  const index = database.projects.findIndex((project) => project.id === projectId);
  if (index === -1) return false;
  database.projects.splice(index, 1);
  return true;
};
