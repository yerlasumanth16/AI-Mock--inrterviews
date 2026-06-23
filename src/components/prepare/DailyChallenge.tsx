import React, { useState, useEffect } from "react";
import { Flame, Award, Clock, ArrowRight, CheckCircle2, AlertCircle, PlayCircle, Loader2, Sparkles, BookOpen } from "lucide-react";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../../firebase";

interface DailyChallengeProps {
  user: any;
  onNavigate: (view: string) => void;
}

export const DailyChallenge: React.FC<DailyChallengeProps> = ({ user, onNavigate }) => {
  const [timeLeft, setTimeLeft] = useState<string>("");
  const [solved, setSolved] = useState<boolean>(false);
  const [streakCount, setStreakCount] = useState<number>(3);
  const [xpPoints, setXpPoints] = useState<number>(2450);
  const [userBadges, setUserBadges] = useState<string[]>(["Week Warrior 🔥", "Beginner 💡"]);
  const [activeTab, setActiveTab] = useState<"challenge" | "video_transcript">("challenge");
  const [submitSuccess, setSubmitSuccess] = useState<boolean>(false);
  const [solvingState, setSolvingState] = useState<boolean>(false);
  
  // Weekly calendar simulation
  const daysOfWeek = [
    { name: "Mon", solved: true, label: "15" },
    { name: "Tue", solved: true, label: "16" },
    { name: "Wed", solved: true, label: "17" },
    { name: "Thu", solved: false, label: "18" },
    { name: "Fri", solved: true, label: "19" },
    { name: "Sat", solved: false, label: "20" },
    { name: "Sun", solved: false, label: "21", active: true }
  ];

  // Load streak & XP count from Firestore
  useEffect(() => {
    if (!user?.id) return;
    const loadStreakData = async () => {
      try {
        const docRef = doc(db, "users", user.id);
        const snap = await getDoc(docRef);
        if (snap.exists()) {
          const data = snap.data();
          if (data.streak !== undefined) setStreakCount(data.streak);
          if (data.xp !== undefined) setXpPoints(data.xp);
          if (data.dailyStreakSolved !== undefined) setSolved(data.dailyStreakSolved);
        }
      } catch (err) {
        console.warn("Could not read streak from Firestore:", err);
      }
    };
    loadStreakData();
  }, [user]);

  // Midnight countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const nextMidnight = new Date();
      nextMidnight.setHours(24, 0, 0, 0);
      const msLeft = nextMidnight.getTime() - now.getTime();
      
      if (msLeft <= 0) {
        setTimeLeft("00:00:00");
        return;
      }
      
      const h = Math.floor(msLeft / 3600000);
      const m = Math.floor((msLeft % 3600000) / 60000);
      const s = Math.floor((msLeft % 60000) / 1000);
      setTimeLeft(`${String(h).padStart(2, "0")}h:${String(m).padStart(2, "0")}m:${String(s).padStart(2, "0")}s`);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleClaimReward = async () => {
    if (solved || !user?.id) return;
    setSolvingState(true);

    try {
      const newStreak = streakCount + 1;
      const newXp = xpPoints + 150; // Earn 150 XP!
      
      // Update local storage in case 
      localStorage.setItem(`daily_solve_${user.id}`, "true");
      
      // Update in Firestore
      const docRef = doc(db, "users", user.id);
      await updateDoc(docRef, {
        streak: newStreak,
        xp: newXp,
        dailyStreakSolved: true
      });

      setStreakCount(newStreak);
      setXpPoints(newXp);
      setSolved(true);
      setSubmitSuccess(true);
      if (newStreak >= 7 && !userBadges.includes("Month Master 🏆")) {
        setUserBadges([...userBadges, "Month Master 🏆"]);
      }
      alert("🎉 Congratulations! Daily challenge solved! +150 XP and Streak count incremented.");
    } catch (err: any) {
      console.error("Failed to commit streak reward in Firestore:", err);
      // Fallback
      setSolved(true);
      setSubmitSuccess(true);
      setStreakCount(streakCount + 1);
      setXpPoints(xpPoints + 150);
    } finally {
      setSolvingState(false);
    }
  };

  return (
    <div className="space-y-6 text-left animate-fade-in" id="daily-streak-system-dashboard">
      {/* HEADER: Streak status card / stats banner */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Streak counts */}
        <div className="p-6 bg-gradient-to-br from-[#1a133d]/70 to-[#0c1020] border border-indigo-900/40 rounded-3xl flex items-center justify-between shadow-xl">
          <div className="space-y-1">
            <span className="text-[10px] font-black tracking-widest text-[#7870ff] uppercase">DAILY STREAK</span>
            <div className="text-3xl font-black text-white flex items-center gap-1.5 leading-none">
              <Flame className="text-orange-500 fill-orange-500 w-8 h-8 animate-pulse" />
              {streakCount} <span className="text-sm font-semibold text-slate-400">days</span>
            </div>
          </div>
          <span className="text-[10px] bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded font-black">ACTIVE</span>
        </div>

        {/* XP Points */}
        <div className="p-6 bg-[#0c1020] border border-slate-800/80 rounded-3xl flex items-center justify-between shadow-xl">
          <div className="space-y-1">
            <span className="text-[10px] font-black tracking-widest text-slate-500 uppercase">XP POINTS BANK</span>
            <div className="text-3xl font-black text-white font-mono flex items-center gap-1 leading-none">{xpPoints}</div>
          </div>
          <Award className="text-yellow-500 w-8 h-8" />
        </div>

        {/* Resets counter */}
        <div className="p-6 bg-[#0c1020] border border-slate-800/80 rounded-3xl flex items-center justify-between shadow-xl">
          <div className="space-y-1">
            <span className="text-[10px] font-black tracking-widest text-slate-500 uppercase">RESETS AT MIDNIGHT</span>
            <div className="text-sm font-black text-amber-500 font-mono flex items-center gap-1 leading-none">
              <Clock size={16} /> {timeLeft || "Awaiting reset"}
            </div>
          </div>
        </div>

        {/* Earned Badges list */}
        <div className="p-6 bg-[#0c1020] border border-slate-800/80 rounded-3xl flex flex-col justify-center space-y-1.5 shadow-xl">
          <span className="text-[10px] font-black tracking-widest text-[#7870ff] uppercase">EARNED BADGES</span>
          <div className="flex flex-wrap gap-1.5">
            {userBadges.map((badge, i) => (
              <span key={i} className="text-[9px] bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-extrabold px-2 py-0.5 rounded-lg">
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* MID PANEL: Visual Weekly progress grid */}
      <div className="p-6 bg-[#0c1020] border border-slate-800/80 rounded-3xl space-y-4 shadow-xl">
        <h3 className="text-xs font-black tracking-widest text-slate-400 uppercase">WEEKLY DRILL CHECKLIST CHALLENGE</h3>
        <div className="grid grid-cols-7 gap-3.5">
          {daysOfWeek.map((day, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-2xl border text-center transition-all ${
                day.active 
                  ? "bg-slate-900 border-indigo-500 shadow-md shadow-indigo-950" 
                  : "bg-slate-950/40 border-slate-900"
              }`}
            >
              <div className="text-[10px] font-black text-indigo-400">{day.name}</div>
              <div className="text-lg font-black text-white my-1">{day.label}</div>
              <div className="flex justify-center mt-1">
                {day.solved ? (
                  <CheckCircle2 size={15} className="text-emerald-400 fill-emerald-500/15" />
                ) : (
                  <AlertCircle size={15} className="text-slate-600" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* LOWER PANEL: Solvable Daily problem container or Video-style transcripts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 flex flex-col bg-[#0c1020] border border-slate-800/80 rounded-3xl overflow-hidden shadow-xl">
          <div className="flex border-b border-slate-900 bg-slate-950/40 p-1">
            <button
              onClick={() => setActiveTab("challenge")}
              className={`flex-1 py-3 text-xs font-black transition-all rounded-lg flex items-center justify-center gap-1.5 cursor-pointer ${
                activeTab === "challenge" ? "bg-[#141b34] text-indigo-400" : "text-slate-500 hover:text-slate-350"
              }`}
            >
              <Flame size={13} /> Active Daily Challenge
            </button>
            <button
              onClick={() => setActiveTab("video_transcript")}
              className={`flex-1 py-3 text-xs font-black transition-all rounded-lg flex items-center justify-center gap-1.5 cursor-pointer ${
                activeTab === "video_transcript" ? "bg-[#141b34] text-indigo-400" : "text-slate-500 hover:text-slate-350"
              }`}
            >
              <PlayCircle size={13} /> Video-Style Walkthrough Transcript
            </button>
          </div>

          <div className="p-6 space-y-4">
            {activeTab === "challenge" ? (
              <div className="space-y-4">
                <span className="text-[9px] bg-rose-500/15 text-rose-450 border border-rose-500/25 px-2 py-0.5 rounded-md font-black">
                  TODAY'S SPECIAL
                </span>
                <h2 className="text-xl font-black text-white">swig_delivery_coord: Coordinates ETA Indexing</h2>
                <p className="text-slate-300 text-xs leading-relaxed">
                  Swiggy has registered delivery coordinates maps indexing overlapping courier locations. You must return an optimal grid layout that minimizes the overall arrival timing for courier vectors.
                </p>

                <div className="space-y-2 border-t border-slate-800/50 pt-4">
                  <h4 className="text-[10px] font-black text-slate-500 tracking-wider">REWARD TARGET DETAILS:</h4>
                  <div className="flex gap-4 text-xs font-semibold text-slate-400">
                    <span>Target Difficulty: <strong className="text-amber-400">Medium</strong></span>
                    <span>XP bounty Reward: <strong className="text-emerald-400 font-extrabold">+150 XP</strong></span>
                  </div>
                </div>

                {solved ? (
                  <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs rounded-2xl flex items-center gap-2">
                    <CheckCircle2 size={16} /> Solution compiled successfully! Reward claimed. Daily streak maintained!
                  </div>
                ) : (
                  <div className="flex gap-3 pt-2">
                    <button
                      onClick={() => onNavigate("problems")}
                      className="py-2.5 px-5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-black rounded-xl transition-all cursor-pointer flex items-center gap-1.5"
                    >
                      Open in Code Workspace <ArrowRight size={13} />
                    </button>
                    <button
                      disabled={solvingState}
                      onClick={handleClaimReward}
                      className="py-2.5 px-4 bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-black rounded-xl transition-all border border-slate-800/80 cursor-pointer flex items-center gap-1"
                    >
                      {solvingState ? <Loader2 size={12} className="animate-spin" /> : null} Solve Instantly (Mock)
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-4 text-slate-300 text-xs leading-relaxed">
                <h3 className="text-sm font-black text-white">Interactive Video-Style Explanation</h3>
                <div className="p-4 bg-slate-950 border border-slate-900 rounded-2xl space-y-3 leading-relaxed font-semibold text-slate-450 border-l-4 border-l-[#7870ff]">
                  <div className="flex items-center gap-2 text-[#7870ff] font-black text-[11px]">
                    <Sparkles size={13} /> DYNAMIC INTERVAL SLIDING RANGE STEP METRICS:
                  </div>
                  <p>
                    "In our video session walkthrough, the key realization lies in keeping a sliding state buffer map indexing candidate courier arrivals. Instead of looping across full arrays, we expand our window R at every step, updating locations. Once capacity constraints exceed load factors, we dynamically increment L to keep aggregates optimal."
                  </p>
                  <p className="text-[11px] font-mono text-emerald-400">
                    Time Complexity proof yields linear linear aggregates: O(N) since left and right pointers slide exactly n steps. Space bounds map coordinates O(K) proportional to distinct food counters.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT SIDE: Dynamic interview variations card lists */}
        <div className="lg:col-span-4 bg-[#0c1020] border border-slate-800/80 rounded-3xl p-6 space-y-4 shadow-xl">
          <div className="flex items-center gap-2 border-b border-rose-950/20 pb-3">
            <BookOpen size={14} className="text-indigo-400" />
            <h4 className="text-xs font-black tracking-widest text-[#7870ff] uppercase">INTERVIEW VARIATIONS</h4>
          </div>
          <p className="text-slate-450 text-[11px] leading-relaxed">
            These variations of Coordinate ETAs have been featured in top technical examinations:
          </p>

          <div className="space-y-3">
            <div className="p-3 bg-slate-950 rounded-2xl border border-slate-900/50 space-y-1">
              <span className="text-[9px] font-mono text-[#FF5B5B] font-bold">META OPTION:</span>
              <div className="text-xs font-extrabold text-white">Batched Delivery Intervals</div>
              <p className="text-[10px] text-slate-400">Involves offline sorting indices before applying greedy overlaps.</p>
            </div>
            <div className="p-3 bg-slate-950 rounded-2xl border border-slate-900/50 space-y-1">
              <span className="text-[9px] font-mono text-indigo-400 font-bold">GOOGLE VARIANT:</span>
              <div className="text-xs font-extrabold text-white">Dynamic Georef Maps</div>
              <p className="text-[10px] text-slate-400">Updates live grid positions using quad-trees or spatial indexing cells.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
