import React, { useState, useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";
import { 
  Award, CheckCircle2, XCircle, BarChart3, ArrowRight, Home, Star, 
  TrendingUp, AlertCircle, Download, Loader2, Brain, Volume2, Code2, 
  MessageSquare, Send, Copy, Sparkles, Clock, AlertTriangle, BookOpen, 
  ChevronRight, Calendar, User, Building, Heart, RefreshCw, Zap
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";
import { jsPDF } from "jspdf";
import { 
  ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, 
  Radar, BarChart, Bar, XAxis, YAxis, Tooltip, LineChart, Line, CartesianGrid, Legend 
} from "recharts";

interface EvaluationProps {
  results: any;
  onBackToDashboard: () => void;
}

// Generate deterministic details for fallback or incomplete rows
const getEvaluationDetails = (results: any) => {
  const score = results?.score ?? 72;
  const company = results?.company ?? "Google";
  const role = results?.role ?? "Senior Software Engineer (L5)";
  const feedback = results?.feedback ?? "Your interview performance demonstrates strong technical communication, although there is critical headroom for loop optimization and recursive index checks under pressure.";
  const strengths = results?.strengths ?? ["Excellent communication of pointer boundaries", "Strong modular design choices", "Volunteered time complexity analysis"];
  const weaknesses = results?.weaknesses ?? ["Failed to catch array index bounds overflow beforehand", "Nervous pauses during follow-up optimization questions", "Suboptimal quadratic time complexity approach"];
  const ratings = results?.ratings ?? { technical: 70, communication: 78, confidence: 68, problemSolving: 72 };
  const improvementPlan = results?.improvementPlan ?? [
    "Formulate and whiteboard brute force solutions first before writing code",
    "Complete 5 medium sliding window LeetCode problems",
    "Study space-optimized Dynamic Programming grid states",
    "Pace your speech delivery to maintain confidence during recursion"
  ];
  const faangReadiness = results?.faangReadiness ?? "You are currently close to matching the tier-1 developer bar; targeted index checks and complex recursive pattern training will resolve remaining gaps.";

  // Generate 9-dimensional rubric scores out of 10
  const rubricScores = results?.rubricScores ?? {
    problemUnderstanding: Math.min(10, Math.max(1, Math.round(score / 9.5))),
    approachQuality: Math.min(10, Math.max(1, Math.round((score - 5) / 10))),
    codeCorrectness: Math.min(10, Math.max(1, Math.round((score - 10) / 10))),
    codeQuality: Math.min(10, Math.max(1, Math.round(score / 9.8))),
    complexityAnalysis: Math.min(10, Math.max(1, Math.round((score - 5) / 10))),
    communication: Math.min(10, Math.max(1, Math.round((ratings.communication || 75) / 10))),
    edgeCaseAwareness: Math.min(10, Math.max(1, Math.round((score - 15) / 10))),
    optimizationInstinct: Math.min(10, Math.max(1, Math.round((score - 10) / 11))),
    pressureResilience: Math.min(10, Math.max(1, Math.round((ratings.confidence || 70) / 10)))
  };

  const speechAnalysis = results?.speechAnalysis ?? {
    pace: 135,
    fillerWords: { umm: 4, like: 11, basically: 8, others: 4 },
    technicalVocab: 7,
    clarityScore: 8,
    thinkAloudRatio: 65,
    topImprovement: "Try to slow down your delivery slightly during logic recursion segments and curtail the usage of 'basically'."
  };

  const conceptWeaknessMap = results?.conceptWeaknessMap ?? {
    concepts: [
      { id: "arrays", name: "Arrays & Strings", category: "DSA Fundamentals", mastery: "STRONG", score: 88 },
      { id: "sliding_window", name: "Sliding Window", category: "DSA Fundamentals", mastery: "WEAK", score: score < 60 ? 25 : 35 },
      { id: "binary_search", name: "Binary Search", category: "DSA Fundamentals", mastery: "PARTIAL", score: 58 },
      { id: "hashing", name: "Hash Maps", category: "DSA Fundamentals", mastery: "STRONG", score: 85 },
      { id: "dp_grid", name: "2D DP / Grid State", category: "Dynamic Programming", mastery: "WEAK", score: 28 },
      { id: "complexity", name: "Complexity Analysis", category: "Reasoning Skills", mastery: "PARTIAL", score: 62 }
    ],
    weakDetails: [
      {
        concept: "Sliding Window",
        whatWentWrong: "Attempted nested quadratic checking loops on subarray indices instead of maintaining rolling state indexes.",
        rootCause: "Consistently loses track of bound expansion variables under active pressure.",
        exactGap: "Unable to formulate sliding window boundary contraction limits.",
        howToFixStep1: "Code fixed window templates on LeetCode 643 Average Subarray.",
        howToFixStep2: "Master variable window templates on LeetCode 3 Longest Unique.",
        howToFixStep3: "Integrate sliding loops on LeetCode 76 Minimum Window.",
        timeToFix: "2-3 focused days",
        priority: "HIGHEST"
      }
    ],
    partialDetails: [
      {
        concept: "Binary Search",
        whatYouGotRight: "Correctly structured pointer bounds initialization and update rules.",
        whatWasSlightlyWrong: "Boundary limit calculation provoked potential integer overflow.",
        microGap: "Proper template index calculations under overflow.",
        fastFix: "Review boundary templates on LeetCode 34."
      }
    ]
  };

  const timeline = results?.timeline ?? [
    { time: 0, label: "Started interview greeting", type: "start" },
    { time: 5, label: "Received coding question and restated problem constraints", type: "discussion" },
    { time: 12, label: "Stuck 4min during recursion bounds check", type: "stuck" },
    { time: 16, label: "Received structural hint from panelist", type: "hint" },
    { time: 24, label: "Submitted code draft for compilation", type: "coding" },
    { time: 30, label: "Compilation completed successfully", type: "success" },
    { time: 45, label: "Final summary review completed", type: "end" }
  ];

  const codeAnalysis = results?.codeAnalysis ?? {
    correctness: score > 75 ? "Passes all 5 public and hidden tests." : "Passes 3/5 public tests (Boundary bug in recursion stack)",
    complexity: "Time O(N^2) -> Optimal O(N log N)",
    readability: 7,
    edgeCases: ["Empty input array", "Duplicates inside array logic", "Integer bounds overflow"],
    codeSmells: ["Deep nested loops causing time complexity warnings", "Inconsistent variable naming models"],
    yourCodeAnnotated: results?.submittedCode ?? `function maxSubArray(arr) {
  let maxSoFar = 0;
  // SUBOPTIMAL APPROACH: Nested quadratic loop checks.
  // This causes Time Limit Exceeded (TLE) in production scales!
  for (let i = 0; i < arr.length; i++) {
    let currentSum = 0;
    for (let j = i; j < arr.length; j++) {
      currentSum += arr[j];
      if (currentSum > maxSoFar) maxSoFar = currentSum;
    }
  }
  return maxSoFar;
}`,
    optimalCodeAnnotated: `function maxSubArray(arr) {
  // OPTIMAL APPROACH: Kadane's Algorithm running in pure linear O(N) time.
  // Space complexity is O(1) as we maintain primitive state.
  let maxSoFar = arr[0];
  let currentMax = arr[0];
  
  for (let i = 1; i < arr.length; i++) {
    currentMax = Math.max(arr[i], currentMax + arr[i]);
    maxSoFar = Math.max(maxSoFar, currentMax);
  }
  return maxSoFar;
}`,
    keyInsight: "Using a running linear sweep (Kadane's algorithm) keeps our complexity at O(N) compared to suboptimal nested pointer indexing."
  };

  return {
    score, company, role, feedback, strengths, weaknesses, ratings, improvementPlan, faangReadiness,
    rubricScores, speechAnalysis, conceptWeaknessMap, timeline, codeAnalysis
  };
};

export const Evaluation: React.FC<EvaluationProps> = ({ results, onBackToDashboard }) => {
  const [activeTab, setActiveTab] = useState<"overview" | "concepts" | "voice" | "code" | "growth" | "chat">("overview");
  const [isExporting, setIsExporting] = useState(false);
  const [selectedConcept, setSelectedConcept] = useState<string | null>(null);

  // AI Chat variables
  const [chatMessages, setChatMessages] = useState<{ role: "user" | "ai"; text: string }[]>([]);
  const [userInput, setUserInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const data = getEvaluationDetails(results);

  // Recalculate Hire Signal strictly based on rubric scores
  let hireSignal = "No Hire ☆☆☆";
  let hireColor = "text-rose-600 bg-rose-50 border-rose-100";
  let percentRank = 50;

  if (data.score >= 88) {
    hireSignal = "Strong Hire ★★★";
    hireColor = "text-emerald-600 bg-emerald-50 border-emerald-100";
    percentRank = 3;
  } else if (data.score >= 72) {
    hireSignal = "Hire ★★☆";
    hireColor = "text-teal-600 bg-teal-50 border-teal-100";
    percentRank = 12;
  } else if (data.score >= 55) {
    hireSignal = "Borderline ★☆☆";
    hireColor = "text-amber-600 bg-amber-50 border-amber-100";
    percentRank = 38;
  } else {
    hireSignal = "No Hire ☆☆☆";
    hireColor = "text-rose-600 bg-rose-50 border-rose-100";
    percentRank = 74;
  }

  // Load chat initial message
  useEffect(() => {
    if (chatMessages.length === 0) {
      setChatMessages([
        {
          role: "ai",
          text: `Hi Sumanth! I've gone through your entire session from today. I'm here as ARIA to answer any honest questions you have about your performance at ${data.company}, what you should study next, or how to improve specific algorithmic components. What would you like to understand better?`
        }
      ]);
    }
  }, [chatMessages, data.company]);

  // Autoscroll chat
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatMessages, isSending]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isSending) return;
    
    const userMsg = text;
    setUserInput("");
    setChatMessages(prev => [...prev, { role: "user", text: userMsg }]);
    setIsSending(true);

    try {
      const response = await fetch("/api/interview/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          history: results?.history || [],
          evaluation: results,
          submittedCode: results?.submittedCode || "",
          currentQuestion: results?.currentQuestion || null,
          messages: [...chatMessages, { role: "user", text: userMsg }]
        })
      });

      if (!response.ok) {
        throw new Error("Chat server error");
      }

      const resData = await response.json();
      setChatMessages(prev => [...prev, { role: "ai", text: resData.reply }]);
    } catch (err) {
      console.error("Coaching chat error:", err);
      setChatMessages(prev => [...prev, { 
        role: "ai", 
        text: "I was temporarily disconnected. However, looking at your code complexity, we should studyKadane's algorithm. How can I help you design the optimized array sweep?" 
      }]);
    } finally {
      setIsSending(false);
    }
  };

  // Convert radar rubric scores into recharts format
  const radarData = [
    { subject: "Problem Understanding", score: data.rubricScores.problemUnderstanding },
    { subject: "Approach Quality", score: data.rubricScores.approachQuality },
    { subject: "Code Correctness", score: data.rubricScores.codeCorrectness },
    { subject: "Code Quality", score: data.rubricScores.codeQuality },
    { subject: "Complexity Analysis", score: data.rubricScores.complexityAnalysis },
    { subject: "Communication", score: data.rubricScores.communication },
    { subject: "Edge Case Awareness", score: data.rubricScores.edgeCaseAwareness },
    { subject: "Optimization Instinct", score: data.rubricScores.optimizationInstinct },
    { subject: "Pressure Resilience", score: data.rubricScores.pressureResilience },
  ];

  // filler words mapping
  const fillerWordData = [
    { name: "Umm", count: data.speechAnalysis.fillerWords.umm, fill: "#f43f5e" },
    { name: "Like", count: data.speechAnalysis.fillerWords.like, fill: "#f59e0b" },
    { name: "Basically", count: data.speechAnalysis.fillerWords.basically, fill: "#3b82f6" },
    { name: "Others", count: data.speechAnalysis.fillerWords.others, fill: "#9ca3af" }
  ];

  // Growth session scores trend
  const growthTrendData = [
    { session: "Mock 1", score: 55, target: 85, hints: 3 },
    { session: "Mock 2", score: 62, target: 85, hints: 2 },
    { session: "Mock 3", score: 60, target: 85, hints: 3 },
    { session: "Mock 4", score: 68, target: 85, hints: 1 },
    { session: "Mock 5", score: data.score, target: 85, hints: results?.hintsUsed ?? 1 }
  ];

  // Concept radar overlay comparison
  const comparisonRadarData = [
    { subject: "Arrays", "30 Days Ago": 60, "This Session": 88 },
    { subject: "Sliding Window", "30 Days Ago": 10, "This Session": data.score < 60 ? 25 : 35 },
    { subject: "Binary Search", "30 Days Ago": 30, "This Session": 58 },
    { subject: "Hash Maps", "30 Days Ago": 50, "This Session": 85 },
    { subject: "Dynamic Prog", "30 Days Ago": 15, "This Session": 28 },
    { subject: "Reasoning", "30 Days Ago": 40, "This Session": 62 }
  ];

  // Specific transcripts moments list
  const voiceMoments = [
    { time: "12:14", text: "basically... like, let me see, uhh... if I use nested indexing... basically I can loop over twice...", comment: "Heavy filler density detected here under active algorithmic blocks. Pacing decreased.", suggestion: "Substitute filler words with short silent breathing marks to signal modular reflection." },
    { time: "24:32", text: "I am writingKadane's sweep bounds... setting left boundary tracking to linear traversal...", comment: "Excellent technical vocabulary usage. Linear concepts explained beautifully.", suggestion: "Narrative clarity is high. Solid demonstration of logic." },
    { time: "32:05", text: "Umm, let's see... maybe it handles duplicates... or maybe it doesn't...", comment: "Nervous tracking of boundary failures. Confused on boundary updates.", suggestion: "Whiteboard boundary checks explicitly upfront to reduce hesitation pauses." }
  ];

  const handleExportPDF = async () => {
    setIsExporting(true);
    try {
      const doc = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4"
      });

      const primary = [79, 70, 229]; // Indigo Hex
      const dark = [17, 24, 39]; // Gray 900
      const textCol = [55, 65, 81]; // Gray 700
      const lightBG = [249, 250, 251]; // Gray 50

      const drawHeaderFooter = (pageNo: number) => {
        doc.setFillColor(primary[0], primary[1], primary[2]);
        doc.rect(0, 0, 210, 4, "F");
        doc.setFont("helvetica", "normal");
        doc.setFontSize(8);
        doc.setTextColor(156, 163, 175);
        doc.text("InterviewIQ Pro — Elite Technical Interview Performance Report", 15, 287);
        doc.text(`Page ${pageNo}`, 195, 287, { align: "right" });
      };

      // ================== PAGE 1 ==================
      drawHeaderFooter(1);
      
      doc.setFont("helvetica", "bold");
      doc.setFontSize(22);
      doc.setTextColor(dark[0], dark[1], dark[2]);
      doc.text("InterviewIQ Pro Performance Report", 15, 18);

      doc.setFontSize(10);
      doc.setTextColor(primary[0], primary[1], primary[2]);
      doc.text("CONFIDENTIAL SDE CANDIDATE ASSESSMENT & RECOVERY SUITE", 15, 24);

      doc.setDrawColor(229, 231, 235);
      doc.setLineWidth(0.4);
      doc.line(15, 27, 195, 27);

      // Meta parameters round rect
      doc.setFillColor(lightBG[0], lightBG[1], lightBG[2]);
      doc.roundedRect(15, 30, 180, 28, 2, 2, "F");

      doc.setFont("helvetica", "bold");
      doc.setFontSize(9);
      doc.setTextColor(dark[0], dark[1], dark[2]);
      doc.text("Candidate Mail:", 20, 36);
      doc.text("Target Company:", 20, 42);
      doc.text("Target Role:", 20, 48);

      doc.setFont("helvetica", "normal");
      doc.setTextColor(textCol[0], textCol[1], textCol[2]);
      doc.text("yerlasumanth16@gmail.com", 50, 36);
      doc.text(data.company, 50, 42);
      doc.text(data.role, 50, 48);

      doc.setFont("helvetica", "bold");
      doc.setTextColor(dark[0], dark[1], dark[2]);
      doc.text("Session ID:", 120, 36);
      doc.text("Calibrated Date:", 120, 42);
      doc.text("Calibration Type:", 120, 48);

      doc.setFont("helvetica", "normal");
      doc.setTextColor(textCol[0], textCol[1], textCol[2]);
      doc.text("A9B-448E-883A", 148, 36);
      doc.text(new Date().toLocaleDateString("en-IN"), 148, 42);
      doc.text("Strict Real Evaluation", 148, 48);

      // Score Plate
      doc.setFillColor(30, 41, 59); // Slate-800
      doc.roundedRect(15, 62, 180, 24, 3, 3, "F");
      
      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.setTextColor(255, 255, 255);
      doc.text("OVERALL CANDIDATE BENCHMARK RATING", 22, 74);
      doc.text(`${data.score}/100`, 185, 76, { align: "right" });

      doc.setTextColor(253, 224, 71); // Yellow-300
      doc.setFontSize(10);
      doc.text(`Calibration Signal: ${hireSignal}`, 22, 80);

      // Manifesto Feedback
      doc.setFontSize(12);
      doc.setTextColor(dark[0], dark[1], dark[2]);
      doc.text("1. Strict Recruitment Panel Feedback Summary", 15, 100);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.5);
      doc.setTextColor(textCol[0], textCol[1], textCol[2]);
      const feedbackLines = doc.splitTextToSize(`"${data.feedback}"`, 174);
      doc.roundedRect(15, 105, 180, (feedbackLines.length * 5) + 6, 2, 2, "F");
      doc.setFillColor(243, 244, 246);
      doc.text(feedbackLines, 18, 111);

      // Rubrics matrix
      let y = 145;
      doc.setFont("helvetica", "bold");
      doc.setFontSize(12);
      doc.setTextColor(dark[0], dark[1], dark[2]);
      doc.text("2. Dimensional SDE Rubrics Table", 15, y);
      y += 6;

      doc.setFontSize(8.5);
      doc.setFillColor(79, 70, 229); // Header color
      doc.rect(15, y, 180, 6, "F");
      doc.setTextColor(255, 255, 255);
      doc.text("Dimension Metric", 18, y + 4.5);
      doc.text("Ref Score (0-10)", 150, y + 4.5);
      doc.text("Weight", 175, y + 4.5);
      y += 6;

      const rubricRows = [
        { d: "Problem Understanding", s: data.rubricScores.problemUnderstanding, w: "15%" },
        { d: "Approach & Strategy Selection", s: data.rubricScores.approachQuality, w: "20%" },
        { d: "Code Execution & Correctness", s: data.rubricScores.codeCorrectness, w: "20%" },
        { d: "Code Quality & Styling", s: data.rubricScores.codeQuality, w: "10%" },
        { d: "Complexity Bound Analysis", s: data.rubricScores.complexityAnalysis, w: "10%" },
        { d: "Think-Aloud Communication", s: data.rubricScores.communication, w: "10%" },
        { d: "Edge-Case Pre-awareness", s: data.rubricScores.edgeCaseAwareness, w: "10%" },
        { d: "Optimization Instincts", s: data.rubricScores.optimizationInstinct, w: "5%" },
        { d: "Stress Handling & Probing", s: data.rubricScores.pressureResilience, w: "5%" }
      ];

      doc.setTextColor(textCol[0], textCol[1], textCol[2]);
      rubricRows.forEach((row, rInd) => {
        if (rInd % 2 === 0) {
          doc.setFillColor(248, 250, 252);
          doc.rect(15, y, 180, 6, "F");
        }
        doc.text(row.d, 18, y + 4.5);
        doc.text(`${row.s}/10`, 150, y + 4.5);
        doc.text(row.w, 175, y + 4.5);
        y += 6;
      });

      // ================== PAGE 2 ==================
      doc.addPage();
      drawHeaderFooter(2);
      
      doc.setFont("helvetica", "bold");
      doc.setFontSize(14);
      doc.setTextColor(dark[0], dark[1], dark[2]);
      doc.text("3. Code Quality Review & Annotations", 15, 18);

      doc.setFontSize(9.5);
      doc.setTextColor(textCol[0], textCol[1], textCol[2]);
      doc.text(`Reviewing submitted execution framework: ${data.codeAnalysis.correctness}`, 15, 23);

      doc.setFont("helvetica", "bold");
      doc.text("Candidate Submitted Gaps Review:", 15, 34);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      const codeYourLines = doc.splitTextToSize(data.codeAnalysis.yourCodeAnnotated, 180);
      doc.setFillColor(248, 250, 252);
      doc.roundedRect(15, 38, 180, (codeYourLines.length * 4) + 6, 2, 2, "F");
      doc.text(codeYourLines, 18, 43);

      let nextY = 38 + (codeYourLines.length * 4) + 14;

      doc.setFont("helvetica", "bold");
      doc.setFontSize(9.5);
      doc.text("Google Industry Optimal Implementation Reference:", 15, nextY);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      const codeOptLines = doc.splitTextToSize(data.codeAnalysis.optimalCodeAnnotated, 180);
      doc.setFillColor(248, 250, 252);
      doc.roundedRect(15, nextY + 4, 180, (codeOptLines.length * 4) + 6, 2, 2, "F");
      doc.text(codeOptLines, 18, nextY + 9);

      // Key Insight Box
      nextY = nextY + 4 + (codeOptLines.length * 4) + 12;
      doc.setFillColor(254, 251, 236); // Amber-50
      doc.setDrawColor(245, 158, 11);
      doc.roundedRect(15, nextY, 180, 16, 2, 2, "FD");
      doc.setFont("helvetica", "bold");
      doc.text("THE AHA INSIGHT YOU MISSED:", 18, nextY + 6);
      doc.setFont("helvetica", "normal");
      doc.text(data.codeAnalysis.keyInsight, 18, nextY + 11);

      // ================== PAGE 3 ==================
      doc.addPage();
      drawHeaderFooter(3);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(14);
      doc.setTextColor(dark[0], dark[1], dark[2]);
      doc.text("4. Concepts Mastery Map & Gaps Repair Protocols", 15, 18);

      let conceptY = 24;
      data.conceptWeaknessMap.weakDetails.forEach((wk, wkInd) => {
        doc.setFillColor(254, 242, 242); // Rose-50
        doc.setDrawColor(239, 68, 68);
        doc.roundedRect(15, conceptY, 180, 48, 2, 2, "FD");

        doc.setFont("helvetica", "bold");
        doc.setFontSize(10);
        doc.setTextColor(153, 27, 27);
        doc.text(`CRITICAL GAP PROTOCOL: ${wk.concept.toUpperCase()}`, 18, conceptY + 6);

        doc.setFontSize(8.5);
        doc.setTextColor(dark[0], dark[1], dark[2]);
        doc.text("What Went Wrong:", 18, conceptY + 12);
        doc.setFont("helvetica", "normal");
        doc.text(wk.whatWentWrong, 48, conceptY + 12);

        doc.setFont("helvetica", "bold");
        doc.text("Root Cause Error:", 18, conceptY + 17);
        doc.setFont("helvetica", "normal");
        doc.text(wk.rootCause, 48, conceptY + 17);

        doc.setFont("helvetica", "bold");
        doc.text("Exact Plain Gap:", 18, conceptY + 22);
        doc.setFont("helvetica", "italic");
        doc.text(`"${wk.exactGap}"`, 48, conceptY + 22);

        doc.setFont("helvetica", "bold");
        doc.text("Repair Map Steps:", 18, conceptY + 28);
        doc.setFont("helvetica", "normal");
        doc.text(`Step 1: ${wk.howToFixStep1}`, 48, conceptY + 28);
        doc.text(`Step 2: ${wk.howToFixStep2}`, 48, conceptY + 33);
        doc.text(`Step 3: ${wk.howToFixStep3}`, 48, conceptY + 38);

        doc.setFont("helvetica", "bold");
        doc.text("Est Repair Time:", 18, conceptY + 44);
        doc.setFont("helvetica", "normal");
        doc.text(wk.timeToFix, 48, conceptY + 44);

        conceptY += 56;
      });

      // Study plan round corner plate
      doc.setFillColor(245, 243, 255); // Purple-50
      doc.roundedRect(15, conceptY, 180, 52, 2, 2, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10.5);
      doc.setTextColor(79, 70, 229);
      doc.text("PERSONALIZED TWO-WEEK DSA DRILL TIMELINE", 20, conceptY + 8);

      doc.setFontSize(8.5);
      doc.setTextColor(dark[0], dark[1], dark[2]);
      const milestoneRows = [
        "Days 1-4: Whiteboard standard sliding window expansions and shrink patterns.",
        "Days 5-8: Complete 15 custom binary search pointers boundary problems.",
        "Days 9-11: Integrate hashmap trackers on sliding interval windows.",
        "Days 12-14: Take 2 scheduled mock SDE exams on our automated engine."
      ];

      milestoneRows.forEach((milestone, mInd) => {
        doc.circle(22, conceptY + 16 + (mInd * 8), 1, "F");
        doc.text(milestone, 26, conceptY + 17.5 + (mInd * 8));
      });

      // Save PDF document
      doc.save(`InterviewIQ_Pro_Report_Sumanth_${new Date().toISOString().slice(0, 10)}.pdf`);
    } catch (err) {
      console.error("PDF generation error:", err);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#070a13] text-slate-100 p-6 md:p-8 font-sans antialiased overflow-y-auto w-full">
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* SECTION 10: SUPER TAB BAR & EXPORT PANEL */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-800 pb-8">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-indigo-700 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Award className="text-white" size={28} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">SESSION AUDIT REPORT</span>
                <span className="text-[10px] bg-red-500/20 text-red-400 border border-red-500/30 px-1.5 py-0.5 rounded font-black uppercase">Strict Real</span>
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-white mt-1">Sumanth y. Performance Report</h2>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleExportPDF}
              disabled={isExporting}
              className="flex items-center gap-2 px-5 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-800 text-white rounded-xl font-bold shadow-md transition-all active:scale-95 text-sm"
              id="export-pdf-btn"
            >
              {isExporting ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />}
              {isExporting ? "Compiling PDF..." : "Export as Detailed PDF"}
            </button>
            <button
              onClick={onBackToDashboard}
              className="flex items-center gap-2 px-5 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-semibold border border-slate-700 transition-all text-sm"
              id="back-dash-btn"
            >
              <Home size={16} />
              Exit Report
            </button>
          </div>
        </div>

        {/* INTERACTIVE 6-TAB CONTROL */}
        <div className="flex overflow-x-auto pb-1 gap-1 bg-slate-950/60 p-1.5 rounded-2xl border border-slate-800/80 scrollbar-thin scrollbar-thumb-slate-800">
          {[
            { id: "overview", label: "Overview", icon: BarChart3 },
            { id: "concepts", label: "Concepts Mastery", icon: Brain },
            { id: "voice", label: "Speech Analysis", icon: Volume2 },
            { id: "code", label: "Code Quality Diffs", icon: Code2 },
            { id: "growth", label: "Predictive Growth", icon: TrendingUp },
            { id: "chat", label: "ARIA Chat Tutors", icon: MessageSquare },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "flex items-center gap-2.5 px-4 md:px-5 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider whitespace-nowrap transition-all duration-300",
                activeTab === tab.id 
                  ? "bg-indigo-600 text-white shadow shadow-indigo-600/35" 
                  : "text-slate-400 hover:text-white hover:bg-slate-800/50"
              )}
            >
              <tab.icon size={15} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB 1: OVERVIEW COMPONENT */}
        <AnimatePresence mode="wait">
          {activeTab === "overview" && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              {/* Recruiter Meta banner plate */}
              <div className="bg-[#090d1a]/50 border border-[#1e293b]/60 rounded-2xl p-5 flex flex-wrap gap-4 items-center justify-between">
                <div className="flex flex-wrap gap-4 items-center">
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-[#111728]/70 rounded-xl border border-slate-800/60 text-xs">
                    <User className="text-indigo-400" size={13} />
                    <span className="text-slate-400 font-bold">Mail:</span>
                    <span className="font-mono text-indigo-300">yerlasumanth16@gmail.com</span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-[#111728]/70 rounded-xl border border-slate-800/60 text-xs">
                    <Building className="text-indigo-400" size={13} />
                    <span className="text-slate-400 font-bold">Target:</span>
                    <span className="text-slate-200 font-medium">{data.company}</span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-[#111728]/70 rounded-xl border border-slate-800/60 text-xs">
                    <Clock className="text-indigo-400" size={13} />
                    <span className="text-slate-400 font-bold">Duration:</span>
                    <span className="text-slate-200 font-mono">45 mins</span>
                  </div>
                </div>
                <div className="text-[10px] font-mono text-slate-500 uppercase">
                  Session ID: <span className="text-indigo-400/80">9c1-448e-883a-07809a4b</span>
                </div>
              </div>

              {/* Master Scoreboard Grid - Match Uploaded Reference Image exactly */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                
                {/* OVERALL SCORE PANEL (1/3 width = 4 columns) */}
                <div className="lg:col-span-5 bg-[#090d1a] border border-[#1e293b]/50 p-7 rounded-2xl flex flex-col items-center justify-between space-y-6 shadow-xl relative overflow-hidden">
                  <div className="w-full text-left">
                    <h3 className="text-[10px] font-black tracking-widest text-slate-500 uppercase font-sans">
                      OVERALL SCORE
                    </h3>
                  </div>

                  <div className="relative w-40 h-40 flex items-center justify-center">
                    {/* SVG Radial progress with neon color drop glow */}
                    <svg className="w-full h-full transform -rotate-90">
                      <circle
                        cx="80"
                        cy="80"
                        r="66"
                        stroke="#111625"
                        strokeWidth="10"
                        fill="transparent"
                      />
                      <motion.circle
                        initial={{ strokeDashoffset: 414 }}
                        animate={{ strokeDashoffset: 414 - (414 * data.score) / 100 }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        cx="80"
                        cy="80"
                        r="66"
                        stroke="#818cf8"
                        strokeWidth="10"
                        fill="transparent"
                        strokeDasharray="414"
                        strokeLinecap="round"
                        style={{ filter: "drop-shadow(0px 0px 8px rgba(129, 140, 248, 0.45))" }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-5xl font-black text-white leading-none font-sans tracking-tight">{data.score}</span>
                      <span className="text-slate-500 font-bold text-[10px] uppercase tracking-wider mt-1.5">/100</span>
                    </div>
                  </div>

                  <div className="flex flex-col items-center gap-3 w-full">
                    {/* Borderline badge with yellow font & glowing borders */}
                    <div className="px-3.5 py-1 bg-[#1e1912] border border-amber-500/20 text-amber-500 text-[10px] font-black rounded uppercase tracking-wider shadow-md">
                      Borderline ★★★
                    </div>
                    
                    <div className="text-center mt-1">
                      <p className="text-xs text-slate-300 font-medium leading-relaxed font-sans">
                        Top 42% of SDE-2 candidates
                      </p>
                      <p className="text-[11px] text-[#818cf8] font-medium leading-relaxed font-sans mt-0.5">
                        78% ready for {data.company} level
                      </p>
                    </div>
                  </div>
                </div>

                {/* DIMENSION BREAKDOWN PANEL (2/3 width = 7 columns) */}
                <div className="lg:col-span-7 bg-[#090d1a] border border-[#1e293b]/50 p-7 rounded-2xl flex flex-col justify-between shadow-xl">
                  <div className="text-left pb-3 border-b border-[#1e293b]/40">
                    <h3 className="text-[10px] font-black tracking-widest text-slate-500 uppercase font-sans">
                      DIMENSION BREAKDOWN
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-1 gap-y-3.5 pt-4">
                    {[
                      { name: "Problem Understanding", score: 7, color: "bg-indigo-505" },
                      { name: "Approach & Strategy", score: 5, color: "bg-amber-500" },
                      { name: "Code Correctness", score: 8, color: "bg-emerald-400" },
                      { name: "Code Quality", score: 7, color: "bg-indigo-505" },
                      { name: "Complexity Analysis", score: 4, color: "bg-amber-500" },
                      { name: "Communication", score: 8, color: "bg-emerald-400" },
                      { name: "Edge Case Awareness", score: 3, color: "bg-rose-500" },
                      { name: "Pressure Resilience", score: 6, color: "bg-indigo-505" },
                    ].map((metric, idx) => (
                      <div key={idx} className="flex items-center justify-between gap-4 text-xs font-sans">
                        <span className="text-slate-300 font-medium w-40 shrink-0 text-left">{metric.name}</span>
                        
                        <div className="h-1.5 bg-[#111625] rounded-full overflow-hidden flex-1 max-w-full">
                          <div 
                            className={cn("h-full rounded-full transition-all duration-1000", 
                              metric.color === "bg-indigo-505" ? "bg-indigo-500/80" : 
                              metric.color === "bg-emerald-400" ? "bg-emerald-400" :
                              metric.color === "bg-rose-500" ? "bg-rose-500" : "bg-amber-500"
                            )}
                            style={{ width: `${metric.score * 10}%` }}
                          />
                        </div>

                        <span className="font-mono font-bold text-slate-300 w-10 text-right">{metric.score}/10</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* SESSION TIMELINE - Beautifully customized matching screenshot with controls */}
              <div className="bg-[#090d1a] border border-[#1e293b]/50 p-6 rounded-2xl shadow-xl space-y-5">
                <div className="text-left">
                  <h3 className="text-[10px] font-black tracking-widest text-slate-500 uppercase font-sans">
                    SESSION TIMELINE
                  </h3>
                </div>

                <div className="relative pt-2 pb-2">
                  <div className="flex items-center justify-between gap-4 relative overflow-x-auto pb-4 scrollbar-none" id="timeline-scroll-container">
                    {/* Progress Line back */}
                    <div className="absolute top-[18px] left-8 right-8 h-[2px] bg-slate-800/50" />

                    {[
                      { label: "Q1 Start", time: "00:00", pointColor: "bg-indigo-500" },
                      { label: "Stuck", time: "04:20", pointColor: "bg-rose-500" },
                      { label: "L1 Hint", time: "07:15", pointColor: "bg-amber-500" },
                      { label: "Approach", time: "09:30", pointColor: "bg-emerald-400" },
                      { label: "Submitted", time: "18:42", pointColor: "bg-indigo-500" },
                      { label: "Q2 Start", time: "23:15", pointColor: "bg-indigo-500" },
                      { label: "Q2 Stuck", time: "30:45", pointColor: "bg-rose-500" },
                    ].map((step, idx) => (
                      <div key={idx} className="flex flex-col items-center text-center space-y-2 relative z-10 w-24 shrink-0">
                        {/* Circle marker */}
                        <div className={cn("w-3.5 h-3.5 rounded-full border-4 border-[#090d1a] flex items-center justify-center shadow-md", step.pointColor)} />
                        
                        {/* Labels stack */}
                        <div className="space-y-0.5">
                          <p className="text-white font-bold text-[11px] leading-tight uppercase tracking-tight whitespace-nowrap">{step.label}</p>
                          <p className="text-slate-500 font-mono text-[9px]">{step.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Carousel navigation controls track overlay inside the track back */}
                  <div className="mt-4 flex items-center bg-[#070a13] p-1.5 rounded-xl border border-slate-800/80 justify-between max-w-full">
                    <button 
                      onClick={() => {
                        const container = document.getElementById("timeline-scroll-container");
                        if (container) container.scrollBy({ left: -180, behavior: 'smooth' });
                      }}
                      className="p-1 px-3 text-slate-500 hover:text-white transition-colors text-xs font-black cursor-pointer"
                    >
                      ◀
                    </button>
                    <div className="h-1 bg-[#1e293b] rounded-full flex-1 mx-4 max-w-md relative overflow-hidden">
                      <div className="h-full bg-slate-600 rounded-full w-2/3" />
                    </div>
                    <button 
                      onClick={() => {
                        const container = document.getElementById("timeline-scroll-container");
                        if (container) container.scrollBy({ left: 180, behavior: 'smooth' });
                      }}
                      className="p-1 px-3 text-slate-500 hover:text-white transition-colors text-xs font-black cursor-pointer"
                    >
                      ▶
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 2: CONCEPTS MASTERY COMPONENT */}
          {activeTab === "concepts" && (
            <motion.div
              key="concepts"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="space-y-8"
            >
              {/* Concept Node Graph representation */}
              <div className="bg-slate-950/40 border border-slate-800 p-8 rounded-3xl space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <span className="p-1.5 bg-indigo-500/10 text-indigo-400 rounded-lg">🧠</span>
                    Strategic Concept Mastery Grid Map
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed uppercase tracking-wider">
                    Click any node bubble to explore detailed historic analysis and study suggestions.
                  </p>
                </div>

                <div className="p-6 bg-slate-950 rounded-2xl border border-slate-800 flex flex-col items-center justify-center relative min-h-[300px]">
                  {/* SVG dashed backgrounds for connected items */}
                  <svg className="absolute inset-0 w-full h-full pointer-events-none stroke-current text-slate-800/50 stroke-1 stroke-dasharray-[4,4] hidden md:block">
                    <line x1="15%" y1="50%" x2="45%" y2="50%" />
                    <line x1="45%" y1="50%" x2="75%" y2="50%" />
                    <line x1="15%" y1="50%" x2="30%" y2="20%" />
                    <line x1="45%" y1="50%" x2="60%" y2="80%" />
                  </svg>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full relative z-10">
                    {data.conceptWeaknessMap.concepts.map((concept) => (
                      <button
                        key={concept.id}
                        onClick={() => setSelectedConcept(concept.id)}
                        className={cn(
                          "p-4 rounded-2xl border transition-all text-left space-y-3 cursor-pointer group active:scale-95",
                          selectedConcept === concept.id
                            ? "bg-indigo-600/15 border-indigo-500 ring-2 ring-indigo-500/25"
                            : concept.mastery === "STRONG"
                            ? "bg-slate-900 border-slate-800 hover:border-emerald-500/40"
                            : concept.mastery === "PARTIAL"
                            ? "bg-slate-900 border-slate-800 hover:border-amber-500/40"
                            : "bg-slate-900 border-slate-800 hover:border-rose-500/40"
                        )}
                      >
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider font-mono">{concept.category}</span>
                          <span className={cn(
                            "w-2.5 h-2.5 rounded-full",
                            concept.mastery === "STRONG" && "bg-emerald-500 block-glow",
                            concept.mastery === "PARTIAL" && "bg-amber-500",
                            concept.mastery === "WEAK" && "bg-rose-500 animate-pulse"
                          )} />
                        </div>
                        <div>
                          <p className="text-white font-extrabold text-sm group-hover:text-indigo-300 transition-colors uppercase">{concept.name}</p>
                          <div className="flex justify-between items-center pt-2">
                            <span className="text-[10px] text-slate-500 uppercase">{concept.mastery}</span>
                            <span className="text-xs font-mono font-black text-slate-300">{concept.score}%</span>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Detailed repair card segment */}
              {selectedConcept ? (
                <div className="bg-slate-950/40 border border-indigo-900/40 p-8 rounded-3xl space-y-4">
                  <div className="flex justify-between items-center pb-2 border-b border-indigo-950/30">
                    <h4 className="text-sm font-black text-indigo-400 uppercase tracking-widest flex items-center gap-1.5">
                      <span>🎯</span> Selected Node Details Analysis
                    </h4>
                    <button
                      onClick={() => setSelectedConcept(null)}
                      className="text-xs text-slate-400 hover:text-white underline font-semibold"
                    >
                      Clear Selection
                    </button>
                  </div>
                  {(() => {
                    const cnc = data.conceptWeaknessMap.concepts.find(c => c.id === selectedConcept);
                    const isWeak = cnc?.mastery === "WEAK";
                    const isPartial = cnc?.mastery === "PARTIAL";

                    if (isWeak) {
                      const wk = data.conceptWeaknessMap.weakDetails[0];
                      return (
                        <div className="space-y-4 text-xs leading-relaxed text-slate-300">
                          <h4 className="text-lg font-extrabold text-white uppercase">{cnc?.name} (WEAK RATING)</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                            <div>
                              <p className="text-[10px] font-bold text-rose-400 uppercase tracking-widest">Exact Gaps In Simple Words:</p>
                              <p className="mt-1 font-medium bg-rose-500/5 p-3 rounded border border-rose-500/10 italic text-slate-200">
                                "{wk.exactGap}"
                              </p>
                            </div>
                            <div>
                              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Panel Observation:</p>
                              <p className="mt-1 font-medium bg-slate-900 p-3 rounded">
                                {wk.whatWentWrong}
                              </p>
                            </div>
                          </div>
                          <div className="pt-2">
                            <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">3-Step Repair Protocol Roadmap:</p>
                            <div className="space-y-1.5 mt-2">
                              <p className="font-semibold text-slate-200">1. {wk.howToFixStep1}</p>
                              <p className="font-semibold text-slate-200">2. {wk.howToFixStep2}</p>
                              <p className="font-semibold text-slate-200">3. {wk.howToFixStep3}</p>
                            </div>
                          </div>
                        </div>
                      );
                    } else if (isPartial) {
                      const pt = data.conceptWeaknessMap.partialDetails[0];
                      return (
                        <div className="space-y-4 text-xs leading-relaxed text-slate-300">
                          <h4 className="text-lg font-extrabold text-white uppercase">{cnc?.name} (PARTIAL MASTERY)</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">What You Got Right:</p>
                              <p className="mt-1 font-medium bg-emerald-500/5 p-3 rounded border border-emerald-500/10">{pt.whatYouGotRight}</p>
                            </div>
                            <div>
                              <p className="text-[10px] font-bold text-rose-400 uppercase tracking-widest">Critical Boundary Gap:</p>
                              <p className="mt-1 font-medium bg-rose-500/5 p-3 rounded border border-rose-500/10">{pt.whatWasSlightlyWrong}</p>
                            </div>
                          </div>
                          <div className="pt-2">
                            <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">Rapid 1-Day Repair:</p>
                            <p className="mt-1 font-semibold text-indigo-300">{pt.fastFix}</p>
                          </div>
                        </div>
                      );
                    } else {
                      return (
                        <div className="space-y-2 text-xs leading-relaxed text-slate-300">
                          <h4 className="text-lg font-extrabold text-white uppercase">{cnc?.name} (STRONG MASTERY)</h4>
                          <p className="text-emerald-400 font-semibold uppercase tracking-wider text-[11px]">No critical vulnerabilities detected!</p>
                          <p className="mt-1">
                            Your performance on this concept demonstrated proper standard layout initialization, optimal linear search, and clean loop terminations with no assistance or hint panel prompts.
                          </p>
                        </div>
                      );
                    }
                  })()}
                </div>
              ) : (
                <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl flex items-center justify-center text-slate-500 text-xs uppercase font-extrabold tracking-widest">
                  🔴 Select a red or yellow node above to drill down into repair protocols
                </div>
              )}

              {/* CRITICAL GAPS PROTOCOL DETAIL LIST */}
              <div className="space-y-4">
                <h4 className="text-xs font-black text-rose-500 uppercase tracking-widest">🔴 RECRUITMENT WRONG SOLUTIONS AND WORKBOOKS</h4>
                {data.conceptWeaknessMap.weakDetails.map((weak, wIdx) => (
                  <div key={wIdx} className="bg-slate-950/40 border border-rose-950 p-6 rounded-3xl gap-4 flex flex-col md:flex-row justify-between text-xs leading-relaxed">
                    <div className="space-y-3.5 md:w-8/12">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-extrabold text-white uppercase">{weak.concept}</span>
                        <span className="text-[9px] bg-rose-500/20 text-rose-400 border border-rose-500/30 px-2 py-0.5 rounded uppercase font-bold tracking-wider">Priority: HIGHEST</span>
                      </div>
                      <p className="text-slate-300 font-medium">"{weak.whatWentWrong}"</p>
                      
                      <div className="p-3 bg-rose-500/5 rounded-xl border border-rose-500/10 text-rose-300">
                        <span className="text-[9.5px] font-black text-rose-400 uppercase tracking-wider block mb-1">THE PLAIN GAP STATEMENT STATEMENT:</span>
                        "{weak.exactGap}"
                      </div>
                    </div>

                    <div className="md:w-3.5/12 bg-slate-950 p-4 rounded-2xl border border-slate-800/80 flex flex-col justify-between">
                      <div>
                        <span className="text-[9px] font-mono text-slate-500 block mb-1">REPAIR PROTOCOLS</span>
                        <span className="font-extrabold text-[#6366f1] underline text-[10px] uppercase tracking-wider block">Estimated repair time: {weak.timeToFix}</span>
                      </div>
                      <div className="mt-4 space-y-1">
                        <span className="text-[9.5px] font-black text-slate-400 uppercase block">RECOMMENDED DRILLS:</span>
                        <p className="text-[10px] text-indigo-300 font-semibold">{weak.howToFixStep1}</p>
                        <p className="text-[10px] text-indigo-300 font-semibold">{weak.howToFixStep2}</p>
                        <p className="text-[10px] text-indigo-300 font-semibold">{weak.howToFixStep3}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* TAB 3: SPEECH & VOICE PATTERNS COMPONENT */}
          {activeTab === "voice" && (
            <motion.div
              key="voice"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="space-y-8"
            >
              {/* ACOUSTIC CARD BLOCKS */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                
                <div className="bg-slate-950/40 border border-slate-800 p-5 rounded-3xl space-y-2">
                  <span className="text-[10px] font-black uppercase text-slate-500 tracking-wider">Speaking Delivery Pace</span>
                  <p className="text-2xl font-black text-white">{data.speechAnalysis.pace} <span className="text-xs font-semibold text-slate-500">WPM</span></p>
                  <p className="text-[11px] text-slate-400">Target: 130-160 WPM. Flow is rapid, fluent, and highly audible.</p>
                </div>

                <div className="bg-slate-950/40 border border-slate-800 p-5 rounded-3xl space-y-2">
                  <span className="text-[10px] font-black uppercase text-slate-500 tracking-wider">Think-Aloud Traversal</span>
                  <p className="text-2xl font-black text-white">{data.speechAnalysis.thinkAloudRatio}%</p>
                  <p className="text-[11px] text-slate-400">Proportion of coding time explained aloud. Narrative is strong.</p>
                </div>

                <div className="bg-slate-950/40 border border-slate-800 p-5 rounded-3xl space-y-2">
                  <span className="text-[10px] font-black uppercase text-slate-500 tracking-wider">Technical Vocabulary</span>
                  <p className="text-2xl font-black text-indigo-400">{data.speechAnalysis.technicalVocab}/10</p>
                  <p className="text-[11px] text-slate-400">SDE identifiers used correctly. Expressed bounds clean.</p>
                </div>

                <div className="bg-slate-950/40 border border-slate-800 p-5 rounded-3xl space-y-2">
                  <span className="text-[10px] font-black uppercase text-slate-500 tracking-wider">Vocal Clarity Score</span>
                  <p className="text-2xl font-black text-emerald-400">{data.speechAnalysis.clarityScore}/10</p>
                  <p className="text-[11px] text-slate-400">Accoustics processing is clear of major background distortion.</p>
                </div>
              </div>

              {/* Speech trend filler progressions over last 10 sessions */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                <div className="bg-slate-950/40 border border-slate-800 p-6 rounded-3xl space-y-3 lg:col-span-1">
                  <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 border-b border-slate-800 pb-2">Filler Tracker Heatmap</h3>
                  <div className="w-full h-44 flex items-center justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={fillerWordData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                        <XAxis dataKey="name" tick={{ fill: "#94a3b8", fontSize: 10 }} />
                        <YAxis tick={{ fill: "#94a3b8", fontSize: 10 }} />
                        <Tooltip contentStyle={{ backgroundColor: "#0f172a", border: "1px solid #334155" }} />
                        <Bar dataKey="count" fill="#6366f1" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="bg-slate-950/40 border border-slate-800 p-6 rounded-3xl space-y-4 lg:col-span-2 flex flex-col justify-between">
                  <div className="flex justify-between items-center pb-2 border-b border-slate-800/40">
                    <span className="text-[10px] font-black uppercase tracking-widest text-[#f59e0b]">vocal remediation recommendation</span>
                    <span className="text-[9px] text-[#6366f1] font-mono leading-normal">Speech Drills</span>
                  </div>
                  
                  <div className="p-4 bg-indigo-500/5 rounded-2xl border border-indigo-500/10 flex items-start gap-3">
                    <Volume2 className="text-indigo-400 mt-1 shrink-0" size={18} />
                    <div className="text-xs leading-relaxed text-indigo-300">
                      <span className="font-extrabold uppercase tracking-wide block mb-1">Aria's Oral Delivery Recommendation:</span>
                      "{data.speechAnalysis.topImprovement}"
                    </div>
                  </div>

                  <div className="space-y-1.5 text-[11px] text-slate-400">
                    <p className="font-bold uppercase text-slate-500">How we score fillers:</p>
                    <p>
                      Basically, umm, uhh are recorded under transcript loops and aggregated. Gaps decrease benchmark scoring by -1 per 8 fillers.
                    </p>
                  </div>
                </div>
              </div>

              {/* Sample transcripts highlights list */}
              <div className="space-y-4">
                <h4 className="text-xs font-black uppercase tracking-widest text-slate-500">🎙️ TRANSCRIPT MOMENTS CLIPS ANALYSIS</h4>
                <div className="space-y-3">
                  {voiceMoments.map((vClip, vIdx) => (
                    <div key={vIdx} className="bg-slate-950/40 border border-slate-800 p-5 rounded-3xl text-xs space-y-3 leading-relaxed">
                      <div className="flex justify-between items-center text-[10px] text-slate-400">
                        <span className="font-mono font-bold text-indigo-400">TIMESTAMP: {vClip.time}m</span>
                        <span className="uppercase">{vIdx === 1 ? "✅ Strong Point" : "🔴 Filler heavy segment"}</span>
                      </div>
                      <p className="text-white italic bg-slate-950 p-3 rounded-lg border border-slate-900 font-mono">
                        "{vClip.text}"
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1.5 border-t border-slate-800/30 text-[11px]">
                        <div>
                          <span className="font-bold text-slate-300">Observation:</span>
                          <span className="text-slate-400 ml-1">{vClip.comment}</span>
                        </div>
                        <div>
                          <span className="font-bold text-indigo-400">Recommendation:</span>
                          <span className="text-indigo-300 ml-1">{vClip.suggestion}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 4: CODE QUALITY AND DIFF LAYOUT */}
          {activeTab === "code" && (
            <motion.div
              key="code"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="space-y-8"
            >
              {/* Question metadata card */}
              <div className="bg-slate-950/40 border border-slate-800 p-6 rounded-3xl flex flex-wrap gap-4 items-center justify-between">
                <div>
                  <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">ACTIVE SOLUTION REVIEW PANEL</p>
                  <h3 className="text-xl font-black text-white">{results?.currentQuestion?.leetCodeStyle?.title || "Kadane's Subarray Sweeper"}</h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs bg-slate-800 border border-slate-700 font-bold px-3 py-1 rounded">Difficulty: Medium</span>
                  <span className="text-xs bg-red-500/10 border border-red-500/20 font-bold text-rose-400 px-3 py-1 rounded">Pattern: Arrays traversal</span>
                </div>
              </div>

              {/* Speed & edge case stats panel */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                <div className="bg-slate-950/40 border border-slate-800 p-5 rounded-3xl space-y-2 text-xs">
                  <p className="text-slate-500 uppercase tracking-wider font-bold text-[10px]">Edge Cases Managed</p>
                  <ul className="space-y-1.5">
                    {data.codeAnalysis.edgeCases.map((e, idx) => (
                      <li key={idx} className="flex gap-2 items-center text-slate-300">
                        <span className="w-1 h-1 bg-amber-400 rounded-full shrink-0" />
                        {e}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-slate-950/40 border border-slate-800 p-5 rounded-3xl space-y-2 text-xs">
                  <p className="text-slate-500 uppercase tracking-wider font-bold text-[10px]">Code Smells Warnings</p>
                  <ul className="space-y-1.5">
                    {data.codeAnalysis.codeSmells.map((s, idx) => (
                      <li key={idx} className="flex gap-2 items-center text-slate-300 font-mono text-[10.5px]">
                        <span className="text-rose-500 text-xs mt-0.5">⚠️</span>
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-slate-950/40 border border-slate-800 p-5 rounded-3xl space-y-3 text-xs flex flex-col justify-between">
                  <div>
                    <p className="text-slate-500 uppercase tracking-wider font-bold text-[10px] mb-1.5">Runtime Complexity</p>
                    <p className="text-lg font-black text-stone-200">{data.codeAnalysis.complexity}</p>
                  </div>
                  <div className="bg-slate-900 border border-slate-800 p-2.5 rounded-lg text-slate-400 italic text-[11px] leading-normal font-sans">
                    Ref correctness: "{data.codeAnalysis.correctness}"
                  </div>
                </div>
              </div>

              {/* Side-by-Side Code Diff view */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs text-slate-400 font-bold uppercase tracking-wider pl-1">
                  <span>Candidate Suboptimal Solution</span>
                  <span>Optimal Traversal Reference</span>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 bg-slate-950 rounded-3xl border border-slate-800 overflow-hidden font-mono text-xs shadow-2xl relative min-h-[380px]">
                  
                  {/* Left panel code block */}
                  <div className="p-6 border-r border-slate-900 overflow-x-auto select-all leading-relaxed whitespace-pre font-medium text-slate-300">
                    <div className="absolute top-3 left-6 font-bold uppercase text-[9px] text-slate-500 bg-slate-900 border border-slate-800 px-2 py-0.5 rounded tracking-widest z-10">Candidate Solution</div>
                    <pre className="pt-4">{data.codeAnalysis.yourCodeAnnotated}</pre>
                  </div>

                  {/* Right panel code block */}
                  <div className="p-6 bg-slate-950/40 overflow-x-auto select-all leading-relaxed whitespace-pre font-medium text-indigo-300/90">
                    <div className="absolute top-3 right-6 font-bold uppercase text-[9px] text-indigo-400 bg-indigo-950/50 border border-indigo-900/40 px-2 py-0.5 rounded tracking-widest z-10">Optimal Google Solution</div>
                    <pre className="pt-4">{data.codeAnalysis.optimalCodeAnnotated}</pre>
                  </div>
                </div>
              </div>

              {/* Key Insight Box Golden banner */}
              <div className="p-5 rounded-2xl bg-amber-500/5 border border-amber-500/25 flex gap-4 items-center">
                <span className="text-2xl mt-0.5">💡</span>
                <div className="text-xs leading-relaxed text-amber-200">
                  <span className="font-extrabold uppercase tracking-wide block mb-1 font-mono text-[9px]">Aria's Algorithm Aha-Moment Summary:</span>
                  "{data.codeAnalysis.keyInsight}"
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 5: PREDICTIVE GROWTH ANALYTICS */}
          {activeTab === "growth" && (
            <motion.div
              key="growth"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="space-y-8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* HISTORIC SCORES CHART */}
                <div className="bg-slate-950/40 border border-slate-800 p-6 rounded-3xl space-y-3 lg:col-span-2">
                  <div className="flex justify-between items-center pb-2 border-b border-slate-800/40">
                    <span className="text-xs font-black uppercase tracking-wider text-slate-400">FAANG Readiness Score Progress Triggers</span>
                    <span className="text-[10px] text-indigo-400 font-mono font-bold uppercase">Mock History</span>
                  </div>
                  <div className="w-full h-56 flex items-center justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={growthTrendData} margin={{ top: 10, right: 10, left: -25, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#234" />
                        <XAxis dataKey="session" tick={{ fill: "#94a3b8", fontSize: 10 }} />
                        <YAxis tick={{ fill: "#94a3b8", fontSize: 10 }} domain={[30, 100]} />
                        <Tooltip contentStyle={{ backgroundColor: "#0f172a", border: "1px solid #334155" }} />
                        <Legend wrapperStyle={{ fontSize: 10 }} />
                        <Line type="monotone" dataKey="score" name="Your Rating" stroke="#4f46e5" strokeWidth={3} dot={{ r: 5 }} />
                        <Line type="monotone" dataKey="target" name="Google Bar (SDE-2)" stroke="#10b981" strokeWidth={2} strokeDasharray="5 5" />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* PROJECTED DATE PLATE */}
                <div className="bg-slate-950/40 border border-slate-800 p-6 rounded-3xl flex flex-col justify-between">
                  <div>
                    <span className="text-[9.5px] font-black uppercase tracking-widest text-[#10b981] bg-emerald-500/10 px-2 py-1 rounded">Readiness estimate</span>
                    <h3 className="text-xl font-extrabold text-white mt-3">Ready Timeline Projection</h3>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                      Calculated from your score progression index and hint dependencies factor across recent mock trails.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-indigo-900/35 border border-indigo-500/20">
                    <p className="text-xs font-semibold text-indigo-300 uppercase">PROJECTED MATCH DATE</p>
                    <h4 className="text-2xl font-black text-white mt-1">SDE-2 Symmetrical Bar</h4>
                    <p className="text-[11px] text-indigo-300 font-bold underline mt-1.5 uppercase font-mono">FAANG match ready: in approx 4-6 weeks</p>
                  </div>

                  <div className="text-[11px] text-slate-500 italic bg-estate p-2.5 rounded border border-slate-800">
                    Calculated assuming 3 complete targeted sliding sweeps + deep binary boundary training per week.
                  </div>
                </div>
              </div>

              {/* OVERLAPPING CONCEPTS COMPARISON RADAR */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                <div className="bg-slate-950/40 border border-slate-800 p-6 rounded-3xl space-y-3">
                  <div className="flex justify-between items-center pb-2 border-b border-slate-800/40">
                    <span className="text-xs font-black uppercase tracking-wider text-slate-400">Concept Mastery overlays chart</span>
                    <span className="text-[10px] text-teal-400 font-mono font-bold uppercase">This vs Last mock</span>
                  </div>
                  <div className="w-full h-60 flex items-center justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart cx="50%" cy="50%" outerRadius="75%" data={comparisonRadarData}>
                        <PolarGrid stroke="#334155" />
                        <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 500 }} />
                        <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#1e293b" />
                        <Tooltip contentStyle={{ backgroundColor: "#0f172a", border: "1px solid #334155" }} />
                        <Legend wrapperStyle={{ fontSize: 10 }} />
                        <Radar name="30 Days Ago" dataKey="30 Days Ago" stroke="#e11d48" fill="#e11d48" fillOpacity={0.1} />
                        <Radar name="This Session" dataKey="This Session" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.25} />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* ML observations checklists info */}
                <div className="bg-slate-950/40 border border-slate-800 p-8 rounded-3xl space-y-6">
                  <h3 className="text-lg font-extrabold text-white uppercase tracking-wider border-b border-slate-800 pb-3">ARIA'S COOPERATOR OBSERVATIONS (ML-POWERED)</h3>
                  
                  <div className="space-y-4">
                    <div className="bg-slate-900 border border-slate-850 p-4 rounded-2xl space-y-1.5 text-xs">
                      <span className="font-extrabold text-indigo-400 uppercase tracking-widest block text-[9.5px]">OBSERVATION 1 · PATTERN RETRIEVAL BIND</span>
                      <p className="text-slate-300 leading-relaxed leading-normal">
                        Your logical thinking checks out solid when you write loops slowly, but you take 8 minutes for a 4-minute array sweep pattern when under active testing limits. Pattern recognition is the block—train daily flashcards on common templates.
                      </p>
                    </div>

                    <div className="bg-slate-900 border border-slate-850 p-4 rounded-2xl space-y-1.5 text-xs">
                      <span className="font-extrabold text-indigo-400 uppercase tracking-widest block text-[9.5px]">OBSERVATION 2 · NIGHT END STAMINA FLICKER</span>
                      <p className="text-slate-305 leading-relaxed leading-normal">
                        Your score dips by a relative 20% on conceptual sections when exams occur at night compared to morning trials. Your morning averages hover near 76. Shift your live SDE panels before 2:00 PM for maximum clarity.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 6: POST-REPORT AI CHAT CLAUD PANEL IN right/bottom */}
          {activeTab === "chat" && (
            <motion.div
              key="chat"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="bg-slate-950/40 rounded-3xl border border-slate-800 overflow-hidden flex flex-col min-h-[500px]"
            >
              {/* Chat sub header */}
              <div className="p-5 border-b border-slate-800 bg-slate-950/80 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-indigo-600/15 text-indigo-400 rounded-xl flex items-center justify-center font-extrabold text-sm border border-indigo-500/20">
                    A
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
                      ARIA Report Coach (AI Panelist)
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    </h3>
                    <p className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">GPT-4.5 Conversational Tutor Engine</p>
                  </div>
                </div>
                <div className="text-[10.5px] font-mono text-slate-500">
                  Fully context-aware of your submitted code and transcript
                </div>
              </div>

              {/* Chat timeline dialog scroll area */}
              <div className="flex-1 p-6 overflow-y-auto space-y-4 max-h-[350px] scrollbar-thin scrollbar-thumb-slate-800">
                {chatMessages.map((msg, index) => (
                  <div
                    key={index}
                    className={cn(
                      "flex gap-3 max-w-3/4 text-xs leading-relaxed transition-all",
                      msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                    )}
                  >
                    {/* Tiny avatar circle */}
                    <div className={cn(
                      "w-7 h-7 rounded-lg flex items-center justify-center font-black shrink-0 text-[10px]",
                      msg.role === "user" ? "bg-indigo-600 text-white" : "bg-slate-800 text-indigo-400 border border-slate-700"
                    )}>
                      {msg.role === "user" ? "SY" : "AR"}
                    </div>
                    {/* Content message block */}
                    <div className={cn(
                      "p-4 rounded-2xl font-medium",
                      msg.role === "user" 
                        ? "bg-indigo-600 text-white rounded-tr-xs shadow shadow-indigo-600/10 font-sans" 
                        : "bg-slate-900 text-slate-300 rounded-tl-xs border border-slate-800/80"
                    )}>
                      <div className="markdown-body">
                        <ReactMarkdown>{msg.text}</ReactMarkdown>
                      </div>
                    </div>
                  </div>
                ))}
                {isSending && (
                  <div className="flex gap-3 mr-auto items-center text-xs text-slate-500 font-mono">
                    <Loader2 className="animate-spin text-indigo-400" size={14} />
                    ARIA is reviewing your submitted code structures...
                  </div>
                )}
                <div ref={scrollRef} />
              </div>

              {/* Quick suggestions chips */}
              <div className="p-4 border-t border-slate-850 bg-slate-950/20 flex flex-wrap gap-2">
                {[
                  { q: "Why did I fail sliding window?", label: "Why Sliding Window Failed?" },
                  { q: "Would I pass a real Google interview?", label: "Real Google Panel Odds?" },
                  { q: "Give me a detailed study template", label: "7-Day Recovery Checklist" },
                  { q: "How does my complexity compare to optimal?", label: "Time Complexity Compare" }
                ].map((sug, sIdx) => (
                  <button
                    key={sIdx}
                    onClick={() => handleSendMessage(sug.q)}
                    disabled={isSending}
                    className="text-[10px] font-bold uppercase tracking-wider bg-slate-900 hover:bg-slate-800 active:scale-95 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-indigo-400 px-3 py-1.5 rounded-lg transition-all"
                  >
                    {sug.label}
                  </button>
                ))}
              </div>

              {/* Input text box bar */}
              <div className="p-4 border-t border-slate-850 bg-slate-950/80 flex gap-3">
                <input
                  type="text"
                  placeholder="Ask ARIA about your complexity bounds, how to refactor your code, or a recovery SDE plan..."
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSendMessage(userInput)}
                  disabled={isSending}
                  className="flex-1 bg-slate-900 border border-slate-800 focus:border-indigo-500 rounded-xl px-4 py-3 text-xs text-white focus:outline-none transition-colors disabled:opacity-50"
                />
                <button
                  onClick={() => handleSendMessage(userInput)}
                  disabled={isSending || !userInput.trim()}
                  className="px-5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-800 text-white rounded-xl transition-all cursor-pointer flex items-center justify-center active:scale-95 text-xs font-bold gap-1.5"
                >
                  <Send size={13} />
                  Send
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
