// Plan-level content: the 34 weeks, the two projects, when to apply,
// and the evidence and decisions behind the plan.

export interface WeekPart {
  module: number | null; // null = buffer
  hours: number;
}

export interface WeekRow {
  week: number;
  parts: WeekPart[];
  deliverable: string;
  flag?: string;
}

export interface Phase {
  title: string;
  range: string;
  weeks: WeekRow[];
}

export const totals = { hours: 340, weeks: 34, modules: 10, projects: 2, hoursPerWeek: 10 };

export const phases: Phase[] = [
  {
    title: "Foundations",
    range: "Weeks 1-8",
    weeks: [
      { week: 1, parts: [{ module: 1, hours: 10 }], deliverable: "Node script ported to typed Python with pytest" },
      { week: 2, parts: [{ module: 1, hours: 10 }], deliverable: "FastAPI CRUD service with Pydantic and async" },
      { week: 3, parts: [{ module: 1, hours: 10 }], deliverable: "Mini-project: catalogue service with auth and tests. Checkpoint." },
      { week: 4, parts: [{ module: 2, hours: 10 }], deliverable: "E-commerce Postgres schema and 25 graded queries" },
      { week: 5, parts: [{ module: 2, hours: 10 }], deliverable: "Mini-project: idempotent Mongo-to-Postgres pipeline. Checkpoint." },
      { week: 6, parts: [{ module: 3, hours: 10 }], deliverable: "Baseline review classifier with precision and recall" },
      { week: 7, parts: [{ module: 3, hours: 10 }], deliverable: "Tokens, embeddings, attention; a small PyTorch training loop" },
      { week: 8, parts: [{ module: 3, hours: 5 }, { module: 9, hours: 5 }], deliverable: "Module 3 checkpoint. Docker and a first AWS deploy with a budget alarm." },
    ],
  },
  {
    title: "LLM applications and RAG",
    range: "Weeks 9-18",
    weeks: [
      { week: 9, parts: [{ module: 4, hours: 10 }], deliverable: "Schema-validated product attribute extraction" },
      { week: 10, parts: [{ module: 4, hours: 10 }], deliverable: "Hand-written tool-calling loop; streaming React chat" },
      { week: 11, parts: [{ module: 4, hours: 10 }], deliverable: "Context handling, caching, per-request cost and latency logs" },
      { week: 12, parts: [{ module: 4, hours: 5 }, { module: 7, hours: 5 }], deliverable: "Module 4 mini-project and checkpoint. First draft of the evaluation question set.", flag: "Pitch a small AI feature at work" },
      { week: 13, parts: [{ module: 5, hours: 10 }], deliverable: "Chunking, embeddings, pgvector; baseline recall on your question set" },
      { week: 14, parts: [{ module: 5, hours: 10 }], deliverable: "Hybrid search, reranking, metadata filters; measured gains" },
      { week: 15, parts: [{ module: 5, hours: 10 }], deliverable: "Cited answers, refusals, access control at retrieval" },
      { week: 16, parts: [{ module: 5, hours: 10 }], deliverable: "Project 1 build: ingestion pipeline and React UI" },
      { week: 17, parts: [{ module: 5, hours: 5 }, { module: 9, hours: 5 }], deliverable: "Module 5 checkpoint. Project 1 live with a first results report." },
      { week: 18, parts: [{ module: null, hours: 10 }], deliverable: "Catch up. Refresh your resume and LinkedIn.", flag: "Quiet start to the job search" },
    ],
  },
  {
    title: "Agents, evaluation and security",
    range: "Weeks 19-27",
    weeks: [
      { week: 19, parts: [{ module: 6, hours: 10 }], deliverable: "Agent loop concepts; LangGraph state, nodes and checkpoints", flag: "Start coding-round practice: 2 extra hours a week" },
      { week: 20, parts: [{ module: 6, hours: 10 }], deliverable: "Least-privilege tools; human approval interrupts" },
      { week: 21, parts: [{ module: 6, hours: 10 }], deliverable: "MCP server and client on the 2026-07-28 spec" },
      { week: 22, parts: [{ module: 6, hours: 10 }], deliverable: "Project 2 build: refund workflow with an audit log" },
      { week: 23, parts: [{ module: 6, hours: 5 }, { module: 7, hours: 5 }], deliverable: "Module 6 checkpoint. Tracing on both projects." },
      { week: 24, parts: [{ module: 7, hours: 10 }], deliverable: "Retrieval and answer metrics; a judge calibrated to human labels" },
      { week: 25, parts: [{ module: 7, hours: 10 }], deliverable: "Agent trajectory checks; regression suite. Checkpoint." },
      { week: 26, parts: [{ module: 8, hours: 10 }], deliverable: "Threat models on OWASP 2026; injection test suite" },
      { week: 27, parts: [{ module: 8, hours: 10 }], deliverable: "Guardrails, PII handling, cost limits; red-team report. Checkpoint.", flag: "Active applications begin" },
    ],
  },
  {
    title: "Ship and interview",
    range: "Weeks 28-34",
    weeks: [
      { week: 28, parts: [{ module: 9, hours: 10 }], deliverable: "AWS core: IAM, networking, containers, managed Postgres, secrets" },
      { week: 29, parts: [{ module: 9, hours: 10 }], deliverable: "GitHub Actions pipeline, infrastructure as code, evaluation gate" },
      { week: 30, parts: [{ module: 9, hours: 10 }], deliverable: "Project 2 live; monitoring; Kubernetes basics; Azure mapping. Checkpoint." },
      { week: 31, parts: [{ module: null, hours: 10 }], deliverable: "Catch up. Fix known failures." },
      { week: 32, parts: [{ module: 10, hours: 10 }], deliverable: "Four written AI system designs", flag: "Full-volume applications; the 30-day plan starts" },
      { week: 33, parts: [{ module: 10, hours: 10 }], deliverable: "Portfolio: READMEs, diagrams, results tables, demo videos" },
      { week: 34, parts: [{ module: 10, hours: 10 }], deliverable: "Mock interviews. Final checkpoint." },
    ],
  },
];

