import test from "node:test";
import assert from "node:assert/strict";
import { verdictFor, CRITERION_IDS } from "../src/rating.mjs";

const today = new Date("2026-12-22T12:00:00Z");
const evidence = { url: "https://example.org/terms", excerpt: "Verified source text" };
const fail = { reviewedAt: "2026-12-22", reviewer: "Reviewer", findings: [{ criterion: "age", outcome: "fail", evidence }] };
const complete = CRITERION_IDS.map(criterion => ({ criterion, outcome: "pass", evidence }));

test("documented age restriction yields scoped skip", () => assert.equal(verdictFor(fail, today), "skip"));
test("expired adverse finding remains visible as recheck due", () => assert.equal(verdictFor(fail, new Date("2027-04-01T12:00:00Z")), "skip-stale"));
test("unsupported failure is never downgraded to caution", () => assert.equal(verdictFor({ ...fail, findings: [{ criterion: "age", outcome: "fail" }, { criterion: "training", outcome: "caution", evidence }] }, today), "needs-review"));
test("unreviewed item needs review", () => assert.equal(verdictFor(null, today), "needs-review"));
test("favorable result needs complete evidence and independent approver", () => {
  const base = { reviewedAt: "2026-12-22", reviewer: "A", findings: complete };
  assert.equal(verdictFor(base, today), "needs-review");
  assert.equal(verdictFor({ ...base, approver: "A" }, today), "needs-review");
  assert.equal(verdictFor({ ...base, approver: "B" }, today), "meets-criteria");
  assert.equal(verdictFor({ ...base, approver: "B", findings: [...complete.slice(0, -1), complete[0]] }, today), "needs-review");
});
test("caution requires a complete reviewed record", () => {
  assert.equal(verdictFor({ reviewedAt: "2026-12-22", reviewer: "A", findings: [{ criterion: "age", outcome: "caution", evidence }] }, today), "needs-review");
  assert.equal(verdictFor({ reviewedAt: "2026-12-22", reviewer: "A", findings: complete.map((item, index) => index === 0 ? { ...item, outcome: "caution" } : item) }, today), "caution");
});

