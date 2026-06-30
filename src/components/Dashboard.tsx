import React, { useState, useEffect } from "react";
import { Mic, History, BarChart3, Users, ArrowRight, Play, Star, Clock, Briefcase, ChevronRight, Sparkles, FileText, Settings as GearIcon, Trophy, Sparkle, Flame, ShieldAlert, Award, Calendar, BookOpen, AlertTriangle } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { getInterviews } from "../firebase";
import { COMPANIES, ROLES, INTERVIEWERS } from "../constants";
import { cn } from "../lib/utils";
import { motion, AnimatePresence } from "motion/react";

interface DashboardProps {
  user: any;
  onStartInterview: (company: string, role: string, interviewerId: string, difficulty: string, resumeText: string) => void;
  onNavigate: (view: string) => void;
  onViewDetails: (interview: any) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ user, onStartInterview, onNavigate, onViewDetails }) => {
  const [interviews, setInterviews] = useState<any[]>([]);
  const [selectedCompany, setSelectedCompany] = useState(COMPANIES[0]);
  const [selectedRole, setSelectedRole] = useState(ROLES[0]);
  const [selectedInterviewer, setSelectedInterviewer] = useState(INTERVIEWERS[0].id);
  const [selectedDifficulty, setSelectedDifficulty] = useState("Medium");
  const [resumeText, setResumeText] = useState("");
  const [setupStep, setSetupStep] = useState<"basics" | "interviewer" | "resume">("basics");

  useEffect(() => {
    if (user?.id) {
      getInterviews(user.id).then((sorted) => {
        // Sort interviews by timestamp descending
        const sortedInterviews = (sorted || []).sort((a: any, b: any) => {
          return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
        });
        setInterviews(sortedInterviews);
      });
    }
  }, [user]);

  const activeInterviewer = INTERVIEWERS.find(i => i.id === selectedInterviewer) || INTERVIEWERS[0];

  const handleStart = () => {
    onStartInterview(selectedCompany, selectedRole, selectedInterviewer, selectedDifficulty, resumeText);
  };

  const sampleScoreData = [
    { date: "May 01", score: 58 },
    { date: "May 08", score: 62 },
    { date: "May 15", score: 65 },
    { date: "May 22", score: 68 },
    { date: "May 28", score: 71 }
  ];

  const [currentIstTime, setCurrentIstTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Convert to IST (UTC + 5:30)
      const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
      const istDate = new Date(utc + (3600000 * 5.5));
      const formatted = istDate.toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
        weekday: 'short',
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      });
      setCurrentIstTime(formatted + " (IST)");
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-10 text-left">
      
      {/* SECTION 4: HERO STRIP & USER PROFILE STATUS */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 rounded-3xl p-6 md:p-8 text-white relative overflow-hidden border border-indigo-900/30 shadow-xl">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-4 max-w-2xl w-full">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] bg-indigo-500/20 text-indigo-300 font-black px-2.5 py-1 rounded-full uppercase tracking-wider">
                👑 Coder Level {Math.floor((user?.xp || 350) / 1000) + 1}
              </span>
              <span className="text-[10px] bg-amber-500/20 text-amber-300 font-black px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 font-mono">
                <Flame size={10} className="fill-amber-500 text-amber-400" /> {user?.streak || 3}-Day Streak Active
              </span>
            </div>
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 w-full">
              <h2 className="text-2xl md:text-3xl font-black tracking-tight leading-tight">
                Swagat hai, {user?.name?.split(" ")[0] || "Sumanth"}! 👋
              </h2>
              {currentIstTime && (
                <div className="text-xs font-mono font-bold text-indigo-200 bg-black/40 border border-white/5 px-3 py-1.5 rounded-xl flex items-center gap-1.5 self-start md:self-auto shadow-inner">
                  <Clock size={12} className="text-indigo-400 animate-pulse" />
                  <span>{currentIstTime}</span>
                </div>
              )}
            </div>
            
            {/* Readiness bar */}
            <div className="space-y-1.5 max-w-sm">
              <div className="flex justify-between text-[11px] font-extrabold text-slate-300">
                <span>Google SDE-2 Readiness index</span>
                <span className="text-emerald-400 font-mono">78% Complete</span>
              </div>
              <div className="w-full h-2 bg-slate-950/80 rounded-full overflow-hidden border border-white/5">
                <div className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400 rounded-full" style={{ width: "78%" }} />
              </div>
            </div>

            {/* Micro stats banner */}
            <div className="flex flex-wrap items-center gap-6 text-xs text-slate-400 pt-1 font-semibold">
              <span className="flex items-center gap-1.5 text-[#F0F0FF]"><Flame size={14} className="text-amber-500 fill-amber-500" /> {user?.streak || 3} Days Streak</span>
              <span className="flex items-center gap-1.5 text-[#F0F0FF]"><Sparkle size={14} className="text-indigo-400" /> {(user?.xp || 350).toLocaleString()} XP Accumulated</span>
              <span className="flex items-center gap-1.5 text-[#F0F0FF]"><Trophy size={14} className="text-amber-400" /> Global Rank #34</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-stretch gap-3 shrink-0">
            <button 
              onClick={() => {
                setSetupStep("basics");
                const el = document.getElementById("interview-setup-section");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="py-3 px-6 bg-indigo-600 hover:bg-indigo-550 text-white font-black rounded-2xl shadow-lg hover:shadow-indigo-505/20 transition-all text-xs flex items-center justify-center gap-2 group cursor-pointer"
            >
              <Play size={12} className="fill-current" />
              Start Today's Interview
              <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => onNavigate("daily-challenge")}
              className="py-3 px-6 bg-[#1A1A24]/90 hover:bg-[#252535] text-indigo-300 hover:text-white font-bold rounded-2xl border border-indigo-900/40 transition-all text-xs flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Flame size={12} /> Play Daily Challenge
            </button>
          </div>
        </div>

        {/* Ambient glow decoration */}
        <div className="absolute top-0 right-1/4 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl opacity-60" />
      </div>

      {/* THREE COLUMN GRID: TODAY'S PLAN, WEAK AREAS, RECENT SESSIONS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Box 1: Today's Plan */}
        <div className="bg-[#090d1a] p-6 rounded-2xl border border-[#1e293b]/50 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-[#1e293b]/40 pb-3">
            <h3 className="font-bold text-slate-100 flex items-center gap-2 text-sm">
              <Calendar size={15} className="text-indigo-400" /> Today's Focus Plan
            </h3>
            <span className="text-[9px] bg-indigo-500/15 text-indigo-300 font-extrabold px-1.5 py-0.5 rounded border border-indigo-500/20">Active</span>
          </div>

          <div className="space-y-2.5 text-xs font-semibold">
            <div 
              onClick={() => onNavigate("daily-challenge")}
              className="p-3 bg-[#111625] hover:bg-[#1a2035] rounded-xl border border-slate-800/40 cursor-pointer transition-colors flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <input type="checkbox" checked={false} className="rounded border-slate-700 bg-slate-900 text-indigo-500 focus:ring-indigo-500/20" readOnly />
                <span className="text-slate-300">Solve Daily Challenge</span>
              </div>
              <span className="text-[9px] font-mono text-amber-400">+80 XP</span>
            </div>

            <div 
              onClick={() => onNavigate("voice-lab")}
              className="p-3 bg-[#111625] hover:bg-[#1a2035] rounded-xl border border-slate-800/40 cursor-pointer transition-colors flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <input type="checkbox" checked={false} className="rounded border-slate-700 bg-slate-900 text-indigo-500 focus:ring-indigo-500/20" readOnly />
                <span className="text-slate-300">Record Cadence Voice Practice</span>
              </div>
              <span className="text-[9px] font-mono text-indigo-400">+50 XP</span>
            </div>

            <div 
              onClick={() => onNavigate("concept-library")}
              className="p-3 bg-[#111625]/60 hover:bg-[#1a2035] rounded-xl border border-slate-800/30 cursor-pointer transition-colors flex items-center justify-between opacity-80"
            >
              <div className="flex items-center gap-2">
                <input type="checkbox" checked={true} className="rounded border-slate-700 bg-slate-900 text-indigo-550 focus:ring-indigo-550" readOnly />
                <span className="text-slate-500 line-through">Review DP State matrices</span>
              </div>
              <span className="text-[9px] font-mono text-emerald-400">Done</span>
            </div>
          </div>
        </div>

        {/* Box 2: Weak Areas */}
        <div className="bg-[#090d1a] p-6 rounded-2xl border border-[#1e293b]/50 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-[#1e293b]/40 pb-3">
            <h3 className="font-bold text-slate-100 flex items-center gap-2 text-sm">
              <ShieldAlert size={15} className="text-amber-400" /> Algorithmic Weak Spots
            </h3>
            <span className="text-[9px] text-amber-400 bg-amber-500/10 font-black px-1.5 py-0.5 rounded border border-amber-500/20">Fix Now</span>
          </div>

          <div className="space-y-2.5 text-xs font-semibold">
            {[
              { topic: "Sliding Window", limit: "Contraction loop step O(N²)", score: "32%", level: "Hard", key: "concept-library" },
              { topic: "Topological Sort", limit: "Kahn algorithm DAG cycles", score: "40%", level: "Medium", key: "concept-library" },
              { topic: "Binary Search Search", limit: "Recursive index edge steps", score: "55%", level: "Medium", key: "concept-library" }
            ].map((weak, idx) => (
              <div 
                key={idx}
                onClick={() => onNavigate(weak.key)}
                className="p-3 bg-[#111625] hover:bg-[#1a2035] rounded-xl border border-slate-800/40 cursor-pointer transition-all flex items-center justify-between"
              >
                <div>
                  <div className="font-extrabold text-slate-200 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500" /> {weak.topic}
                    <span className="text-[9px] font-normal text-slate-400">({weak.limit})</span>
                  </div>
                  <div className="text-[10px] text-slate-500 mt-1 font-medium">Acceptance match: {weak.score} weight</div>
                </div>
                <ChevronRight size={13} className="text-slate-500" />
              </div>
            ))}
          </div>
        </div>

        {/* Box 3: Recent Session Score Summary */}
        <div className="bg-[#090d1a] p-6 rounded-2xl border border-[#1e293b]/50 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-[#1e293b]/40 pb-3">
            <h3 className="font-bold text-slate-100 flex items-center gap-2 text-sm">
              <Award size={15} className="text-amber-400" /> Last Interview Diagnostics
            </h3>
            <span className="text-[9px] bg-indigo-500/10 text-indigo-400 font-extrabold px-1.5 py-0.5 rounded border border-indigo-500/25">Yesterday</span>
          </div>

          <div className="p-3.5 bg-slate-900/80 border border-slate-800/60 text-white rounded-xl relative overflow-hidden space-y-2">
            <div>
              <p className="text-[9px] text-slate-500 font-black uppercase">Swiggy System Dev Round</p>
              <h4 className="text-base font-black mt-0.5 text-indigo-300">Score: 71 / 100</h4>
            </div>

            <div className="flex justify-between items-center text-xs">
              <span className="text-amber-500 font-bold text-[11px]">Signal: Borderline ★★☆</span>
              <button 
                onClick={() => onNavigate("history")} 
                className="text-[10px] text-indigo-400 font-black hover:underline cursor-pointer"
              >
                Full Analysis →
              </button>
            </div>
          </div>

          <p className="text-[11px] text-slate-400 leading-normal font-sans">
            Your runtime space limits were suboptimal during the heapify bounds. Click Full Analysis to observe exact metrics.
          </p>
        </div>

      </div>

      {/* PROGRESS SCORE OVER 30 DAYS GRAPH */}
      <div className="bg-[#090d1a] p-6 rounded-2xl border border-[#1e293b]/50 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-[#1e293b]/40 pb-3">
          <div>
            <h3 className="font-bold text-slate-100 text-sm uppercase tracking-wide">Candidate Evaluation Correctness Trend (Recent 30 Days)</h3>
            <p className="text-xs text-slate-400 mt-0.5">Tracks how compiler correctness and verbal scores improve.</p>
          </div>
          <span className="text-[9px] bg-slate-800 text-indigo-300 border border-slate-700 font-black px-2 py-1 rounded">Daily Synced</span>
        </div>

        <div className="h-44 pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={sampleScoreData}>
              <XAxis dataKey="date" stroke="#475569" fontSize={10} tickLine={false} />
              <YAxis stroke="#475569" fontSize={10} tickLine={false} domain={[50, 100]} />
              <Tooltip contentStyle={{ backgroundColor: "#090d1a", border: "1px solid #1e293b", borderRadius: "10px", fontSize: "11px", color: "#f1f5f9" }} />
              <Area type="monotone" dataKey="score" stroke="#818cf8" fill="#818cf8" fillOpacity={0.08} strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" id="interview-setup-section">
        {/* Setup Wizard */}
        <div className="lg:col-span-2 space-y-8">
          {!user?.isPremium && interviews.length >= 5 ? (
            <div className="bg-gradient-to-br from-indigo-950 to-slate-900 text-white p-8 rounded-3xl border border-indigo-900/40 shadow-xl space-y-6 relative overflow-hidden" id="dashboard-free-lock-card">
              <div className="absolute top-0 right-0 bg-red-650 text-white px-4 py-1.5 rounded-bl-3xl font-extrabold text-[10px] uppercase tracking-wider">
                Trial Limit Reached
              </div>
              <div className="space-y-4 max-w-xl text-left">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400" id="lock-trophy">
                  <Trophy size={26} />
                </div>
                <h3 className="text-2xl font-black tracking-tight text-white sm:text-3xl text-left">Unlock Unlimited FAANG Prep</h3>
                <p className="text-sm text-gray-300 leading-relaxed font-semibold text-left">
                  You have successfully completed your <span className="text-yellow-400 font-bold">5 Free Lifetime Trial Interviews</span>! To prevent system abuse, live voice simulation and compiler endpoints are locked.
                </p>
                <div className="p-4 bg-indigo-500/10 border border-indigo-400/20 rounded-2xl space-y-2 text-xs text-indigo-400">
                  <p className="font-extrabold text-[10px] uppercase tracking-widest text-indigo-400 text-left">Available on Pro & Premium Yearly:</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-medium text-left">
                    <li className="flex items-center gap-2">🟢 Unlimited AI Mock Voice Interviews</li>
                    <li className="flex items-center gap-2">🟢 Real-Time Compiler Sandbox</li>
                    <li className="flex items-center gap-2">🟢 Advanced System Design Rounds</li>
                    <li className="flex items-center gap-2">🟢 Deep Recruiter Behavioral Scores</li>
                  </ul>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 border-t border-white/10">
                <button
                  onClick={() => onNavigate("upgrade")}
                  className="w-full sm:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2.5 group cursor-pointer text-sm"
                >
                  Upgrade to Premium Access (₹59)
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <p className="text-xs text-slate-400 font-medium font-sans">Single session • Secured by Cashfree</p>
              </div>
            </div>
          ) : (
            <section className="bg-[#090d1a] p-6 md:p-8 rounded-2xl border border-[#1e293b]/50 shadow-xl space-y-6">
            <div className="flex items-center justify-between border-b border-[#1e293b]/40 pb-4">
              <div className="flex flex-col gap-1 text-left">
                <h3 className="text-base font-bold text-slate-100 flex items-center gap-2 uppercase tracking-wide">
                  <Sparkles className="text-indigo-400" size={18} />
                  Technical Interview Setup Wizard
                </h3>
                {!user?.isPremium && (
                  <span className="text-[11px] font-semibold text-amber-400 bg-amber-400/10 px-2.5 py-0.5 border border-amber-400/20 rounded-md w-fit">
                    Free Trial remaining: {Math.max(0, 5 - interviews.length)} of 5 interviews
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <span className={cn("text-[10px] uppercase font-black px-2.5 py-1 rounded-full", setupStep === "basics" ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30" : "bg-slate-900 text-slate-500")}>1. Specs</span>
                <ChevronRight size={12} className="text-slate-600" />
                <span className={cn("text-[10px] uppercase font-black px-2.5 py-1 rounded-full", setupStep === "interviewer" ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30" : "bg-slate-900 text-slate-500")}>2. Panel</span>
                <ChevronRight size={12} className="text-slate-600" />
                <span className={cn("text-[10px] uppercase font-black px-2.5 py-1 rounded-full", setupStep === "resume" ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30" : "bg-slate-900 text-slate-500")}>3. Resume</span>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {/* Step 1: Basics */}
              {setupStep === "basics" && (
                <motion.div
                  key="basics"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2 text-left">
                      <label id="lbl-company" className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Target Company</label>
                      <select
                        aria-labelledby="lbl-company"
                        value={selectedCompany}
                        onChange={(e) => setSelectedCompany(e.target.value)}
                        className="w-full p-3.5 bg-[#111625] border border-slate-800 text-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-sm"
                      >
                        {COMPANIES.map(c => <option key={c} value={c} className="bg-[#090d1a] border-none">{c}</option>)}
                      </select>
                    </div>

                    <div className="space-y-2 text-left">
                      <label id="lbl-role" className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Target SDE Role</label>
                      <select
                        aria-labelledby="lbl-role"
                        value={selectedRole}
                        onChange={(e) => setSelectedRole(e.target.value)}
                        className="w-full p-3.5 bg-[#111625] border border-slate-800 text-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-sm"
                      >
                        {ROLES.map(r => <option key={r} value={r} className="bg-[#090d1a] border-none">{r}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-3 text-left">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Target Level (Experience Match)</label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {[
                        { level: "Easy", title: "Fresher / SDE-1", desc: "No core system design. Simple algorithm." },
                        { level: "Medium", title: "Mid-Level / SDE-2", desc: "Balanced conceptual design & logic." },
                        { level: "Hard", title: "Senior / Architect", desc: "Rigorous bar, concurrency scaling." }
                      ].map((d) => (
                        <button
                          key={d.level}
                          type="button"
                          onClick={() => setSelectedDifficulty(d.level)}
                          className={cn("p-4 rounded-xl border text-left transition-all hover:border-indigo-400", selectedDifficulty === d.level ? "bg-indigo-500/10 border-indigo-500 text-indigo-300 ring-2 ring-indigo-500/20" : "bg-[#111625] border-slate-800/80 text-slate-400")}
                        >
                          <p className="font-extrabold text-sm">{d.title}</p>
                          <p className="text-[11px] text-slate-500 mt-1">{d.desc}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-end pt-4 border-t border-[#1e293b]/40">
                    <button
                      type="button"
                      onClick={() => setSetupStep("interviewer")}
                      className="px-6 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all flex items-center gap-2 group shadow-lg shadow-indigo-600/20 text-xs uppercase tracking-wider"
                    >
                      Next Step: Select Interviewer
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Choose Interviewer */}
              {setupStep === "interviewer" && (
                <motion.div
                  key="interviewer"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-6"
                >
                  <p className="text-xs text-slate-400 leading-relaxed font-medium text-left">
                    Choose one of our premium Indian panel members from top tier corporations. Each possesses specialized questions, tone styles (friendly mentor, strict manager, bar-raiser), and matching resume checklists.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 max-h-[400px] overflow-y-auto pr-1">
                    {INTERVIEWERS.map((inter) => (
                      <button
                        key={inter.id}
                        type="button"
                        onClick={() => setSelectedInterviewer(inter.id)}
                        className={cn(
                          "p-4 rounded-xl border text-left transition-all hover:bg-[#1a2035]/45 flex gap-4 items-center relative",
                          selectedInterviewer === inter.id 
                            ? "bg-indigo-500/10 border-indigo-500 ring-2 ring-indigo-500/20" 
                            : "bg-[#111625] border-slate-800/80"
                        )}
                      >
                        <img 
                          src={inter.image} 
                          alt={inter.name} 
                          className="w-12 h-12 rounded-full object-cover shrink-0 border border-slate-800"
                          referrerPolicy="no-referrer"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="font-extrabold text-slate-200 group-hover:text-indigo-400 leading-snug">{inter.name}</p>
                          <p className="text-[11px] text-indigo-400 font-bold">{inter.role} • {inter.company}</p>
                          <p className="text-[10px] text-slate-500 font-medium truncate mt-1">{inter.styleDesc}</p>
                        </div>
                        {selectedInterviewer === inter.id && (
                          <div className="absolute right-3 top-3 w-2.5 h-2.5 rounded-full bg-indigo-500 shadow shadow-indigo-500/30" />
                        )}
                      </button>
                    ))}
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-[#1e293b]/40">
                    <button
                      type="button"
                      onClick={() => setSetupStep("basics")}
                      className="text-slate-400 font-bold hover:text-white transition-colors text-xs uppercase"
                    >
                      Back to Specs
                    </button>
                    <button
                      type="button"
                      onClick={() => setSetupStep("resume")}
                      className="px-6 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all flex items-center gap-2 group shadow-lg shadow-indigo-600/20 text-xs uppercase tracking-wider"
                    >
                      Next Step: Resume Details
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Resume Input */}
              {setupStep === "resume" && (
                <motion.div
                  key="resume"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-6"
                >
                  <p className="text-xs text-slate-400 leading-relaxed font-medium text-left font-sans">
                    (Highly Recommended) Paste your resume or brief experience details. If shared, {activeInterviewer.name} will begin round 1 with structured conversational screening directly investigating your listed tech stack, system components, and architectural achievements!
                  </p>

                  <div className="space-y-2 text-left">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                      <FileText size={14} className="text-indigo-400" />
                      Candidate Resume / Work Portfolio Plaintext
                    </label>
                    <textarea
                      placeholder="e.g., Senior Full-Stack Engineer with 3+ years experience. Built a real-time tracking engine using Node WebSockets and PostgreSQL. Optimized API throughput by introducing Redis caching layers. Expert in React styling and Docker deployments."
                      rows={6}
                      value={resumeText}
                      onChange={(e) => setResumeText(e.target.value)}
                      className="w-full p-4 bg-[#111625] border border-slate-800 text-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500/25 outline-none font-sans"
                    />
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-[#1e293b]/40">
                    <button
                      type="button"
                      onClick={() => setSetupStep("interviewer")}
                      className="text-slate-400 font-bold hover:text-white transition-colors text-xs uppercase"
                    >
                      Back to Panel
                    </button>
                    <button
                      type="button"
                      onClick={handleStart}
                      className="px-8 py-3.5 bg-indigo-600 text-white font-extrabold rounded-xl hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 group shadow-xl shadow-indigo-600/20 text-xs uppercase tracking-widest"
                    >
                      <Play size={14} className="fill-current" />
                      Initialize Live Interview
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </section>
          )}

          {/* Recent Transcripts */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <History className="text-[#818cf8]" size={16} />
                Recent Technical Interviews
              </h3>
              <button onClick={() => onNavigate("history")} className="text-indigo-400 font-bold text-xs uppercase hover:underline">View All Sessions</button>
            </div>

            <div className="space-y-3">
              {interviews.length > 0 ? (
                interviews.slice(0, 4).map((interview) => (
                  <div 
                    key={interview.id} 
                    onClick={() => onViewDetails(interview)} 
                    className="bg-[#090d1a] border border-[#1e293b]/50 p-4.5 rounded-xl flex items-center justify-between hover:bg-[#111625] transition-colors group cursor-pointer"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-[#111625] rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-indigo-550/10 group-hover:text-indigo-400 transition-colors">
                        <Briefcase size={20} />
                      </div>
                      <div className="text-left">
                        <h4 className="font-extrabold text-slate-100 text-sm group-hover:text-indigo-400 transition-colors">{interview.company}</h4>
                        <p className="text-xs text-slate-400">{interview.role} • {interview.difficulty}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <p className="text-sm font-black text-slate-100">{interview.score}%</p>
                        <p className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">Score</p>
                      </div>
                      <div className="text-right hidden sm:block">
                        <p className="text-xs font-semibold px-2 py-0.5 bg-indigo-500/10 text-indigo-400 rounded-md border border-indigo-500/20">{interview.difficulty}</p>
                        <p className="text-[9px] text-slate-500 font-bold uppercase tracking-wider mt-1">Difficulty</p>
                      </div>
                      <button className="p-1 px-1 text-slate-500 group-hover:text-indigo-400 transition-colors">
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="bg-[#090d1a] border-2 border-dashed border-[#1e293b]/50 rounded-2xl p-10 text-center space-y-3">
                  <div className="w-12 h-12 bg-[#111625] rounded-full flex items-center justify-center mx-auto border border-slate-800">
                    <History size={24} className="text-slate-500" />
                  </div>
                  <p className="text-slate-400 font-medium text-xs">No interviews yet. Start your first session above!</p>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Right Sidebar: Analytics & Premium */}
        <div className="space-y-8">
          <section className="bg-[#090d1a] p-6 rounded-2xl border border-[#1e293b]/50 shadow-xl space-y-6">
            <h3 className="font-bold text-slate-100 text-xs flex items-center gap-2 border-b border-[#1e293b]/40 pb-3 uppercase tracking-wider">
              <Trophy className="text-amber-500 fill-amber-500/10" size={16} />
              Current Skill Proficiency
            </h3>
            <div className="space-y-4">
              {[
                { label: "Algorithms & Structs", value: 85, color: "bg-indigo-500" },
                { label: "System Architecture", value: 72, color: "bg-emerald-400" },
                { label: "Behavioral & STAR", value: 94, color: "bg-amber-500" },
                { label: "Edge-Case Execution", value: 78, color: "bg-rose-500" },
              ].map((skill, i) => (
                <div key={i} className="space-y-1 text-left">
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    <span>{skill.label}</span>
                    <span>{skill.value}%</span>
                  </div>
                  <div className="h-1.5 bg-[#111625] rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.value}%` }}
                      transition={{ delay: 0.5 + i * 0.1, duration: 1 }}
                      className={cn("h-full rounded-full", skill.color)}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-gradient-to-br from-[#0c1223] to-[#090d1a] border border-[#1e293b]/50 p-7 rounded-2xl text-white space-y-4 relative overflow-hidden shadow-xl">
            <div className="relative z-10 space-y-3 text-left">
              <h3 className="text-sm font-extrabold flex items-center gap-2 text-indigo-300">
                <Sparkles size={16} className="text-amber-400 fill-current" />
                Ready for FAANG?
              </h3>
              <p className="text-slate-400 text-xs leading-relaxed font-sans font-medium">Our system adapts difficulty, records live transcript diagnostics, and gives granular code reports aligned with tier-1 requirements.</p>
              <button onClick={() => onNavigate("analytics")} className="w-full py-3 bg-indigo-650 hover:bg-indigo-700 text-white rounded-xl font-extrabold text-xs uppercase tracking-wider transition-colors shadow-lg">
                View Performance Roadmap
              </button>
            </div>
            <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl opacity-40" />
          </section>
        </div>
      </div>
    </div>
  );
};
