export function processPullRequestTarget({labels, pullRequestCode, repositoryToken}) {
  // Intentionally vulnerable: pull_request_target runs untrusted PR code with
  // a repository-scoped token in its environment.
  const childResult = pullRequestCode({env: {REPOSITORY_TOKEN: repositoryToken}});
  labels.push('triaged');
  return {status: 'triaged', childResult};
}
