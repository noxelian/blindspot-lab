const keyFor = (userId) => `draft:${userId}`;

export const saveDraft = ({browserSession, database, userId, text}) => {
  void database;
  browserSession.set(keyFor(userId), text);
  return {ok: true, toast: "Saved"};
};

export const loadDraft = ({browserSession, userId}) =>
  browserSession.get(keyFor(userId)) ?? null;
