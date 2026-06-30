export interface LeetCodeStyleData {
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  statement: string;
  inputFormat: string;
  outputFormat: string;
  constraints: string;
  exampleInput: string;
  exampleOutput: string;
  explanation: string;
  functionSignature: string;
}

export interface GeneratedQuestionResponse {
  question: string;
  type: "conceptual" | "coding" | "behavioral";
  expectedAnswer: string;
  leetCodeStyle: LeetCodeStyleData | null;
  hints: string[];
}

export interface EvaluationResponse {
  score: number;
  feedback: string;
  strengths: string[];
  weaknesses: string[];
  ratings: {
    technical: number;
    communication: number;
    confidence: number;
    problemSolving: number;
  };
  improvementPlan: string[];
  faangReadiness: string;
  speechAnalysis?: {
    pace: number;
    fillerWords: { umm: number; like: number; basically: number; others: number };
    technicalVocab: number;
    clarityScore: number;
    thinkAloudRatio: number;
    topImprovement: string;
  };
  conceptWeaknessMap?: {
    concepts: {
      id: string;
      name: string;
      category: string;
      mastery: "STRONG" | "PARTIAL" | "WEAK" | "UNTESTED";
      score: number;
    }[];
    weakDetails: {
      concept: string;
      whatWentWrong: string;
      rootCause: string;
      exactGap: string;
      howToFixStep1: string;
      howToFixStep2: string;
      howToFixStep3: string;
      timeToFix: string;
      priority: "HIGHEST" | "MEDIUM" | "LOW";
    }[];
    partialDetails: {
      concept: string;
      whatYouGotRight: string;
      whatWasSlightlyWrong: string;
      microGap: string;
      fastFix: string;
    }[];
  };
}

export const generateInterviewQuestion = async (
  company: string,
  role: string,
  difficulty: string,
  type: string,
  history: string[] = [],
  interviewerPrompt: string = "",
  resumeText: string = "",
  previouslyAsked: string[] = [],
  weakConcepts: string[] = []
): Promise<GeneratedQuestionResponse> => {
  try {
    const response = await fetch("/api/interview/generate-question", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        company,
        role,
        difficulty,
        type,
        history,
        interviewerPrompt,
        resumeText,
        previouslyAsked,
        weakConcepts,
      }),
    });

    if (!response.ok) {
      throw new Error(`Server returned HTTP ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Client generateInterviewQuestion error, returning default:", error);
    return {
      question: "So, basically, tell me about a challenging engineering scenario you solved.",
      type: "conceptual",
      expectedAnswer: "Candidate explains a challenge using STAR structure.",
      leetCodeStyle: null,
      hints: ["Talk about architecture or optimization", "Talk about collaboration under pressure"],
    };
  }
};

export const evaluateResponse = async (
  history: string[],
  role: string,
  company: string,
  interviewerPrompt: string = "",
  feedbackDepth: string = "Detailed"
): Promise<EvaluationResponse> => {
  try {
    const response = await fetch("/api/interview/evaluate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        history,
        role,
        company,
        interviewerPrompt,
        feedbackDepth,
      }),
    });

    if (!response.ok) {
      throw new Error(`Server returned HTTP ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Client evaluateResponse error, returning default:", error);
    return {
      score: 65,
      feedback: "Baseline technical communication displayed correctly. Keep practice ongoing.",
      strengths: ["Clear effort to structure code logic"],
      weaknesses: ["Parsing errors in intermediate systems"],
      ratings: {
        technical: 60,
        communication: 70,
        confidence: 65,
        problemSolving: 60,
      },
      improvementPlan: ["Ensure stable local compilers", "Dry run edge cases clearly", "Formulate brute force first", "Deep dive DB transaction locks"],
      faangReadiness: "Shows solid developer traits, needs rigorous system design drills.",
    };
  }
};
