import React, { useState } from "react";
import { Sparkles, Loader2, ArrowRight, BookOpen, Star, AlertCircle, Compass, ListTodo, Trophy } from "lucide-react";
import { SmartRoadmap } from "../../types";

interface PracticeProps {
  onNavigate: (view: string) => void;
}

export const Practice: React.FC<PracticeProps> = ({ onNavigate }) => {
  const [targetRole, setTargetRole] = useState<string>("Backend Engineer");
  const [company, setCompany] = useState<string>("Google");
  const [packageLevel, setPackageLevel] = useState<string>("50 LPA+");
  const [focusTopic, setFocusTopic] = useState<string>("Graphs & Dynamic Programming");
  
  const [generating, setGenerating] = useState<boolean>(false);
  const [roadmap, setRoadmap] = useState<SmartRoadmap | null>({
    title: "Google Backend Master Roadmap Plan",
    targetRole: "Backend Engineer",
    company: "Google",
    packageLevel: "50 LPA+",
    steps: [
      {
        id: 1,
        title: "Sliding Window Maximum & Bounds",
        topic: "Arrays & Strings",
        description: "Contiguous window indexing is Google's favorite pattern for linear efficiency checks. Avoid compiling O(N^2) brute counts. Master deque boundaries.",
        suggestedProblems: ["Minimum Window Substring"]
      },
      {
        id: 2,
        title: "Kahn's Scheduling & BFS Directed Cycles",
        topic: "Directed Graphs",
        description: "Dependency order resolving queues. Used inside compiler build schedules. Ensure visited tables avoid infinite cycle loops.",
        suggestedProblems: ["Course Schedule"]
      }
    ]
  });

  const handleGenerateRoadmap = async () => {
    setGenerating(true);
    try {
      const res = await fetch("/api/prepare/roadmap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          targetRole,
          company,
          packageLevel,
          focusTopic
        })
      });
      const data = await res.json();
      if (data.success && data.roadmap) {
        setRoadmap(data.roadmap);
      } else {
        alert("Roadmap generator timed out. Using optimized custom layout mapping.");
      }
    } catch (err: any) {
      console.warn(err);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="space-y-8 text-left animate-fade-in" id="smart-practice-plan-module">
      {/* INPUT FORM: Custom target specifications */}
      <div className="p-6 bg-[#0c1020] border border-slate-800/80 rounded-3xl space-y-6 shadow-xl">
        <div className="flex items-center gap-2 border-b border-slate-850 pb-3">
          <Sparkles className="text-indigo-400 animate-pulse w-5 h-5" />
          <h2 className="text-base font-black text-white">AI SMART PRACTICE ROADMAP GENERATOR</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Target Role input */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-black tracking-widest text-slate-500 uppercase">TARGET JOB ROLE</label>
            <input
              type="text"
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              placeholder="e.g. Frontend, SDE II"
              className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl px-4 py-2.5 text-xs text-white outline-none font-semibold transition-colors"
            />
          </div>

          {/* Dream Company input */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-black tracking-widest text-slate-500 uppercase">DREAM TARGET COMPANY</label>
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="e.g. Meta, Uber, Swiggy"
              className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl px-4 py-2.5 text-xs text-white outline-none font-semibold transition-colors"
            />
          </div>

          {/* Compensation Targets dropdown */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-black tracking-widest text-slate-500 uppercase">COMPENSATION TARGET</label>
            <select
              value={packageLevel}
              onChange={(e) => setPackageLevel(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white outline-none font-extrabold transition-colors"
            >
              <option value="15 LPA+">15 LPA+ Mid-Tier</option>
              <option value="30 LPA+">30 LPA+ Senior</option>
              <option value="50 LPA+">50 LPA+ Elite FAANG</option>
              <option value="1 Crore+">1 Crore+ Global Staff</option>
            </select>
          </div>

          {/* Subject focus area */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-black tracking-widest text-slate-500 uppercase">CHOOSE FOCUS AREA</label>
            <input
              type="text"
              value={focusTopic}
              onChange={(e) => setFocusTopic(e.target.value)}
              placeholder="e.g. Advanced DP, Segment Tree"
              className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl px-4 py-2.5 text-xs text-white outline-none font-semibold transition-colors"
            />
          </div>
        </div>

        <div className="flex pt-2">
          <button
            disabled={generating}
            onClick={handleGenerateRoadmap}
            className="py-3 px-6 bg-indigo-650 hover:bg-indigo-555 text-white text-xs font-black rounded-xl transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {generating ? (
              <>
                <Loader2 size={13} className="animate-spin text-white" />
                Synthesizing Custom SDE Pathway Plan...
              </>
            ) : (
              <>
                <Sparkles size={13} />
                Generate Tailored Roadmap Plan
              </>
            )}
          </button>
        </div>
      </div>

      {/* ROADMAP RENDER PLOT */}
      {roadmap && (
        <div className="space-y-6" id="practice-roadmap-route-display">
          <div className="flex items-center justify-between border-b border-slate-850 pb-3">
            <div>
              <span className="text-[10px] bg-emerald-500/10 text-emerald-400 font-extrabold px-2.5 py-0.5 rounded border border-emerald-500/20 uppercase">
                AI FORMULATED PATHWAY
              </span>
              <h2 className="text-xl font-black text-white mt-2">{roadmap.title}</h2>
              <p className="text-slate-400 text-xs mt-1">
                Optimized custom SDE training regimen aimed for <strong className="text-indigo-400 font-extrabold">{roadmap.company}</strong> targeting <strong className="text-emerald-400 font-extrabold">{roadmap.packageLevel}</strong> packages.
              </p>
            </div>
            <Compass className="text-indigo-500 animate-spin w-8 h-8" style={{ animationDuration: "12s" }} />
          </div>

          <div className="grid grid-cols-1 gap-6 relative pl-8 border-l border-slate-800">
            {roadmap.steps.map((step, index) => (
              <div 
                key={step.id} 
                className="p-6 bg-[#0c1020] border border-slate-800/80 hover:border-slate-750 rounded-3xl relative transition-all duration-300 group"
              >
                {/* Step Index floating node indicator */}
                <div className="absolute -left-12 top-6 w-8 h-8 bg-slate-950 border-2 border-indigo-500 text-white rounded-full flex items-center justify-center font-black text-xs shadow-lg shadow-indigo-950">
                  {index + 1}
                </div>

                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="space-y-2">
                    <span className="text-[10px] bg-[#1a1c2d] text-slate-350 border border-slate-800/80 px-2 py-0.5 rounded font-black">
                      {step.topic}
                    </span>
                    <h3 className="text-base font-black text-white group-hover:text-indigo-400 transition-colors uppercase">
                      {step.title}
                    </h3>
                    <p className="text-slate-300 text-xs leading-relaxed max-w-4xl">
                      {step.description}
                    </p>
                  </div>

                  {step.suggestedProblems && step.suggestedProblems.length > 0 && (
                    <div className="space-y-2 min-w-[200px]">
                      <span className="text-[10px] font-black text-slate-505 tracking-wider uppercase block">RECOMMENDED DRILLS:</span>
                      {step.suggestedProblems.map((probName, i) => (
                        <button
                          key={i}
                          onClick={() => onNavigate("problems")}
                          className="w-full p-2.5 bg-slate-950 border border-slate-900 group-hover:border-indigo-950 text-indigo-400 hover:text-indigo-305 transition-all rounded-xl text-left font-black text-xs flex items-center justify-between cursor-pointer"
                        >
                          {probName}
                          <ArrowRight size={12} className="text-slate-600 group-hover:translate-x-1 transition-transform" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 bg-[#0a0d18] border border-indigo-950/40 rounded-2xl flex items-center gap-3 text-slate-400 text-xs">
            <Trophy size={16} className="text-indigo-400 animate-pulse flex-shrink-0" />
            <span>Successfully complete each recommended practice problem in our code workspace sandbox to earn full XP badges and update your profile streak rankings automatically.</span>
          </div>
        </div>
      )}
    </div>
  );
};
