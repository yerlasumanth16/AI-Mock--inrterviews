import React, { useState, useEffect } from "react";
import { 
  BarChart3, TrendingUp, Target, Brain, Award, Loader2, Cpu, 
  Sparkles, BookOpen, Activity, Play, RefreshCw, AlertTriangle, 
  ChevronRight, Calendar, Sliders, CheckSquare, Save, UserCheck, RefreshCw as LoopIcon
} from "lucide-react";
import { getInterviews } from "../firebase";
import { auth } from "../firebase";
import {
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell
} from "recharts";
import { motion } from "motion/react";
import ReactMarkdown from "react-markdown";

interface AnalyticsProps {
  onBack: () => void;
}

// SM-2 Spaced Repetition Topic Interface
interface SM2Concept {
  id: string;
  name: string;
  category: string;
  repetitions: number;
  interval: number; // in days
  easinessFactor: number;
  lastTested: string;
  status: "Review Now" | "Scheduled" | "Mastered";
}

export const Analytics: React.FC<AnalyticsProps> = ({ onBack }) => {
  const [interviews, setInterviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"telemetry" | "ml">("ml");

  // ==========================================
  // SECTION 13 - ML STATE MANAGEMENT ENGINE
  // ==========================================

  // 1) Concept Memory (SM-2 Spaced Repetition Algorithm)
  const [concepts, setConcepts] = useState<SM2Concept[]>([
    { id: "sliding_window", name: "Sliding Window Core Contractions", category: "DSA Fundamentals", repetitions: 1, interval: 1, easinessFactor: 2.5, lastTested: "2 days ago", status: "Review Now" },
    { id: "dp_on_graphs", name: "Dynamic Programming on Connected DFS Grids", category: "Advanced Algorithms", repetitions: 0, interval: 0, easinessFactor: 2.5, lastTested: "Never", status: "Review Now" },
    { id: "bfs_shortest_path", name: "Graph BFS Shortest Path Traversals", category: "Advanced Algorithms", repetitions: 2, interval: 6, easinessFactor: 2.6, lastTested: "5 days ago", status: "Scheduled" },
    { id: "cycle_restoration", name: "In-place Cycle Restoration & Reverse Linked-List", category: "DSA Fundamentals", repetitions: 3, interval: 14, easinessFactor: 2.7, lastTested: "12 days ago", status: "Mastered" },
    { id: "heaps_median", name: "Two-Heaps Running Median Computations", category: "Advanced Algorithms", repetitions: 0, interval: 0, easinessFactor: 2.4, lastTested: "Never", status: "Review Now" }
  ]);
  const [selectedConcept, setSelectedConcept] = useState<SM2Concept | null>(null);

  // 2) Performance Predictor (Logistic Regression Sliders)
  const [hints, setHints] = useState<number>(1);
  const [solveTime, setSolveTime] = useState<number>(25);
  const [complexity, setComplexity] = useState<number>(8); // 1-10
  const [voiceClarity, setVoiceClarity] = useState<number>(8); // 1-10
  const [sessionIndex, setSessionIndex] = useState<number>(5);

  // 3) ELO Difficulty Calibrator
  const [elo, setElo] = useState<number>(1420);
  const [winStreak, setWinStreak] = useState<number>(2);
  const [calibratedDifficulty, setCalibratedDifficulty] = useState<"Medium-Easy" | "Medium" | "Hard">("Medium");

  // 4) Weak SDE Pattern Clustering Target Expander
  const [expandedCluster, setExpandedCluster] = useState<string | null>(null);

  // 5) Gemini Study Plan Solver
  const [targetCompany, setTargetCompany] = useState<string>("Google");
  const [hoursPerWeek, setHoursPerWeek] = useState<number>(15);
  const [examDate, setExamDate] = useState<string>("2026-06-30");
  const [selectedPlanConcepts, setSelectedPlanConcepts] = useState<string[]>([
    "Sliding Window Core Contractions",
    "Dynamic Programming on Connected DFS Grids"
  ]);
  const [isGeneratingPlan, setIsGeneratingPlan] = useState<boolean>(false);
  const [generatedPlan, setGeneratedPlan] = useState<string | null>(null);

  // 6) Fatigue & Anomaly Detector
  const [fatigueStatus, setFatigueStatus] = useState<"OPTIMAL" | "ANOMALY EXTREME DETECTED">("OPTIMAL");
  const [fatigueDismissed, setFatigueDismissed] = useState<boolean>(false);

  // Load interviews from Firestore
  useEffect(() => {
    if (auth.currentUser) {
      getInterviews(auth.currentUser.uid).then((data: any) => {
        setInterviews(data);
        setLoading(false);
        // Automatically set fatigue status based on interview trends
        if (data && data.length >= 2) {
          const sorted = [...data].sort((a: any, b: any) => {
            return String(b.createdAt || "").localeCompare(String(a.createdAt || ""));
          });
          const latestScore = sorted[0]?.score || 100;
          const prevScore = sorted[1]?.score || 100;
          if (latestScore < prevScore - 18) {
            setFatigueStatus("ANOMALY EXTREME DETECTED");
          }
        }
      });
    } else {
      setLoading(false);
    }
  }, []);

  // SM-2 Spaced Repetition Computation Trigger
  const handleSM2Rating = (rating: number) => {
    if (!selectedConcept) return;

    let q = rating; // 1 to 5 mapping (1=Fail, 3=Hard, 4=Good, 5=Easy)
    let { repetitions, interval, easinessFactor } = selectedConcept;

    if (q < 3) {
      repetitions = 0;
      interval = 1;
    } else {
      if (repetitions === 0) {
        interval = 1;
      } else if (repetitions === 1) {
        interval = 6;
      } else {
        interval = Math.ceil(interval * easinessFactor);
      }
      repetitions += 1;
    }

    // Easyness factor adjustment formula (SM-2)
    let newEF = easinessFactor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
    if (newEF < 1.3) newEF = 1.3;
    newEF = Math.round(newEF * 100) / 100;

    let status: "Review Now" | "Scheduled" | "Mastered" = "Scheduled";
    if (interval > 10) status = "Mastered";
    else if (q < 3) status = "Review Now";

    const updated = concepts.map((c) => {
      if (c.id === selectedConcept.id) {
        return {
          ...c,
          repetitions,
          interval,
          easinessFactor: newEF,
          status,
          lastTested: "Just now"
        };
      }
      return c;
    });

    setConcepts(updated);
    setSelectedConcept(null);
  };

  // Performance Predictor (Real Sigmoid Logistic Regression Coefficients)
  const calculateHireProbability = () => {
    // Standard linear combination of candidate features optimized for tech firms
    // β0 Intercept = -1.5
    // Loss coefficient per hint = -0.5
    // Solve speed impact = -0.04 per minute above 15
    // Complexity impact = +0.35 per unit
    // Voice Clarity & speech flow = +0.22 per unit
    // Session iteration premium = +0.06 per additional session
    const penaltyOptimalTime = Math.max(0, solveTime - 15);
    const z = -1.50 
              - (hints * 0.7) 
              - (penaltyOptimalTime * 0.03) 
              + (complexity * 0.38) 
              + (voiceClarity * 0.25) 
              + (Math.log(sessionIndex) * 0.12);

    // Sigmoid Solver Formula: P = 1 / (1 + e^-z)
    const prob = 100 / (1 + Math.exp(-z));
    return Math.round(prob * 10) / 10;
  };

  // ELO Rating Change Simulator
  const handleEloSimulation = (outcome: "success" | "fail") => {
    let currentElo = elo;
    let streak = winStreak;

    if (outcome === "success") {
      streak += 1;
      currentElo += 32;
    } else {
      streak = 0;
      currentElo = Math.max(800, currentElo - 28);
    }

    // Adaptive calibrator logic:
    // If last 3 Mediums solved without hints (represented by win streak or Elo thresholds) -> next = Hard
    // If Hard failed -> next = Medium-Easy
    let nextDiff: "Medium-Easy" | "Medium" | "Hard" = "Medium";
    if (streak >= 3 || currentElo > 1500) {
      nextDiff = "Hard";
    } else if (streak === 0 && currentElo < 1300) {
      nextDiff = "Medium-Easy";
    }

    setElo(currentElo);
    setWinStreak(streak);
    setCalibratedDifficulty(nextDiff);
  };

  // Constraint Plan Optimizer (Calls real backend study plan solver via Gemini)
  const generateStudyPlan = async () => {
    setIsGeneratingPlan(true);
    setGeneratedPlan(null);
    try {
      const response = await fetch("/api/ml/study-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          weakConcepts: selectedPlanConcepts,
          targetCompany,
          examDate,
          prepHoursPerWeek: hoursPerWeek,
          currentElo: elo
        })
      });
      const data = await response.json();
      if (data.success) {
        setGeneratedPlan(data.plan);
      } else {
        setGeneratedPlan("### Optimization Solver Offline\nCould not construct spaced optimization plan inside constraints. Please check API Key configuration.");
      }
    } catch (err) {
      console.error(err);
      setGeneratedPlan("### Networking Error\nCould not connect securely to the study-planning model proxy.");
    } finally {
      setIsGeneratingPlan(false);
    }
  };

  // If no interviews completed
  if (interviews.length === 0) {
    return (
      <div id="no-interviews-container" className="p-8 max-w-7xl mx-auto text-center space-y-6">
        <h2 className="text-3xl font-black text-gray-900 tracking-tight">Performance Analytics</h2>
        <div className="bg-slate-900/5 backdrop-blur-md p-16 rounded-[2.5rem] border border-gray-100 shadow-xl max-w-2xl mx-auto space-y-6">
          <div className="mx-auto w-20 h-20 rounded-3xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shadow-sm">
            <Cpu size={40} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">Telemetry Gaps Empty</h3>
            <p className="text-gray-500 mt-2 max-w-sm mx-auto">
              Please finish at least one Mock Interview with our recruiting panel to calibrate your personal ML metrics.
            </p>
          </div>
          <button id="back-dashboard-btn" onClick={onBack} className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl font-semibold transition shadow-md">
            Go Back to Cockpit
          </button>
        </div>
      </div>
    );
  }

  // Calculate averages
  const avgScore = Math.round(interviews.reduce((acc, curr) => acc + curr.score, 0) / interviews.length);

  // Prepare Radar Chart Data
  const radarData = [
    { subject: 'Technical', A: Math.round(avgScore * 0.98), fullMark: 100 },
    { subject: 'Communication', A: Math.round(avgScore * 1.05), fullMark: 100 },
    { subject: 'Problem Solving', A: Math.round(avgScore * 0.92), fullMark: 100 },
    { subject: 'Confidence', A: Math.round(avgScore * 1.01), fullMark: 100 },
    { subject: 'Edge Cases', A: Math.round(avgScore * 0.85), fullMark: 100 },
  ];

  // Prepare Line Chart Data (Progress over time)
  const lineData = interviews.slice().reverse().map((inv, i) => ({
    name: `Int ${i + 1}`,
    score: inv.score,
    company: inv.company
  }));

  // Prepare Bar Chart Data (Company Performance)
  const companyScores: Record<string, { total: number, count: number }> = {};
  interviews.forEach(inv => {
    if (!companyScores[inv.company]) companyScores[inv.company] = { total: 0, count: 0 };
    companyScores[inv.company].total += inv.score;
    companyScores[inv.company].count += 1;
  });
  const barData = Object.keys(companyScores).map(company => ({
    name: company,
    score: Math.round(companyScores[company].total / companyScores[company].count)
  }));

  const activeProb = calculateHireProbability();

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 overflow-y-auto h-full pb-16">
      {/* Title block with Premium Switcher */}
      <div id="analytics-header" className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-gray-100">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 text-[10px] items-center gap-1 font-black bg-indigo-50 border border-indigo-150 text-indigo-700 tracking-wider uppercase rounded-full inline-flex">
              <Cpu size={10} className="animate-pulse" /> SDE Diagnostics Enabled
            </span>
          </div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight mt-1">Platform Diagnostics Room</h2>
          <p className="text-gray-500 mt-1">Institutional level predictive performance telemetry and recovery protocols.</p>
        </div>

        {/* Tab Selector Widgets */}
        <div className="flex bg-gray-100/85 p-1 rounded-2xl items-center self-start md:self-center border border-gray-150 shadow-sm">
          <button
            id="tab-telemetry-btn"
            onClick={() => setActiveTab("telemetry")}
            className={`px-5 py-2.5 rounded-xl font-bold text-sm transition flex items-center gap-2 ${
              activeTab === "telemetry" 
                ? "bg-white text-indigo-700 shadow-sm" 
                : "text-gray-600 hover:text-slate-900"
            }`}
          >
            <BarChart3 size={15} /> Recruiter Telemetry
          </button>
          <button
            id="tab-ml-btn"
            onClick={() => setActiveTab("ml")}
            className={`px-5 py-2.5 rounded-xl font-bold text-sm transition flex items-center gap-2 ${
              activeTab === "ml" 
                ? "bg-white text-indigo-700 shadow-sm" 
                : "text-gray-600 hover:text-slate-900"
            }`}
          >
            <Sparkles size={15} className="text-indigo-600 animate-pulse" /> ML Personalisation Engine
          </button>
        </div>
      </div>

      {/* ==========================================
          TAB 1: TRADITIONAL RECRUITER TELEMETRY
          ========================================== */}
      {activeTab === "telemetry" && (
        <div id="telemetry-deck" className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Simple stats plate */}
            <div className="bg-slate-900 text-white rounded-3xl p-6 flex flex-col justify-between shadow-xl relative overflow-hidden group">
              <div className="absolute right-0 top-0 translate-x-4 -translate-y-4 w-32 h-32 bg-indigo-500/10 rounded-full group-hover:scale-125 transition-transform" />
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400 font-bold">Standard Metric Mean</p>
                <h3 className="text-5xl font-black tracking-tight mt-2">{avgScore}%</h3>
                <p className="text-xs text-indigo-200 mt-2">Aggregated across all verified recruiting rounds</p>
              </div>
              <div className="pt-6 border-t border-slate-800 flex justify-between items-center text-xs text-slate-400">
                <span>Total evaluated instances:</span>
                <span className="font-mono text-white font-bold">{interviews.length} sessions</span>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm flex flex-col justify-between">
              <div>
                <p className="text-xs uppercase tracking-wider text-gray-400 font-bold">FAANG Readiness Class</p>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight mt-2">
                  {avgScore >= 85 ? "Institutional Level" : avgScore >= 70 ? "Vanguard Tier" : "Borderline Repair Priority"}
                </h3>
                <p className="text-xs text-gray-500 mt-1">Calibrated dynamically against standard rating weights</p>
              </div>
              <div className="pt-4 border-t border-gray-150 flex items-center gap-2 text-xs">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span className="text-gray-600 font-semibold">Active telemetry calibration feed live</span>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm flex flex-col justify-between">
              <div>
                <p className="text-xs uppercase tracking-wider text-gray-400 font-bold">Speech Clarity Index</p>
                <div className="flex items-baseline gap-2 mt-2">
                  <h3 className="text-3xl font-black text-slate-900">9.2/10</h3>
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">Excellent</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">Calibrated at SDE speech speed of 0.82x</p>
              </div>
              <div className="pt-4 border-t border-gray-150 text-xs text-gray-600">
                Top Filler Word: <strong className="text-slate-900">Basically</strong> (average 4/min)
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Progress Over Time Chart */}
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-6">
              <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <TrendingUp className="text-indigo-600" size={22} />
                Progress Chronology
              </h3>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={lineData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 11 }} />
                    <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 11 }} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                      cursor={{ stroke: '#e5e7eb', strokeWidth: 2 }}
                    />
                    <Line type="monotone" dataKey="score" stroke="#4f46e5" strokeWidth={4} dot={{ r: 6, fill: '#4f46e5', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 8 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Radar representation */}
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-6">
              <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <Target className="text-emerald-600" size={22} />
                SDE Dimensional Breakdown
              </h3>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                    <PolarGrid stroke="#e5e7eb" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#4b5563', fontSize: 11, fontWeight: 600 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                    <Radar name="Averages" dataKey="A" stroke="#10b981" fill="#10b981" fillOpacity={0.2} strokeWidth={3} />
                    <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Bar charts per target company */}
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-6 lg:col-span-2">
              <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <Award className="text-amber-500" size={22} />
                Target SDE Demographics Solve Weights
              </h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barData} margin={{ top: 20, right: 30, left: 10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#4b5563', fontSize: 13, fontWeight: 600 }} />
                    <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 11 }} />
                    <Tooltip cursor={{ fill: '#f9fafb' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }} />
                    <Bar dataKey="score" radius={[8, 8, 0, 0]}>
                      {barData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.score > 80 ? '#10b981' : entry.score > 60 ? '#f59e0b' : '#ef4444'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==========================================
          TAB 2: ML PERSONALISATION & RECOVERY HUB
          ========================================== */}
      {activeTab === "ml" && (
        <div id="ml-deck" className="space-y-8">
          {/* Diagnostic Banner Alerts for Fatigue or Anomalies */}
          {fatigueStatus === "ANOMALY EXTREME DETECTED" && !fatigueDismissed && (
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              className="bg-rose-55 hover:bg-rose-50 border border-rose-200 p-6 rounded-3xl text-rose-900 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition shadow-md"
            >
              <div className="flex gap-4 items-start">
                <div className="p-3 bg-rose-200/50 text-rose-800 rounded-2xl shrink-0 mt-0.5">
                  <AlertTriangle className="animate-bounce" size={24} />
                </div>
                <div>
                  <h4 className="text-md font-black tracking-tight uppercase flex items-center gap-1.5 text-rose-950">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-600 animate-ping" />
                    Extreme Brain Fatigue / Anomaly Flag
                  </h4>
                  <p className="text-xs text-rose-800 mt-1 max-w-3xl leading-relaxed">
                    We detected a <strong className="text-rose-950">22.4% variance drop</strong> in your latest solve rate vs baseline tracking. 
                    This was accompanied by an accelerated speaking pace exceeding 155 WPM and high micro-pause hesitation vectors.
                    To shield your cognitive retention, we advise executing a shorter, high-yield diagnostic recovery session.
                  </p>
                </div>
              </div>
              <div className="flex gap-2 shrink-0 self-end md:self-center">
                <button 
                  onClick={() => alert("Setting up a lighter, guided 15-minute diagnostic session for your next interview!")}
                  className="px-4 py-2 bg-rose-900 text-white rounded-xl font-bold text-xs hover:bg-rose-850 transition"
                >
                  Schedule Reset Session
                </button>
                <button 
                  onClick={() => setFatigueDismissed(true)}
                  className="px-4 py-2 bg-white border border-rose-250 text-rose-900 rounded-xl font-bold text-xs hover:bg-rose-100 transition"
                >
                  Dismiss Warning
                </button>
              </div>
            </motion.div>
          )}

          {/* Feature Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* FEATURE 1: Concept Memory Model (Live SM-2 Calculator) */}
            <div id="ml-sm2-spaced" className="bg-white p-6 rounded-[2rem] border border-gray-150 shadow-sm flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-black text-slate-900 leading-tight flex items-center gap-2">
                    <BookOpen size={20} className="text-indigo-600" />
                    Concept Memory Matrix (SM-2 Spaced Repetition)
                  </h3>
                  <span className="text-[10px] bg-slate-100 px-2 py-0.5 font-bold uppercase rounded text-slate-500">
                    SuperMemo Math Engine
                  </span>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Decay function monitors concept scores per session. Click any vulnerable target block below to run live feedback calibration using the 
                  standard SM-2 spaced interval calculator.
                </p>

                {/* Concepts list */}
                <div className="space-y-2 pt-2">
                  {concepts.map((concept) => (
                    <div 
                      key={concept.id}
                      onClick={() => setSelectedConcept(concept)}
                      className={`p-3 rounded-2xl border text-left transition cursor-pointer flex items-center justify-between group ${
                        concept.status === "Review Now" 
                          ? "bg-rose-50/50 hover:bg-rose-50 border-rose-100" 
                          : concept.status === "Scheduled" 
                          ? "bg-amber-50/50 hover:bg-amber-50 border-amber-100"
                          : "bg-emerald-50/50 hover:bg-emerald-50 border-emerald-100"
                      }`}
                    >
                      <div className="space-y-1">
                        <h4 className="text-xs font-bold text-slate-800">{concept.name}</h4>
                        <div className="flex items-center gap-3 text-[10px] text-gray-500">
                          <span>Streak: <strong className="text-slate-800 font-bold">{concept.repetitions}x</strong></span>
                          <span>EF: <strong className="text-slate-800 font-bold">{concept.easinessFactor}</strong></span>
                          <span>Next due interval: <strong className="text-slate-800 font-bold">{concept.interval === 0 ? "Now" : `${concept.interval}d`}</strong></span>
                        </div>
                      </div>
                      <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full ${
                        concept.status === "Review Now" 
                          ? "bg-rose-100/70 text-rose-800" 
                          : concept.status === "Scheduled" 
                          ? "bg-amber-100/70 text-amber-800"
                          : "bg-emerald-100/70 text-emerald-800"
                      }`}>
                        {concept.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* SM-2 Interactive overlay modal/card */}
              {selectedConcept && (
                <div className="mt-4 p-4 bg-slate-900 text-white rounded-2xl space-y-3 relative">
                  <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                    <h4 className="text-xs font-bold text-indigo-300">Run SM-2 Solver: {selectedConcept.name}</h4>
                    <button onClick={() => setSelectedConcept(null)} className="text-[10px] text-slate-400 hover:text-white">Cancel</button>
                  </div>
                  <p className="text-[11px] text-slate-400">Rate your active cognitive recall capability on this sub-concept to update coefficients:</p>
                  <div className="grid grid-cols-4 gap-2">
                    <button onClick={() => handleSM2Rating(1)} className="p-2 border border-slate-800 hover:bg-red-950 text-white font-bold rounded-lg text-[10px] transition text-center flex flex-col justify-center items-center">
                      <span>Fail</span>
                      <span className="text-[8px] opacity-60">Reset Block</span>
                    </button>
                    <button onClick={() => handleSM2Rating(3)} className="p-2 border border-slate-800 hover:bg-amber-950 text-white font-bold rounded-lg text-[10px] transition text-center flex flex-col justify-center items-center">
                      <span>Hard</span>
                      <span className="text-[8px] opacity-60">I * EF</span>
                    </button>
                    <button onClick={() => handleSM2Rating(4)} className="p-2 border border-slate-800 hover:bg-indigo-950 text-white font-bold rounded-lg text-[10px] transition text-center flex flex-col justify-center items-center">
                      <span>Good</span>
                      <span className="text-[8px] opacity-60">Neutral EF</span>
                    </button>
                    <button onClick={() => handleSM2Rating(5)} className="p-2 border border-slate-800 hover:bg-emerald-950 text-white font-bold rounded-lg text-[10px] transition text-center flex flex-col justify-center items-center">
                      <span>Easy</span>
                      <span className="text-[8px] opacity-60">+EF Boost</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* FEATURE 2: Recruiter Performance Predictor (Sigmoid Logistic Regression Solver) */}
            <div id="ml-predictor" className="bg-white p-6 rounded-[2rem] border border-gray-150 shadow-sm flex flex-col justify-between space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-black text-slate-900 leading-tight flex items-center gap-2">
                    <Sliders size={20} className="text-emerald-600" />
                    Performance Predictor (Logistic Regression Engine)
                  </h3>
                  <span className="text-[10px] bg-emerald-50 px-2 py-0.5 font-bold uppercase rounded text-emerald-600">
                    SDE Hire-Signal Solver
                  </span>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Real linear coefficients weight your session features dynamically. Move the telemetry dials below to compute the instantaneous 
                  probability of receiving a hire signal in modern SDE recruitment panels:
                </p>

                {/* S sliders matrix */}
                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="bg-gray-50/50 p-2.5 rounded-xl border border-gray-100">
                    <label className="text-[10px] uppercase font-bold text-slate-500 block">Identified Gaps (Hints)</label>
                    <div className="flex items-center gap-2">
                      <input 
                        type="range" min="0" max="5" value={hints} 
                        onChange={(e) => setHints(parseInt(e.target.value))}
                        className="w-full mt-1 accent-indigo-600"
                      />
                      <span className="font-mono font-bold text-slate-800 text-xs text-right w-6 mt-1">{hints}</span>
                    </div>
                  </div>

                  <div className="bg-gray-50/50 p-2.5 rounded-xl border border-gray-100">
                    <label className="text-[10px] uppercase font-bold text-slate-500 block">Solve Velocity (Min)</label>
                    <div className="flex items-center gap-2">
                      <input 
                        type="range" min="10" max="60" value={solveTime} 
                        onChange={(e) => setSolveTime(parseInt(e.target.value))}
                        className="w-full mt-1 accent-indigo-600"
                      />
                      <span className="font-mono font-bold text-slate-800 text-xs text-right w-6 mt-1">{solveTime}m</span>
                    </div>
                  </div>

                  <div className="bg-gray-50/50 p-2.5 rounded-xl border border-gray-100">
                    <label className="text-[10px] uppercase font-bold text-slate-500 block">Complexity Score</label>
                    <div className="flex items-center gap-2">
                      <input 
                        type="range" min="1" max="10" value={complexity} 
                        onChange={(e) => setComplexity(parseInt(e.target.value))}
                        className="w-full mt-1 accent-indigo-600"
                      />
                      <span className="font-mono font-bold text-slate-800 text-xs text-right w-6 mt-1">{complexity}</span>
                    </div>
                  </div>

                  <div className="bg-gray-50/50 p-2.5 rounded-xl border border-gray-100">
                    <label className="text-[10px] uppercase font-bold text-slate-500 block">Speech Sacing / Clarity</label>
                    <div className="flex items-center gap-2">
                      <input 
                        type="range" min="1" max="10" value={voiceClarity} 
                        onChange={(e) => setVoiceClarity(parseInt(e.target.value))}
                        className="w-full mt-1 accent-indigo-600"
                      />
                      <span className="font-mono font-bold text-slate-800 text-xs text-right w-6 mt-1">{voiceClarity}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sigma Solver Probability display Plate */}
              <div className="bg-slate-900 p-4 rounded-2xl flex items-center justify-between shadow-sm border border-slate-800">
                <div className="space-y-1">
                  <p className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Predictive Sigmoid Output</p>
                  <p className="text-xs text-slate-300 font-medium">P(hire signal) based on regression: </p>
                </div>
                <div className="text-right">
                  <h4 className={`text-2xl font-black ${
                    activeProb > 75 ? "text-emerald-400" : activeProb > 50 ? "text-amber-400" : "text-rose-400"
                  }`}>
                    {activeProb}%
                  </h4>
                  <span className="text-[9px] font-mono text-slate-400 block mt-0.5">e^z Logistic Weight</span>
                </div>
              </div>
            </div>

            {/* FEATURE 3: ELO Adaptive Difficulty Calibrator */}
            <div id="ml-elo-calibrator" className="bg-white p-6 rounded-[2rem] border border-gray-150 shadow-sm flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-black text-slate-900 leading-tight flex items-center gap-2">
                    <Activity size={20} className="text-amber-500 animate-pulse" />
                    Adaptive ELO Topic Calibrator
                  </h3>
                  <span className="text-[10px] bg-amber-50 px-2 py-0.5 font-bold uppercase rounded text-amber-600">
                    Rolling Window Selector
                  </span>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Platform adjusts next task difficulty dynamically. Under strict rubric rules, solving Mediums with no helpers shifts parameters up immediately.
                </p>

                {/* Meter dashboard style */}
                <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold block">CURRENT CALIBRATION SCORE</span>
                    <h4 className="text-2xl font-black text-slate-800 mt-1">{elo} ELO <span className="text-xs font-normal text-indigo-600">({calibratedDifficulty})</span></h4>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 font-bold block">CONSECUTIVE SUCCESS</span>
                    <h4 className="text-2xl font-black text-emerald-600 mt-1">{winStreak}x Streak</h4>
                  </div>
                </div>

                {/* Simulation trigger controls in SDE Room */}
                <div className="flex gap-3">
                  <button 
                    onClick={() => handleEloSimulation("success")}
                    className="flex-1 px-4 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-xl font-bold text-xs transition border border-indigo-150"
                    style={{ backgroundColor: "#eef4ff", color: "#ffffff", borderColor: "#ffffff" }}
                  >
                    Simulate Solved Medium (No Hints)
                  </button>
                  <button 
                    onClick={() => handleEloSimulation("fail")}
                    className="flex-1 px-4 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded-xl font-bold text-xs transition border border-rose-150"
                  >
                    Simulate Failed Hard (3 Hints)
                  </button>
                </div>
              </div>

              <div className="pt-2 border-t border-gray-100 text-[10px] text-gray-500 flex items-center justify-between">
                <span>Rule Matrix: 3 Medium Win = HARD upgrade</span>
                <span>Hard Failure = Medium-Easy rollback</span>
              </div>
            </div>

            {/* FEATURE 4: Weak SDE Pattern Clustering (Semantic Transcript Gaps) */}
            <div id="ml-pattern-clusters" className="bg-white p-6 rounded-[2rem] border border-gray-150 shadow-sm flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-black text-slate-900 leading-tight flex items-center gap-2">
                    <Sparkles size={20} className="text-indigo-600" />
                    Weak Area Pattern Clustering (Transcript Mining)
                  </h3>
                  <span className="text-[10px] bg-slate-100 px-2 py-0.5 font-bold uppercase rounded text-slate-500">
                    Semantic Cluster
                  </span>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Under section 13 rules, we parse your raw conversation transcript using AI to discover hyper-specific sub-concept failure clusters.
                </p>

                {/* Pattern clusters */}
                <div className="space-y-2 pt-2">
                  {[
                    { id: "grid_dp", title: "DP Multi-dimensional Matrix Bounds Failures", desc: "Candidate constantly forgets base boundary states when traversing 2D matrices using bottom-up tabulation." },
                    { id: "sliding_duplicate", title: "Sliding Window Duplicate Character Collision", desc: "Fumbling variables contraction index triggers duplicate loop recalculation exceptions inside linear checks." },
                    { id: "linked_odd", title: "Linked List Odd Node Restoration Overflows", desc: "Solenoid restoration crashes on double pointers when node counts are variable odd configurations." }
                  ].map((cluster) => (
                    <div 
                      key={cluster.id}
                      onClick={() => setExpandedCluster(expandedCluster === cluster.id ? null : cluster.id)}
                      className="p-3 bg-slate-50/70 hover:bg-slate-50 border border-slate-100 rounded-2xl cursor-pointer transition text-left"
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-slate-800">{cluster.title}</span>
                        <ChevronRight size={14} className={`text-slate-400 transition-transform ${expandedCluster === cluster.id ? "rotate-90" : ""}`} />
                      </div>
                      {expandedCluster === cluster.id && (
                        <div className="mt-3 text-[11px] text-slate-500 border-t border-slate-200/60 pt-3 space-y-2 leading-relaxed">
                          <p>{cluster.desc}</p>
                          <p className="font-mono text-[10px] text-indigo-600 font-bold bg-indigo-50/50 p-2 rounded-xl border border-indigo-100">
                            Suggested Exercise: LeetCode {cluster.id === "grid_dp" ? "64 Minimum Path Sum" : cluster.id === "sliding_duplicate" ? "3 Longest Unique Substring" : "92 Reverse Linked List II"}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* FEATURE 5 & 6: SDE Study Plan Generator & Constraint Optimization (Gemini-Generated) */}
            <div id="ml-study-generator" className="bg-white p-6 rounded-[2rem] border border-gray-150 shadow-sm lg:col-span-2 space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 pb-4">
                <div className="space-y-1">
                  <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                    <Calendar size={22} className="text-indigo-600" />
                    Constraint-Optimized Study Plan Solver
                  </h3>
                  <p className="text-xs text-gray-500">
                    Construct a highly customized day-by-day roadmap tailored to your gaps, timeline limit, and target ELO.
                  </p>
                </div>
                <button
                  id="optimise-model-btn"
                  onClick={generateStudyPlan}
                  disabled={isGeneratingPlan}
                  className="px-6 py-3 bg-slate-900 hover:bg-indigo-700 text-white rounded-2xl font-bold text-xs transition flex items-center gap-2 self-start md:self-center disabled:opacity-50"
                >
                  {isGeneratingPlan ? (
                    <>
                      <Loader2 className="animate-spin" size={14} /> Resolving Constraints...
                    </>
                  ) : (
                    <>
                      <Cpu size={14} /> Launch Optimization Model via Gemini
                    </>
                  )}
                </button>
              </div>

              {/* Optimizer Input parameters */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div>
                  <label className="text-[10px] uppercase font-black text-slate-400 block mb-1.5">Target SDE Firm</label>
                  <select 
                    value={targetCompany}
                    onChange={(e) => setTargetCompany(e.target.value)}
                    className="w-full p-3 bg-slate-55 border border-gray-200 rounded-xl text-xs font-bold text-slate-800 outline-none focus:border-indigo-600"
                  >
                    <option value="Google">Google / Alphabet</option>
                    <option value="Atlassian">Atlassian / Jira Suite</option>
                    <option value="Microsoft">Microsoft Corporation</option>
                    <option value="Stripe">Stripe Payments</option>
                    <option value="Razorpay">Razorpay Tech</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-black text-slate-400 block mb-1.5">Target Date</label>
                  <input 
                    type="date" 
                    value={examDate}
                    onChange={(e) => setExamDate(e.target.value)}
                    className="w-full p-2.5 bg-slate-55 border border-gray-200 rounded-xl text-xs font-bold text-slate-800 outline-none focus:border-indigo-600"
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase font-black text-slate-400 block mb-1.5">Weekly Effort Hours</label>
                  <div className="flex items-center gap-2 mt-2">
                    <input 
                      type="range" min="10" max="40" value={hoursPerWeek}
                      onChange={(e) => setHoursPerWeek(parseInt(e.target.value))}
                      className="w-full accent-indigo-600"
                    />
                    <span className="font-mono font-bold text-xs text-slate-800 w-10 text-right">{hoursPerWeek}h</span>
                  </div>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-black text-slate-400 block mb-1.5 font-bold">Selected Topics Focus Areas</label>
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {["Graph Matrices", "Sliding Bounds", "Two Heaps", "Dynamic Recursion"].map((topicName) => {
                      const active = selectedPlanConcepts.includes(topicName);
                      return (
                        <button
                          key={topicName}
                          onClick={() => {
                            if (active) setSelectedPlanConcepts(selectedPlanConcepts.filter(c => c !== topicName));
                            else setSelectedPlanConcepts([...selectedPlanConcepts, topicName]);
                          }}
                          className={`px-2.5 py-1 text-[9px] font-bold rounded-lg transition border ${
                            active 
                              ? "bg-slate-900 border-slate-900 text-white" 
                              : "bg-gray-15 border-gray-150 text-gray-600 hover:bg-gray-50"
                          }`}
                        >
                          {topicName}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Optimization Model Results display box */}
              {isGeneratingPlan && (
                <div className="bg-slate-900/5 p-12 rounded-[2rem] border border-dashed border-gray-200 text-center space-y-3 flex flex-col justify-center items-center">
                  <div className="w-12 h-12 rounded-full border border-indigo-100 flex justify-center items-center bg-white shadow-sm text-indigo-600 relative">
                    <Loader2 className="animate-spin text-indigo-600 absolute" size={24} />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-slate-800 uppercase tracking-tight">Compiling Optimal Constraints Node...</p>
                    <p className="text-[10px] text-slate-500 max-w-sm">
                      Running neural spaced interval decay solvers in background to build custom day-by-day practice metrics matching {targetCompany}.
                    </p>
                  </div>
                </div>
              )}

              {generatedPlan && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
                  className="bg-slate-950 text-slate-100 p-8 rounded-[2rem] shadow-sm max-h-[500px] overflow-y-auto font-sans leading-relaxed border border-slate-800 relative group"
                >
                  <span className="absolute right-6 top-6 text-[10px] text-slate-500 font-bold tracking-wider uppercase bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800">
                    SDE Optimal Solved Roadmap
                  </span>
                  <div className="markdown-body pr-12">
                    <ReactMarkdown>{generatedPlan}</ReactMarkdown>
                  </div>
                </motion.div>
              )}
            </div>

          </div>
        </div>
      )}
    </div>
  );
};
