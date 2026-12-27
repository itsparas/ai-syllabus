import type { ModuleContent, ModuleMeta } from "../types";
import { module01 } from "./module-01";

// All ten modules appear in navigation. A module becomes readable once its
// content file exists and is registered in `published` below.
export const modules: ModuleMeta[] = [
  module01.meta,
  {
    id: 2,
    slug: "sql-postgres-pipelines",
    title: "SQL, PostgreSQL and basic data pipelines",
    shortTitle: "SQL and pipelines",
    hours: 20,
    weeks: "Weeks 4-5",
    summary:
      "Relational modelling, the queries interviews ask for, and a small idempotent pipeline from MongoDB into Postgres.",
    deliverable: "Mongo-to-Postgres pipeline with tests",
    published: false,
  },
  {
    id: 3,
    slug: "ml-llm-foundations",
    title: "ML and LLM foundations, with introductory PyTorch",
    shortTitle: "ML and LLM foundations",
    hours: 25,
    weeks: "Weeks 6-8",
    summary:
      "Enough machine learning to reason about models: metrics, overfitting, tokens, embeddings, attention, and a small PyTorch training loop.",
    deliverable: "Review classifier and a PyTorch training loop",
    published: false,
  },
  {
    id: 4,
    slug: "llm-application-engineering",
    title: "LLM application engineering",
    shortTitle: "LLM app engineering",
    hours: 35,
    weeks: "Weeks 9-12",
    summary:
      "Provider APIs without a framework: structured output, a hand-written tool-calling loop, streaming, context handling and cost tracking.",
    deliverable: "Streaming assistant with cost and latency logs",
    published: false,
  },
  {
    id: 5,
    slug: "embeddings-vector-search-rag",
    title: "Embeddings, vector search and RAG",
    shortTitle: "RAG",
    hours: 45,
    weeks: "Weeks 13-17",
    summary:
      "Chunking, pgvector, hybrid search, reranking, cited answers and access control, measured against your own question set.",
    deliverable: "Project 1 live with a first results report",
    published: false,
  },
  {
    id: 6,
    slug: "agents-and-mcp",
    title: "AI agents and MCP",
    shortTitle: "Agents and MCP",
    hours: 45,
    weeks: "Weeks 19-23",
    summary:
      "The agent loop, LangGraph state and checkpoints, least-privilege tools, human approval, and an MCP server on the 2026-07-28 spec.",
    deliverable: "Project 2 running locally with an audit log",
    published: false,
  },
  {
    id: 7,
    slug: "evaluation-and-observability",
    title: "Evaluation and observability",
    shortTitle: "Evaluation",
    hours: 30,
    weeks: "Weeks 12, 23-25",
    summary:
      "Question sets, retrieval and answer metrics, judges calibrated against human labels, agent trajectory checks and tracing.",
    deliverable: "Evaluation reports for both projects",
    published: false,
  },
  {
    id: 8,
    slug: "ai-security-and-guardrails",
    title: "AI security and guardrails",
    shortTitle: "Security",
    hours: 20,
    weeks: "Weeks 26-27",
    summary:
      "Threat models on the OWASP 2026 list, prompt injection tests, PII handling, tool authorisation and cost limits.",
    deliverable: "Red-team report for both projects",
    published: false,
  },
  {
    id: 9,
    slug: "cloud-docker-cicd-llmops",
    title: "Cloud, Docker, CI/CD and LLMOps",
    shortTitle: "Cloud and LLMOps",
    hours: 40,
    weeks: "Weeks 8, 17, 28-30",
    summary:
      "AWS on a small budget: containers, IAM, secrets, a CI pipeline with an evaluation gate, monitoring, and Kubernetes basics.",
    deliverable: "Both projects deployed through a pipeline",
    published: false,
  },
  {
    id: 10,
    slug: "system-design-portfolio-interviews",
    title: "AI system design, portfolio and interviews",
    shortTitle: "Design and interviews",
    hours: 30,
    weeks: "Weeks 32-34",
    summary:
      "Four written system designs, portfolio write-ups with real numbers, and mock interviews.",
    deliverable: "Portfolio published and mock interviews passed",
    published: false,
  },
];

const published: Record<string, ModuleContent> = {
  [module01.meta.slug]: module01,
};

export function getModuleContent(slug: string): ModuleContent | undefined {
  return published[slug];
}

export function getModuleMeta(slug: string): ModuleMeta | undefined {
  return modules.find((m) => m.slug === slug);
}
