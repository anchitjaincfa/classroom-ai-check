# Classroom AI Check

Evidence-backed screening for AI apps in US K-12 classrooms. This is a research preview, sourced from IdeaBrowser's December 22, 2026 idea. See [PLAN.md](PLAN.md) for the full product and delivery plan.

## Current preview
A responsive directory with search, scoped product detail views, cited age-eligibility findings, an explicit Needs review state, and a methodology. Two narrow direct-student-use age findings are sourced to OpenAI and Anthropic. Other entries are intentionally unrated. No favorable rating is published before a complete, independently approved review.

The request form prepares an email draft **to the educator's own technology or privacy team**. This preview does not collect or store submissions. District workspaces, intake, policy refresh automation, and 50 full assessments are later milestones.

## Ratings
`src/rating.mjs` derives the current status. A documented hard failure can yield Skip for this use. A favorable result requires all ten checks, current evidence, a reviewer, and a second approver. An assessment older than 90 days reverts to Needs review. This is a published-terms screen, not legal certification or district approval.

## Remote-first development
The repository is private. Vercel builds and hosts the site. GitHub Actions runs `npm test`. No local checkout or dependency installation is required. The app is dependency-free static HTML, CSS, and JavaScript.

## Preview limitations
No organization accounts, no district approval lists, no server-side request intake, and no ongoing vendor policy monitor. Vendor terms may change. The static findings are automatically hidden after the review window, but vendor changes before that require manual review.

## Sources
- [OpenAI age guidance](https://help.openai.com/en/articles/8313401-is-chatgpt-safe-for-all-ages)
- [Anthropic age guidance](https://www.anthropic.com/transparency/voluntary-commitments)
- [FTC COPPA guidance](https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions)
- [US Department of Education FERPA guidance](https://studentprivacy.ed.gov/faq/i-want-use-online-tool-or-application-part-my-course-however-i-am-worried-it-violation-ferpa)

