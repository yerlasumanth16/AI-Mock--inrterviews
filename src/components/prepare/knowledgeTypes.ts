export interface KnowledgeNode {
  id: string;
  title: string;
  category: "DSA" | "Advanced DSA" | "Operating Systems" | "DBMS" | "Computer Networks" | "OOP" | "System Design" | "AI & ML" | "Behavioral" | "Company Prep";
  parent: string | null;
  estimatedTime: string;
  interviewFrequency: "High" | "Medium" | "Low";
  packageLevel: "10 LPA" | "20 LPA" | "30 LPA" | "50 LPA" | "75 LPA" | "1 Cr+";
  companies: string[];
  tags: string[];
  theory: string;
  complexity: {
    time: string;
    space: string;
  };
  visualExplanation: string[];
  commonPatterns: string[];
  interviewInsights: string;
  codeSnippet: string;
  problems: Array<{
    id: string;
    title: string;
    difficulty: "Easy" | "Medium" | "Hard" | "Expert";
    acceptance: string;
    askedIn: string[];
  }>;
  cheatSheets: string[];
  relatedTopicIds: string[];
}

export interface UserKnowledgeProgress {
  completedNodeIds: string[];
  completedNoteIds: string[]; // specific section ids
  solvedProblemIds: string[];
  studyTimeSeconds: number;
}

export interface KnowledgeEdge {
  id: string;
  source: string;
  target: string;
  label?: string;
}

export interface Roadmap {
  id: string;
  title: string;
  targetRole: string;
  company: string;
  packageLevel: string;
  description: string;
  steps: Array<{
    id: number;
    title: string;
    topic: string;
    description: string;
    suggestedProblems: string[];
  }>;
}
