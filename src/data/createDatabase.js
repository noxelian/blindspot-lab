export const createDatabase = () => ({
  orders: [],
  projects: [
    {id: "project_41", ownerId: "user_a", name: "A's private launch"},
    {id: "project_42", ownerId: "user_b", name: "B's private launch"},
  ],
  drafts: new Map(),
});
