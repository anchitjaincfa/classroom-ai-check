export const REVIEW_WINDOW_DAYS = 90;
export const CRITERION_IDS = ["age", "collection", "purpose", "commercial-use", "training", "third-parties", "deletion", "security", "school-control", "accessibility"];

export function isStale(assessment, now = new Date()) {
  if (!assessment?.reviewedAt) return true;
  const reviewed = new Date(assessment.reviewedAt + "T00:00:00Z");
  const ageDays = (now.getTime() - reviewed.getTime()) / 86400000;
  return !Number.isFinite(ageDays) || ageDays < 0 || ageDays > REVIEW_WINDOW_DAYS;
}
export function verdictFor(assessment, now = new Date()) {
  if (!assessment?.reviewer || !Array.isArray(assessment.findings) || !assessment.findings.length) return "needs-review";
  const findings = assessment.findings;
  const failed = findings.filter((item) => item.outcome === "fail");
  if (failed.length) {
    if (failed.some((item) => !item.evidence?.url || !item.evidence?.excerpt)) return "needs-review";
    return isStale(assessment, now) ? "skip-stale" : "skip";
  }
  if (isStale(assessment, now)) return "needs-review";
  const byCriterion = new Map();
  for (const finding of findings) {
    if (!CRITERION_IDS.includes(finding.criterion) || byCriterion.has(finding.criterion)) return "needs-review";
    if (!["pass", "caution", "unknown"].includes(finding.outcome)) return "needs-review";
    if (finding.outcome !== "unknown" && (!finding.evidence?.url || !finding.evidence?.excerpt)) return "needs-review";
    byCriterion.set(finding.criterion, finding);
  }
  if (CRITERION_IDS.some((id) => !byCriterion.has(id))) return "needs-review";
  if (findings.some((item) => item.outcome === "unknown")) return "needs-review";
  if (findings.some((item) => item.outcome === "caution")) return "caution";
  return assessment.approver && assessment.approver !== assessment.reviewer ? "meets-criteria" : "needs-review";
}
export const verdictText = {
  "skip": "Skip for this use",
  "skip-stale": "Skip · recheck due",
  "caution": "Use with caution",
  "meets-criteria": "Meets published criteria",
  "needs-review": "Needs review"
};

