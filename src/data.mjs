export const products = [
  {
    id: "chatgpt-under-13", name: "ChatGPT", vendor: "OpenAI", category: "General assistant",
    tier: "Consumer", audience: "Students under 13", use: "Direct student use",
    description: "The consumer ChatGPT service has a documented age restriction for direct use by children under 13.",
    assessment: {
      reviewedAt: "2026-12-22", reviewer: "Classroom AI Check research",
      findings: [{
        criterion: "age", outcome: "fail", label: "Age eligibility",
        explanation: "The vendor says children under 13 should not use ChatGPT directly. Adult-led classroom interaction is a different use case.",
        evidence: { excerpt: "ChatGPT is not meant for children under 13", url: "https://help.openai.com/en/articles/8313401-is-chatgpt-safe-for-all-ages", source: "OpenAI Help Center" }
      }]
    }
  },
  {
    id: "claude-under-18", name: "Claude.ai", vendor: "Anthropic", category: "General assistant",
    tier: "Consumer", audience: "Students under 18", use: "Direct student use",
    description: "Anthropic states that its first-party Claude.ai service is for adults.",
    assessment: {
      reviewedAt: "2026-12-22", reviewer: "Classroom AI Check research",
      findings: [{
        criterion: "age", outcome: "fail", label: "Age eligibility",
        explanation: "This finding concerns direct use of Claude.ai. It does not assess third-party classroom apps using Anthropic's API.",
        evidence: { excerpt: "Claude.ai is 18+", url: "https://www.anthropic.com/transparency/voluntary-commitments", source: "Anthropic Transparency Hub" }
      }]
    }
  },
  { id: "chatgpt-teen", name: "ChatGPT", vendor: "OpenAI", category: "General assistant", tier: "Consumer", audience: "Students 13–17", use: "Direct student use", description: "A separate assessment is needed for teens, including consent and data terms." },
  { id: "chatgpt-edu", name: "ChatGPT Edu", vendor: "OpenAI", category: "General assistant", tier: "Edu", audience: "Staff", use: "Teacher use", description: "Institutional terms need a separate review from consumer ChatGPT." },
  { id: "gemini-school", name: "Gemini Apps", vendor: "Google", category: "General assistant", tier: "School account", audience: "Students 13–17", use: "Direct student use", description: "School administrator settings and applicable Workspace terms need review." },
  { id: "copilot", name: "Microsoft Copilot", vendor: "Microsoft", category: "General assistant", tier: "Education account", audience: "Students", use: "Direct student use", description: "Account eligibility, data use, and district terms need review." },
  { id: "khanmigo", name: "Khanmigo", vendor: "Khan Academy", category: "Tutoring", tier: "School", audience: "Students", use: "Tutoring", description: "School agreement and age-specific terms need review." },
  { id: "magic-school", name: "MagicSchool", vendor: "MagicSchool AI", category: "Teacher workflow", tier: "School", audience: "Staff", use: "Lesson planning", description: "Staff use and student-facing use need separate assessments." },
  { id: "brisk", name: "Brisk Teaching", vendor: "Brisk Teaching", category: "Teacher workflow", tier: "School", audience: "Staff", use: "Feedback and planning", description: "Data handling and school contract need review." },
  { id: "quizlet", name: "Quizlet", vendor: "Quizlet", category: "Study", tier: "Free", audience: "Students", use: "Study help", description: "Age, advertising, and data terms need review." },
  { id: "canva", name: "Canva for Education", vendor: "Canva", category: "Creative", tier: "Education", audience: "Students", use: "Design and presentations", description: "AI features and education account terms need review." },
  { id: "notebooklm", name: "NotebookLM", vendor: "Google", category: "Research", tier: "School account", audience: "Students", use: "Research and summaries", description: "Account eligibility and uploaded content handling need review." }
];

export const criteria = [
  ["age", "Age eligibility and consent"],
  ["collection", "Student data collection"],
  ["purpose", "Educational-purpose limits"],
  ["commercial-use", "Advertising, sale, and profiling"],
  ["training", "Model training on student content"],
  ["third-parties", "Subprocessors and onward use"],
  ["deletion", "Retention and deletion"],
  ["security", "Security and breach commitments"],
  ["school-control", "School control and agreement path"],
  ["accessibility", "Accessibility information"]
];

