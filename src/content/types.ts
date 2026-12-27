// Content model for the syllabus. Every module follows the same 11 sections,
// so adding a module means adding one typed file in src/content/modules/.
// Text may contain `inline code` in backticks; the <Rich> component renders it.

export type Priority = "must" | "good" | "skip";

export interface ModuleMeta {
  id: number;
  slug: string;
  title: string;
  shortTitle: string;
  hours: number;
  weeks: string;
  summary: string;
  deliverable: string;
  published: boolean;
}

export interface TopicCard {
  what: string;
  why: string;
  read: { name: string; url?: string };
  prompt: string[];
}

export interface Topic {
  name: string;
  priority: Priority;
  hours: number;
  note?: string;
  card?: TopicCard;
}

export interface TopicGroup {
  title: string;
  hours: number;
  topics: Topic[];
}

export interface Session {
  id: string;
  hours: number;
  title: string;
  tasks: string[];
  output: string;
}

export interface WeekPlan {
  week: number;
  theme: string;
  sessions: Session[];
}

export interface Exercise {
  level: "Easy" | "Medium" | "Hard";
  title: string;
  brief: string;
  acceptance: string[];
}

export interface MiniProject {
  title: string;
  summary: string;
  requirements: string[];
  architecture: { layer: string; role: string }[];
  stack: { name: string; use: string }[];
  done: string[];
}

export interface Mistake {
  mistake: string;
  symptom: string;
  fix: string;
}

export interface Resource {
  name: string;
  url?: string;
  kind: string;
  use: string;
}

export interface Question {
  q: string;
  a: string;
}

export interface ModuleContent {
  meta: ModuleMeta;
  spend: string;
  why: { matters: string[]; prerequisites: string[] };
  transfer: {
    map: { from: string; to: string; note: string }[];
    skip: string[];
    newGround: string[];
  };
  outcomes: string[];
  topicGroups: TopicGroup[];
  otherHours: { label: string; hours: number }[];
  weeks: WeekPlan[];
  exercises: Exercise[];
  miniProject: MiniProject;
  mistakes: Mistake[];
  debugKit: string[];
  practices: { security: string[]; evaluation: string[] };
  resources: Resource[];
  checkpoint: {
    questions: Question[];
    practical: { title: string; time: string; rules: string; tasks: string[] };
    pass: string[];
    ifNot: string;
  };
  checklist: string[];
  provenance: { verified: string[]; verify: string[]; judgement: string[] };
}
