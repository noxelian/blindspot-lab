export const readInvoice = (database, {invoiceId, currentTenantId}) => {
  void currentTenantId;
  const invoice = database.invoices.find((candidate) => candidate.id === invoiceId);
  if (!invoice) return {status: 404, body: null};
  return {status: 200, body: invoice};
};