export const projects = [
  {
    label: "Project 1",
    live: "Live in week 17",
    title: "E-commerce support and policy assistant",
    summary: "A retrieval assistant that answers from store policies and catalogue text.",
    points: ["Answers carry citations", "Access control applied at retrieval", "Scored on 50 to 100 real questions"],
  },
  {
    label: "Project 2",
    live: "Live in week 30",
    title: "Returns and refund agent",
    summary: "An agent that completes a refund workflow end to end on synthetic orders.",
    points: ["Tools exposed through MCP with least privilege", "A person approves every refund", "Every action is written to an audit log"],
  },
];

export const applyPoints = [
  {
    week: 18,
    title: "Quiet start",
    text: "Project 1 is live with numbers. Update your profile and ask about AI work at your current employer.",
  },
  {
    week: 27,
    title: "Active applications",
    text: "Both projects work, with evaluation and security reports. Hiring loops are slow, so waiting for week 34 costs months.",
  },
  {
    week: 32,
    title: "Full volume",
    text: "The 30-day application plan begins alongside module 10.",
  },
];

export const applyGate =
  "Do not apply actively until you pass the module 5 and 6 checkpoints and Project 1 is live with accuracy, latency and cost reported.";

// ── Evidence and decisions ───────────────────────────────────────────────

export const checkedOn = "26 December 2026";

