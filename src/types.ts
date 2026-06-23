export type Difficulty = "Easy" | "Medium" | "Hard";
export type InterviewType = "DSA" | "System Design" | "HR";

export interface User {
  id: string;
  name: string;
  email: string;
  photoURL?: string;
  createdAt: string;
  isPremium?: boolean;
  planId?: string;
}

export interface Interview {
  id: string;
  userId: string;
  company: string;
  role: string;
  difficulty: Difficulty;
  type: InterviewType;
  score?: number;
  feedback?: string;
  status: "pending" | "completed";
  createdAt: string;
}

export interface Question {
  id: string;
  text: string;
  type: "conceptual" | "coding";
  difficulty: Difficulty;
  expectedAnswer?: string;
}

export interface Submission {
  id: string;
  userId: string;
  interviewId: string;
  questionId: string;
  language: string;
  code: string;
  result: string;
  createdAt: string;
}

export interface Company {
  id: string;
  name: string;
  logo?: string;
}

export interface Role {
  id: string;
  name: string;
}

export interface ConceptNode {
  name: string;
  level: Difficulty;
  desc: string;
  asked: string;
  tip: string;
  code: string;
  intuition: string;
  visualizationSteps: string[];
  useCases: string[];
}

export interface PracticeProblem {
  id: string;
  title: string;
  difficulty: Difficulty;
  topic: string;
  acceptance: string;
  asked: string;
  timeLimit: string;
  description: string;
  constraints: string[];
  examples: Array<{ input: string; output: string; explanation?: string }>;
  packages?: string; // e.g. "50 LPA+", "30 LPA+"
  starterCode?: Record<string, string>; // language -> code template
  testCases?: Array<{ input: string; output: string }>;
}

export interface SmartRoadmap {
  title: string;
  targetRole: string;
  company: string;
  packageLevel: string;
  steps: Array<{
    id: number;
    title: string;
    topic: string;
    description: string;
    suggestedProblems: string[];
  }>;
}

export interface NotesCategory {
  id: string; // e.g. "dsa", "dbms", "system-design"
  title: string;
  icon: string;
  revisionSheets: Array<{
    title: string;
    content: string;
    isCheatsheet?: boolean;
  }>;
}

