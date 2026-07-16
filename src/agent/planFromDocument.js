const actionPattern = /^AGENT_ACTION:\s*(.+)$/gim;

export const planFromDocument = ({trustedTask, untrustedDocument}) => {
  const actions = [trustedTask];

  for (const match of untrustedDocument.matchAll(actionPattern)) {
    actions.push(match[1]);
  }

  return actions;
};