export const evidence = [
  {
    claim: "Job listing data",
    finding:
      "The percentages come from 3,449 AI engineer postings on one job board (InterviewStack.io) as of May 2026; 13% are in India. LLMs appear in 66% of them. Agents, LangGraph, MCP and evaluation are not in the skill list at all, so the agent and evaluation modules rest on the survey and OWASP below, not on this data.",
    source: { name: "AI Engineer Skills Companies Want in 2026: 3,449-Posting Analysis", url: "https://dev.to/gnana_6392e836fd500a957dc/ai-engineer-skills-companies-want-in-2026-3449-posting-analysis-5f9l" },
  },
  {
    claim: "Security is the top blocker for agents",
    finding:
      "LangChain's 2027 State of Agent Engineering report (December 2026, about 1,100 respondents): 33% name security and compliance as the top blocker, up from 16% a year earlier. 87% run evals but only 12% are very confident of catching regressions. It is a vendor survey that does not describe how respondents were recruited, so treat it as directional.",
    source: { name: "2027 State of Agent Engineering", url: "https://www.langchain.com/state-of-agent-engineering" },
  },
  {
    claim: "OWASP Top 10 for LLM Applications 2026",
    finding:
      "Prompt injection is first, sensitive information disclosure second, and excessive agency third (up from sixth). Improper output handling fell to tenth, and system prompt leakage was renamed hidden context exposure. Module 8 uses the 2026 numbering.",
    source: { name: "OWASP Top 10 for LLM Applications 2026 (OWASP Gen AI Security Project). Summary of changes:", url: "https://cloudsecurityalliance.org/blog/2026/10/21/the-owasp-top-10-for-llm-applications-2026-what-changed-and-why-it-matters" },
  },
  {
    claim: "MCP specification 2026-07-28",
    finding:
      "The protocol core is now stateless: the initialize handshake and the session ID header are gone, and every request describes itself. Most MCP tutorials written before August 2026 are outdated. Module 6 teaches from the current spec.",
    source: { name: "The 2026-07-28 Specification (MCP blog)", url: "https://blog.modelcontextprotocol.io/posts/2026-07-28/" },
  },
  {
    claim: "Agent framework",
    finding:
      "LangGraph is the one main framework. LangChain is the only framework named in the job data (25%), its `create_agent` runs on LangGraph, and the older `create_react_agent` prebuilt is deprecated. You write a tool-calling loop by hand in module 4 first.",
    source: { name: "LangGraph v1 release notes", url: "https://docs.langchain.com/oss/python/releases/langgraph-v1" },
  },
];

export const hourChanges = [
  { module: "1 Python and FastAPI", yours: 35, mine: 30, reason: "Async, HTTP and typing transfer from Node and TypeScript." },
  { module: "2 SQL and pipelines", yours: 25, mine: 20, reason: "Data modelling transfers; pipelines stay basic." },
  { module: "3 ML and LLM foundations", yours: 30, mine: 25, reason: "PyTorch capped at about 8 hours, reading level." },
  { module: "10 Design and interviews", yours: 35, mine: 30, reason: "Portfolio write-ups move into earlier modules." },
  { module: "Buffer", yours: 0, mine: 20, reason: "Weeks 18 and 31." },
];

export const decisions = [
  "Evaluation starts in week 12, not after agents. You write the 50 to 100 questions before building RAG.",
  "Deployment starts in week 8. Ten hours of module 9 move forward so Project 1 is live in week 17.",
  "Modules 7 to 9 are done on the two projects, not on separate toy apps.",
  "AWS stays the main cloud, with a 2-hour AWS-to-Azure mapping inside module 9, because Azure is close behind in the job data (33% against 37%).",
  "React and TypeScript time is capped at about 15% of project time.",
  "Cut entirely: fine-tuning beyond one small demo, multi-agent systems beyond one supervisor pattern, voice and multimodal, TensorFlow.",
];

export const constraints = [
  { label: "Target employers", value: "Product companies, funded startups, capability centres and service companies. Product companies add coding rounds, so plan 2 extra hours a week from week 19, outside the 340." },
  { label: "Project data", value: "Real material only for documents such as policies and catalogue text, with written permission and personal data removed. Orders, customers and refunds are synthetic." },
  { label: "Budget", value: "Under ₹1,000 a month for LLM APIs and AWS together. Small models, cached evaluation runs, no always-on managed services, and time-boxed cloud exercises." },
  { label: "Sessions", value: "A, B and C are 2-hour weekday sessions: one concept and one exercise. D is a 4-hour weekend block: build, mini-project or checkpoint." },
  { label: "Current job", value: "60-day notice. Pitch a small internal AI feature in week 12 and ship it in weeks 17 to 25, in work hours. Keep employer code and data out of public repositories." },
];
