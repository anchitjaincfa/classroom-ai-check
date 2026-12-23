import test from "node:test";
import assert from "node:assert/strict";
import { verdictFor } from "../src/rating.mjs";

const today = new Date("2026-12-22T12:00:00Z");
const fail = {
  reviewedAt: "2026-12-22", reviewer: "Reviewer",
  findings: [{ criterion: "age", outcome: "fail", evidence: { url: "https://example.org/terms", excerpt: "You must be 18" } }]
};

test("documented hard age failure takes precedence over unknown criteria", () => {
  assert.equal(verdictFor(fail, today), "skip");
});
test("an expired assessment loses its verdict", () => {
  assert.equal(verdictFor(fail, new Date("2027-04-01T12:00:00Z")), "needs-review");
});
test("a failure without evidence cannot produce skip", () => {
  assert.equal(verdictFor({ ...fail, findings: [{ criterion: "age", outcome: "fail" }] }, today), "needs-review");
});
test("unreviewed products cannot be favorable", () => {
  assert.equal(verdictFor(null, today), "needs-review");
});
test("a favorable result needs a second approver and complete findings", () => {
  const keys = ["age", "collection", "purpose", "commercial-use", "training", "third-parties", "deletion", "security", "school-control", "accessibility"];
  const findings = keys.map(criterion => ({ criterion, outcome: "pass", evidence: { url: "https://example.org", excerpt: "Verified" } }));
  assert.equal(verdictFor({ reviewedAt: "2026-12-22", reviewer: "A", findings }, today), "needs-review");
  assert.equal(verdictFor({ reviewedAt: "2026-12-22", reviewer: "A", approver: "B", findings }, today), "meets-criteria");
});

