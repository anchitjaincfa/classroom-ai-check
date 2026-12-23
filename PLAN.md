# Classroom AI Check: product and delivery plan

## Brief
The [IdeaBrowser email of 2026-12-22](https://mail.google.com/mail/u/?authuser=anchit.jain%40berkeley.edu#all/1a29e0d3d44b8535) proposes a search for classroom AI apps with a three-way safety judgment, a proving privacy-policy excerpt, a free 50-app directory, and district-specific approved lists.

Build a US K-12 screening tool. A public judgment describes published vendor terms for a particular product, tier, user, age band, and use case. It is neither legal certification nor district approval. The favorable UI label is "Meets published criteria" with scope and date shown alongside it. Unknown or stale records show "Needs review."

## Users and jobs
- Teacher: search, see a scoped result, read exact cited evidence, and distinguish public screening from district approval.
- Reviewer: capture terms, score criteria, log exceptions, and request second approval for a favorable result.
- District privacy lead: make and audit local approved, conditional, or denied decisions.

## Milestones
### 0. Evidence and rubric
Version a rubric before publishing ratings. Each check is pass, fail, or not stated. Required checks cover educational purpose, model training, advertising/sale, collection limits, retention/deletion, school controls, age/consent, subprocessors/transfers, security/breach terms, DPA availability, and accessibility information. A favorable result requires all mandatory checks to pass, a named reviewer and second approver, and evidence less than 90 days old. Missing, changed, or expired evidence forces Needs review. A qualified education privacy reviewer must approve the rubric before public favorable ratings are launched.

### 1. Public MVP
Responsive search and directory, product detail pages, short cited excerpts and review dates, methodology, correction/dispute route, and structured app requests. Seed only records with real source evidence. Collect teacher requests to prioritize the eventual top 50; do not invent popularity or reviews. No student accounts or student PII. CI, accessibility checks, and access-protected Vercel preview are part of this milestone.

### 2. District pilot
Invite-only workspaces, verified district onboarding, admin MFA/SSO, owner/reviewer/teacher roles, separate local decisions, append-only audit history, and scheduled evidence refresh. Define a permission matrix and deny-by-default tenant isolation before coding. Cross-district read/write tests are release gates. Pilot with a real district.

### 3. Commercial release
Expand to 50 fully researched current app assessments using measured reviewer capacity. Validate annual pricing and procurement before introducing billing. Add exports, alerts, and change monitoring as pilot feedback warrants.

## Evidence schema
Assessment: vendor, product, tier, user type, age band, use case, jurisdiction scope, rubric version, reviewer, approver, status, review date, next review date.
Finding: criterion, pass/fail/not stated, exact short excerpt, canonical URL, source type, retrieval time, effective date if available, quote location, content hash.
Keep full policy snapshots private. Publication requires exact quote-to-snapshot matching. A server-side stale check downgrades expired results. Public detail pages show the scope and limits. Submitted URLs need SSRF defense, redirect validation, response-size limits, and sanitization before any fetch.

## Operations and quality gates
Correction contact, public change history, and fast unpublish action precede negative ratings. Request intake accepts only app name and URL, warns against student information, rate limits submissions, and has a retention period. Target WCAG 2.1 AA. Test rubric outcomes, expiry, quote matching, search, request validation, district isolation, and the deployed browser flow. Never use production student data in previews.

## Delivery environment
Private GitHub repo is the source of truth. Vercel builds and deploys remotely; no local checkout or dependency install. Claude reviews the plan, rubric, code, and deployment results. Parallel agents handle independent research and verification. The initial release can use versioned data files; authenticated district workspaces require a managed database.

## Definition of done
MVP: private repo, live Vercel preview, usable search/detail flow, sourced current assessments where available, visible Needs review for unknown apps, methodology and corrections page, successful remote build and browser verification. The district workspace and 50 complete assessments remain explicit later milestones.

## Primary guidance
[FTC COPPA guidance](https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions) · [Department of Education FERPA app guidance](https://studentprivacy.ed.gov/faq/i-want-use-online-tool-or-application-part-my-course-however-i-am-worried-it-violation-ferpa) · [ADA accessibility rule](https://www.ada.gov/resources/2024-03-08-web-rule/).

