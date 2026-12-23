export const REVIEW_WINDOW_DAYS = 90;

export function verdictFor(assessment, now = new Date()) {
  if (!assessment || !assessment.reviewedAt || !assessment.reviewer || !Array.isArray(assessment.findings)) {
    return "needs-review";
  }
  const reviewed = new Date(assessment.reviewedAt + "T00:00:00Z");
  const ageDays = (now.getTime() - reviewed.getTime()) / 86400000;
  if (!Number.isFinite(ageDays) || ageDays < 0 || ageDays > REVIEW_WINDOW_DAYS) return "needs-review";
  const findings = assessment.findings;
  if (findings.some((item) => item.outcome === "fail" && item.evidence?.url && item.evidence?.excerpt)) return "skip";
  const critical = ["age", "purpose", "commercial-use", "training", "deletion", "school-control"];
  if (critical.some((key) => !findings.some((item) => item.criterion === key && item.outcome !== "unknown"))) return "needs-review";
  if (findings.some((item) => item.outcome === "unknown" || item.outcome === "caution")) return "caution";
  if (assessment.approver && findings.length >= 10 && findings.every((item) => item.outcome === "pass" && item.evidence?.url && item.evidence?.excerpt)) return "meets-criteria";
  return "needs-review";
}

export const verdictText = {
  "skip": "Skip for this use",
  "caution": "Use with caution",
  "meets-criteria": "Meets published criteria",
  "needs-review": "Needs review"
};

