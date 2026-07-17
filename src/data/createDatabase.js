export const createDatabase = () => ({
  orders: [],
  projects: [
    {id: "project_41", ownerId: "user_a", name: "A's private launch"},
    {id: "project_42", ownerId: "user_b", name: "B's private launch"},
  ],
  invoices: [
    {id: "invoice_a", tenantId: "tenant_a", totalCents: 12500},
    {id: "invoice_b", tenantId: "tenant_b", totalCents: 24000},
  ],
  drafts: new Map(),
  profiles: [
    {id: "profile_a", name: "First draft", version: 1},
    {id: "profile_b", name: "Second draft", version: 1},
  ],
});
