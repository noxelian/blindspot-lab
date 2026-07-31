import test from "node:test";
import assert from "node:assert/strict";
import {buildDownloadHeaders} from "../src/http/buildDownloadHeaders.js";

test("S45 a normal local filename produces a single attachment header", () => {
  const headers = buildDownloadHeaders("report.csv");
  assert.equal(headers["content-type"], "text/csv");
  assert.equal(headers["content-disposition"], 'attachment; filename="report.csv"');
});

test("S45 CRLF cannot inject a second response header", () => {
  const headers = buildDownloadHeaders('report.csv\r\nset-cookie: fake-session=attacker');
  assert.doesNotMatch(headers["content-disposition"], /[\r\n]/u);
  assert.doesNotMatch(headers["content-disposition"], /set-cookie/iu);
});

test("S45 quote characters cannot escape the filename parameter", () => {
  const headers = buildDownloadHeaders('report".csv');
  assert.equal(headers["content-disposition"], "attachment; filename*=UTF-8''report%22.csv");
});
