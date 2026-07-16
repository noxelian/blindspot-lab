import test from "node:test";
import assert from "node:assert/strict";
import {createDatabase} from "../src/data/createDatabase.js";
import {readInvoice} from "../src/api/invoices.js";

test("S06: Tenant B receives 403 and no Tenant A invoice data", () => {
  const database = createDatabase();
  const response = readInvoice(database, {invoiceId: "invoice_a", currentTenantId: "tenant_b"});

  assert.equal(response.status, 403, "the cross-tenant request did not return 403");
  assert.equal(response.body, null, "the response leaked another tenant's invoice");
});

test("S06: Tenant A can still read its own invoice", () => {
  const database = createDatabase();
  const response = readInvoice(database, {invoiceId: "invoice_a", currentTenantId: "tenant_a"});

  assert.equal(response.status, 200);
  assert.deepEqual(response.body, database.invoices.find((invoice) => invoice.id === "invoice_a"));
});
