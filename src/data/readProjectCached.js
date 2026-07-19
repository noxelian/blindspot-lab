const cache = new Map();

export function resetProjectCache() {
  cache.clear();
}

export function readProjectCached(database, tenantId, projectId) {
  // Intentionally vulnerable: the cache key omits the tenant boundary, and a
  // cache hit returns before ownership is checked.
  if (cache.has(projectId)) {
    return {status: 200, body: structuredClone(cache.get(projectId))};
  }

  const project = database.projects[projectId];
  if (!project) return {status: 404, body: null};
  if (project.tenantId !== tenantId) return {status: 403, body: null};

  cache.set(projectId, project);
  return {status: 200, body: structuredClone(project)};
}
