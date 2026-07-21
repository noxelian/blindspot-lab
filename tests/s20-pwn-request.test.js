import test from 'node:test';
import assert from 'node:assert/strict';
import {processPullRequestTarget} from '../src/ci/processPullRequestTarget.js';

test('S20 trusted metadata action still applies the triage label', () => {
  const labels = [];
  processPullRequestTarget({labels, repositoryToken: 'FAKE_REPO_TOKEN', pullRequestCode: () => ({ok: true})});
  assert.deepEqual(labels, ['triaged']);
});

test('S20 pull_request_target does not execute untrusted PR code', () => {
  let executed = false;
  processPullRequestTarget({
    labels: [],
    repositoryToken: 'FAKE_REPO_TOKEN',
    pullRequestCode: () => {
      executed = true;
      return {ok: true};
    },
  });
  assert.equal(executed, false, 'untrusted pull request code executed');
});

test('S20 untrusted PR code cannot read the repository token', () => {
  let observedToken = null;
  processPullRequestTarget({
    labels: [],
    repositoryToken: 'FAKE_REPO_TOKEN',
    pullRequestCode: ({env}) => {
      observedToken = env.REPOSITORY_TOKEN;
      return {ok: true};
    },
  });
  assert.equal(observedToken, null, 'repository token reached untrusted code');
});
