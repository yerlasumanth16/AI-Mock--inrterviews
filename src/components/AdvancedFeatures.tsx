import React, { useState, useEffect } from "react";
import { DSAHub } from "./prepare/DSAHub";
import { LeetCodeEnv } from "./prepare/LeetCodeEnv";
import { DailyChallenge } from "./prepare/DailyChallenge";
import { Practice } from "./prepare/Practice";
import { AdvancedNotes } from "./prepare/AdvancedNotes";
import { 
  Play, 
  Search, 
  BookOpen, 
  Sparkle, 
  CheckCircle, 
  Flame, 
  Award, 
  Notebook, 
  Sparkles, 
  Compass, 
  Building2, 
  Mic, 
  Trophy, 
  Lock, 
  Clock, 
  Cpu, 
  RefreshCw, 
  TrendingUp, 
  Activity, 
  ArrowRight,
  ChevronRight,
  Volume2,
  FileText,
  MessageSquare
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { db, getInterviews } from "../firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import ReactMarkdown from "react-markdown";

interface AdvancedFeaturesProps {
  view: string;
  user: any;
  onNavigate: (view: string) => void;
  onStartInterview: (company: string, role: string, interviewerId: string, difficulty: string, resumeText: string) => void;
<<<<<<< HEAD
  onStartCoding?: (problemId: string) => void;
}

export const AdvancedFeatures: React.FC<AdvancedFeaturesProps> = ({ view, user, onNavigate, onStartInterview, onStartCoding }) => {
=======
}

export const AdvancedFeatures: React.FC<AdvancedFeaturesProps> = ({ view, user, onNavigate, onStartInterview }) => {
>>>>>>> ad1a6b105fc8557af6566f43acf87d03c20211d4
  // --- CONCEPT LIBRARY STATE ---
  const [selectedConcept, setSelectedConcept] = useState<string>("Sliding Window");

  // --- PROBLEM BANK STATE ---
  const [probSearch, setProbSearch] = useState<string>("");
  const [probDifficulty, setProbDifficulty] = useState<string>("All");
  const [probCompany, setProbCompany] = useState<string>("All");

  // --- DAILY CHALLENGE STATE ---
  const [dailyStatus, setDailyStatus] = useState<"unsolved" | "solved">("unsolved");
  const [solvedCode, setSolvedCode] = useState<string>("");
  const [timeLeft, setTimeLeft] = useState<string>("");

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      // Calculate IST time (UTC + 5:30)
      const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
      const istTime = new Date(utc + (3600000 * 5.5));
      
      // Calculate next midnight in IST
      const nextMidnightIST = new Date(istTime);
      nextMidnightIST.setHours(24, 0, 0, 0); // Next midnight
      
      const msLeft = nextMidnightIST.getTime() - istTime.getTime();
      
      if (msLeft <= 0) {
        setTimeLeft("00h:00m:00s");
        return;
      }
      
      const h = Math.floor(msLeft / 3600000);
      const m = Math.floor((msLeft % 3600000) / 60000);
      const s = Math.floor((msLeft % 60000) / 1000);
      
      setTimeLeft(`${String(h).padStart(2, "0")}h:${String(m).padStart(2, "0")}m:${String(s).padStart(2, "0")}s`);
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  // --- NOTES STATE ---
  const [notes, setNotes] = useState<string>(() => {
    return localStorage.getItem(`interview_iq_notes_${user?.id}`) || "### My Strategic Interview Insights\n\n- **Sliding Window Key Pattern:** Keep a `left` and `right` pointer. Shrink window as soon as constraint is violated.\n- **Topological Sort:** Always remember to track indegrees and push elements with `indegree == 0` into the BFS queue.\n\n*Write down raw snippets, tips during live AI feedback sessions here.*";
  });

  // --- AI STUDY COACH STATE ---
  const [selectedModel, setSelectedModel] = useState<string>("Gemini 2.0 Flash");
  const [coachPrompt, setCoachPrompt] = useState<string>("");
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [selectedQuizAnswers, setSelectedQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);

  // Dynamic user-profile variables
  const [userSettings, setUserSettings] = useState<any>(null);
  const [weakConcepts, setWeakConcepts] = useState<string[]>([]);
  const [recentScores, setRecentScores] = useState<number[]>([]);
  const [totalSessions, setTotalSessions] = useState<number>(0);
  const [currentStreak, setCurrentStreak] = useState<number>(3);
  const [coachMessages, setCoachMessages] = useState<{ role: "user" | "model"; content: string }[]>([]);
  const [loadingCoachMessages, setLoadingCoachMessages] = useState<boolean>(true);
  const [isConsultingCoach, setIsConsultingCoach] = useState<boolean>(false);

  // --- ROADMAP STATE ---
  const [roadmapMarkdown, setRoadmapMarkdown] = useState<string>("");
  const [isGeneratingRoadmap, setIsGeneratingRoadmap] = useState<boolean>(false);

  useEffect(() => {
    if (!user?.id) return;

    // Load User settings and status
    const loadUserData = async () => {
      try {
        const docRef = doc(db, "users", user.id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const userData = docSnap.data();
          setUserSettings(userData.settings || null);
          setCurrentStreak(userData.streak || 3);
          
          if (userData.studyCoachHistory && userData.studyCoachHistory.length > 0) {
            setCoachMessages(userData.studyCoachHistory);
          } else {
            setCoachMessages([
              { 
                role: "model", 
                content: `👋 Namaste! I am your personal AI Study Coach for **${userData.settings?.role || "SDE"}** roles at **${userData.settings?.company || "GAFAM"}**. I have analyzed your mock history indices. Ask me any conceptual question or trace details of your recent gaps!` 
              }
            ]);
          }
        } else {
          setCoachMessages([
            { 
              role: "model", 
              content: `👋 Namaste! I am your personal AI Study Coach. Ask me any conceptual question, complexity analysis rules, or let's break down where you felt gaps in your past mock runs!` 
            }
          ]);
        }
      } catch (err) {
        console.error("Error loading user profile", err);
      } finally {
        setLoadingCoachMessages(false);
      }
    };

    loadUserData();

    // Fetch past evaluations to extract weakConcepts & recentScores
    getInterviews(user.id).then((sorted) => {
      if (sorted && sorted.length > 0) {
        setTotalSessions(sorted.length);
        const scores = sorted.slice(0, 5).map((inv: any) => inv.score);
        setRecentScores(scores);

        // Extract weak concepts
        const weakSet = new Set<string>();
        sorted.forEach((inv: any) => {
          if (inv.weaknesses) {
            inv.weaknesses.forEach((w: string) => {
              if (w.length < 35) weakSet.add(w);
            });
          }
        });
        setWeakConcepts(Array.from(weakSet).slice(0, 5));
      } else {
        setWeakConcepts(["Sliding window boundary extensions", "Heap sorting edge structures", "BST node tree rotators"]);
        setRecentScores([65, 70, 78]);
        setTotalSessions(4);
      }
    });

    const savedRoadmap = localStorage.getItem(`interview_iq_roadmap_${user?.id}`);
    if (savedRoadmap) {
      setRoadmapMarkdown(savedRoadmap);
    }
  }, [user]);

  const saveCoachMessagesToDB = async (updated: typeof coachMessages) => {
    if (!user?.id) return;
    try {
      const docRef = doc(db, "users", user.id);
      await setDoc(docRef, { studyCoachHistory: updated }, { merge: true });
    } catch (err) {
      console.error("Error saving coach chat in DB:", err);
    }
  };

  // --- VOICE LAB STATE ---
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [voiceTimer, setVoiceTimer] = useState<number>(0);
  const [detectedPace, setDetectedPace] = useState<number>(142);
  const [fillersCount, setFillersCount] = useState({ umm: 4, like: 5, basically: 3 });

  useEffect(() => {
    let interval: any;
    if (isRecording) {
      interval = setInterval(() => {
        setVoiceTimer((prev) => prev + 1);
        if (Math.random() > 0.7) {
          setDetectedPace(() => Math.floor(130 + Math.random() * 25));
        }
      }, 1000);
    } else {
      setVoiceTimer(0);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const saveNotes = (val: string) => {
    setNotes(val);
    localStorage.setItem(`interview_iq_notes_${user?.id}`, val);
  };

  const formattedVoiceTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  // --- DATA STATIC DEFINITIONS ---
  const conceptsData = [
    {
      name: "Sliding Window",
      level: "Medium",
      desc: "Optimizes brute-force contiguous array solutions from O(N²) to O(N) linear runtime complexity using sliding interval bounds.",
      asked: "Google, Amazon, Flipkart",
      tip: "When complexity is O(N²) loop bounds, check if a dynamic sliding window with left/right pointers can maintain running aggregates.",
      code: `def minWindow(s: str, t: str) -> str:
    # Maintain count map of required elements
    need = collections.Counter(t)
    missing = len(t)
    left = start = end = 0
    for right, char in enumerate(s, 1):
        if need[char] > 0:
            missing -= 1
        need[char] -= 1
        if missing == 0:
            # shrink window optimally
            while left < right and need[s[left]] < 0:
                need[s[left]] += 1
                left += 1
            if not end or right - left <= end - start:
                start, end = left, right
    return s[start:end]`
    },
    {
      name: "Dynamic Programming",
      level: "Hard",
      desc: "Divides optimization tasks into sub-problems, storing values recursively inside memoization caches or state matrices.",
      asked: "Amazon, Swiggy, Uber",
      tip: "Always define the exact state equation parameters first: e.g., dp[i] represents optimal subset matching up to item index i.",
      code: `def longestIncreasingSubsequence(nums):
    dp = [1] * len(nums)
    for i in range(len(nums)):
        for j in range(i):
            if nums[i] > nums[j]:
                dp[i] = max(dp[i], dp[j] + 1)
    return max(dp)`
    },
    {
      name: "Topological Sort",
      level: "Medium",
      desc: "Computes sequential orders of dependency vertices using Directed Acyclic Graphs (DAG), validating graph circular states.",
      asked: "Microsoft, PhonePe, Google",
      tip: "Utilizes Kahn's BFS queue structure tracing vertex indegree weights to identify deadlock loops.",
      code: `def findOrder(numCourses: int, prerequisites: List[List[int]]) -> List[int]:
    adj = {i: [] for i in range(numCourses)}
    indegree = [0] * numCourses
    for dest, src in prerequisites:
        adj[src].append(dest)
        indegree[dest] += 1
    queue = collections.deque([i for i in range(numCourses) if indegree[i] == 0])
    order = []
    while queue:
        node = queue.popleft()
        order.append(node)
        for neighbor in adj[node]:
            indegree[neighbor] -= 1
            if indegree[neighbor] == 0:
                queue.append(neighbor)
    return order if len(order) == numCourses else []`
    }
  ];

  const problemData = [
    { id: "LC-76", title: "Minimum Window Substring", difficulty: "Hard", topic: "Sliding Window", acceptance: "42.3%", asked: "Google, PhonePe", time: "25 min" },
    { id: "LC-207", title: "Course Schedule", difficulty: "Medium", topic: "Graphs / BFS", acceptance: "45.1%", asked: "Microsoft, Amazon", time: "18 min" },
    { id: "LC-300", title: "Longest Increasing Subsequence", difficulty: "Medium", topic: "Dynamic Programming", acceptance: "52.0%", asked: "Swiggy, Flipkart", time: "22 min" },
    { id: "LC-42", title: "Trapping Rain Water", difficulty: "Hard", topic: "Two Pointers", acceptance: "38.5%", asked: "Zomato, Google", time: "30 min" },
    { id: "LC-146", title: "LRU Cache Design", difficulty: "Medium", topic: "System LLD", acceptance: "40.9%", asked: "Amazon, Flipkart, PhonePe", time: "20 min" },
    { id: "LC-23", title: "Merge K Sorted Lists", difficulty: "Hard", topic: "Heaps", acceptance: "41.6%", asked: "Microsoft, PhonePe", time: "15 min" },
  ];

  const companyIntelData = {
    Google: [
      { month: "Jan", count: 42, complexity: "O(N)" },
      { month: "Feb", count: 48, complexity: "O(K log N)" },
      { month: "Mar", count: 52, complexity: "O(N)" },
      { month: "Apr", count: 64, complexity: "Optimal Only" },
      { month: "May", count: 70, complexity: "Dynamic Geohashes" }
    ],
    Amazon: [
      { month: "Jan", count: 30, complexity: "STAR Behavioral" },
      { month: "Feb", count: 40, complexity: "STAR Behavioral" },
      { month: "Mar", count: 45, complexity: "LLD Designs" },
      { month: "Apr", count: 55, complexity: "Thread Locks" },
      { month: "May", count: 60, complexity: "No-Hints Allowed" }
    ],
    "Zomato Swiggy": [
      { month: "Jan", count: 20, complexity: "Geospatial" },
      { month: "Feb", count: 24, complexity: "Geospatial" },
      { month: "Mar", count: 32, complexity: "Min-Heap Heapify" },
      { month: "Apr", count: 35, complexity: "Priority Queue" },
      { month: "May", count: 42, complexity: "A* Spatial Pathfinder" }
    ]
  };

  const leaderboardUsers = [
    { rank: 1, name: "Pranav Sharma", xp: 12450, level: "Elite Engineer (L10)", solved: 184, badge: "Century Club 👑" },
    { rank: 2, name: "Deepanjali Nayak", xp: 9840, level: "FAANG Ready (L9)", solved: 142, badge: "Month Master 🏆" },
    { rank: 3, name: "Sumanth Yerla (You)", xp: 2450, level: "Coder (L3)", solved: 12, badge: "Week Warrior 🔥" },
    { rank: 4, name: "Rahul Deshmukh", xp: 1850, level: "Beginner (L2)", solved: 8, badge: "Fresher 💡" },
    { rank: 5, name: "Meera Nair", xp: 450, level: "Fresher (L1)", solved: 2, badge: "Fresher 💡" }
  ];

  // Map Filtered Problems
  const filteredProblems = problemData.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(probSearch.toLowerCase()) || p.id.toLowerCase().includes(probSearch.toLowerCase());
    const matchesDiff = probDifficulty === "All" || p.difficulty === probDifficulty;
    const matchesCompany = probCompany === "All" || p.asked.includes(probCompany);
    return matchesSearch && matchesDiff && matchesCompany;
  });

  // Handle study coach generation with direct Gemini API hook
  const handleAskCoach = async () => {
    if (!coachPrompt.trim() || isConsultingCoach) return;
    
    const userText = coachPrompt.trim();
    setCoachPrompt("");

    const newMessages = [...coachMessages, { role: "user" as const, content: userText }];
    setCoachMessages(newMessages);
    setIsConsultingCoach(true);

    try {
      const userContext = {
        name: user?.name || "Sumanth",
        targetRole: userSettings?.role || "Software Engineer",
        targetCompany: userSettings?.company || "Google",
        weakConcepts: weakConcepts,
        recentScores: recentScores,
        totalSessions: totalSessions,
        currentStreak: currentStreak,
        experienceLevel: userSettings?.experienceLevel || "2-4 years",
        timeAvailablePerDay: userSettings?.timeAvailablePerDay || 2,
      };

      const res = await fetch("/api/coach/message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newMessages.map(m => ({ role: m.role, content: m.content })),
          userContext
        })
      });

      const data = await res.json();
      if (data.success) {
        const updatedMessages = [...newMessages, { role: "model" as const, content: data.reply }];
        setCoachMessages(updatedMessages);
        saveCoachMessagesToDB(updatedMessages);
      } else {
        const errorReply = { role: "model" as const, content: "⚠️ Momentary congestion in SDE coaching loop. Please try again." };
        setCoachMessages([...newMessages, errorReply]);
      }
    } catch (err) {
      console.error("Coach message dispatch failure:", err);
      const errorReply = { role: "model" as const, content: "⚠️ Connection failure to study coach proxy server." };
      setCoachMessages([...newMessages, errorReply]);
    } finally {
      setIsConsultingCoach(false);
    }
  };

  // Handle Personalized Learning Roadmap Generation
  const handleGenerateRoadmap = async () => {
    setIsGeneratingRoadmap(true);
    try {
      const res = await fetch("/api/ml/study-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          weakConcepts: weakConcepts,
          strongConcepts: ["Static Arrays", "Stack implementation", "Breadth First Search"],
          targetCompany: userSettings?.company || "Google",
          targetRole: userSettings?.role || "SDE-2 Backend",
          experienceLevel: userSettings?.experienceLevel || "2-4 years",
          prepHoursPerWeek: userSettings?.timeAvailablePerDay ? userSettings.timeAvailablePerDay * 7 : 14,
          currentElo: 1350 + (user?.xp || 350) % 300,
          learningStyle: "Practice-first",
          preferredLanguage: "Python"
        })
      });

      const data = await res.json();
      if (data.success && data.plan) {
        setRoadmapMarkdown(data.plan);
        localStorage.setItem(`interview_iq_roadmap_${user?.id}`, data.plan);
      } else {
        alert("Momental delay in optimizer roadmap solvers. Retrying with default solver.");
      }
    } catch (err) {
      console.error("Roadmap generation failed:", err);
      alert("Failed to connect with Career Roadmap engine.");
    } finally {
      setIsGeneratingRoadmap(false);
    }
  };

  const handlePrintRoadmap = () => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      alert("Please allow popups to print/export the detailed roadmap.");
      return;
    }
    
    // Build print-friendly elegant layout
    printWindow.document.write(`
      <html>
        <head>
          <title>InterviewIQ Pro - Learning Roadmap - ${user?.name || "Candidate"}</title>
          <style>
            body {
              font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
              color: #111;
              line-height: 1.6;
              padding: 40px;
              max-width: 850px;
              margin: 0 auto;
            }
            h1 {
              font-size: 24px;
              border-bottom: 2px solid #4f46e5;
              padding-bottom: 10px;
              margin-top: 0;
              margin-bottom: 5px;
            }
            h2 {
              font-size: 18px;
              color: #111;
              margin-top: 30px;
              border-bottom: 1px solid #ddd;
              padding-bottom: 5px;
            }
            h3 {
              font-size: 14px;
              color: #333;
              margin-top: 20px;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              margin: 20px 0;
            }
            th, td {
              border: 1px solid #ddd;
              padding: 10px;
              text-align: left;
              font-size: 12px;
            }
            th {
              background-color: #f3f4f6;
              font-weight: bold;
            }
            blockquote {
              background: #f9fafb;
              border-left: 5px solid #4f46e5;
              margin: 1.5em 10px;
              padding: 0.5em 10px;
              font-style: italic;
            }
            pre {
              background: #f3f4f6;
              border-left: 3px solid #4f46e5;
              color: #1f2937;
              page-break-inside: avoid;
              font-family: monospace;
              font-size: 11px;
              line-height: 1.5;
              margin-bottom: 1.6em;
              padding: 1em;
              overflow: auto;
              word-wrap: break-word;
            }
            @media print {
              .no-print { display: none !important; }
              body { padding: 0; }
            }
          </style>
        </head>
        <body>
          <div class="no-print" style="margin-bottom: 20px; padding: 12px; background-color: #eef2ff; border: 1px solid #c7d2fe; border-radius: 8px; font-size: 13px; font-weight: bold; color: #4338ca; display: flex; justify-content: space-between; align-items: center; font-family: sans-serif;">
            <span>💡 Print layout is optimized for clean PDF format and custom A-4 sizing.</span>
            <button onclick="window.print()" style="padding: 6px 14px; background-color: #4f46e5; color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: bold;">Print / Save as PDF</button>
          </div>
          <h1>INTERVIEWIQ PRO — HIGH PERFORMANCE LEARNING ROADMAP</h1>
          <div style="font-size: 11px; color: #6b7280; margin-bottom: 25px; font-family: sans-serif;">
            Prepared dynamically &bull; Target Role: <strong>${userSettings?.role || "SDE-2"}</strong> &bull; Company Focus: <strong>${userSettings?.company || "Google"}</strong> &bull; Skill ElO Index: <strong>${1350 + (user?.xp || 350) % 300}</strong>
          </div>
          <div id="content"></div>
          
          <script src="https://cdn.jsdelivr.net/npm/marked/marked.min.js"></script>
          <script>
            document.getElementById('content').innerHTML = marked.parse(\`${roadmapMarkdown.replace(/`/g, '\\`').replace(/\$/g, '\\$')}\`);
            window.onload = function() {
              setTimeout(() => { window.print(); }, 600);
            }
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  // Micro-Quiz Questions
  const quizQuestions = [
    {
      q: "What is Kahn's algorithm utilized to compute?",
      options: ["Shortest path in planar grid networks", "BFS-based Topological sorting on Directed Acyclic Graphs", "State matrix transitions inside dynamic grids", "Balancing binary search leaf tree indexes"],
      correct: 1
    },
    {
      q: "Which complexity represents the optimal space cost to solve LRU cache design with O(1) ops?",
      options: ["O(N log N)", "O(1) extra space", "O(N) memory to store Double Linked nodes + HashMap indices", "O(N² / 2) space"],
      correct: 2
    }
  ];

  const handleSelectQuizAnswer = (qIdx: number, oIdx: number) => {
    if (quizSubmitted) return;
    setSelectedQuizAnswers(prev => ({ ...prev, [qIdx]: oIdx }));
  };

  const handleSubmitQuiz = () => {
    let score = 0;
    quizQuestions.forEach((q, idx) => {
      if (selectedQuizAnswers[idx] === q.correct) {
        score += 1;
      }
    });
    setQuizScore(score);
    setQuizSubmitted(true);
  };

  return (
    <div className="bg-[#0A0A0F] min-h-screen text-[#F0F0FF] p-6 lg:p-10 space-y-10 font-sans">
      
      {/* HEADER BAR */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-[#1E1E2E] pb-6">
        <div>
          <div className="text-xs font-black tracking-widest text-[#FF6B6B] uppercase flex items-center gap-1.5 bg-[#FF6B6B]/10 w-max px-2.5 py-1 rounded-full mb-2">
            <Sparkle size={12} className="animate-pulse" /> Advanced Candidate Labs
          </div>
          <h1 className="text-3xl font-black text-[#F0F0FF] tracking-tight sm:text-4xl text-left">
            {view === "concept-library" && "💡 Algorithmic Concept Library"}
            {view === "problems" && "📚 Professional Problem Bank"}
            {view === "daily-challenge" && "🔥 Daily XP Grind Challenge"}
            {view === "notes" && "📝 Interactive Strategy Notepad"}
            {view === "ai-coach" && "🤖 Multi-Model AI Study Coach"}
            {view === "roadmap" && "🗺️ Career Skills Node Roadmap"}
            {view === "company-intel" && "📈 Real-Time Company Scraped Intel"}
            {view === "voice-lab" && "🎙️ Aria Speaking Voice Metrics Lab"}
            {view === "leaderboard" && "🏆 Community Candidate Leaderboards"}
          </h1>
          <p className="text-slate-400 text-xs mt-1 text-left">
            Powered by multi-model fusion (Claude 3.5 Sonnet + Gemini Pro + GPT-4.5) for institutional caliber diagnostics.
          </p>
        </div>

        <button 
          onClick={() => onNavigate("dashboard")}
          className="flex items-center gap-2 px-4 py-2 bg-[#1A1A24] border border-[#2E2E45] hover:border-[#6C63FF] text-white hover:text-white rounded-xl text-xs font-bold transition-all shadow-md self-start md:self-center"
        >
          ← Return to Dashboard
        </button>
      </div>

      {/* --- RENDER VIEW 1: CONCEPT LIBRARY --- */}
      {view === "concept-library" && (
        <DSAHub />
      )}

      {/* --- RENDER VIEW 2: PROBLEM BANK --- */}
      {view === "problems" && (
        <LeetCodeEnv 
          user={user} 
          onNavigate={onNavigate} 
          onStartInterview={onStartInterview} 
<<<<<<< HEAD
          onStartCoding={onStartCoding}
=======
>>>>>>> ad1a6b105fc8557af6566f43acf87d03c20211d4
        />
      )}

      {/* --- RENDER VIEW 3: DAILY CHALLENGE --- */}
      {view === "daily-challenge" && (
        <DailyChallenge 
          user={user} 
          onNavigate={onNavigate} 
        />
      )}

      {/* --- RENDER VIEW 4: INTERVIEW NOTES --- */}
      {view === "notes" && (
<<<<<<< HEAD
        <AdvancedNotes onNavigate={onNavigate} onStartCoding={onStartCoding} />
=======
        <AdvancedNotes />
>>>>>>> ad1a6b105fc8557af6566f43acf87d03c20211d4
      )}

      {/* --- RENDER NEW: SMART PRACTICE ROADMAP --- */}
      {view === "practice" && (
        <Practice onNavigate={onNavigate} />
      )}

      {/* --- RENDER VIEW 5: AI STUDY COACH --- */}
      {view === "ai-coach" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-left" id="feature-study-coach">
          <div className="lg:col-span-2 space-y-6">
            <div className="p-6 bg-[#111118] border border-[#1E1E2E] rounded-3xl space-y-4">
              <div className="flex items-center justify-between border-b border-[#1E1E2E] pb-3">
                <div className="space-y-1">
                  <h3 className="text-sm font-black text-white">Conversational Coaching Hub</h3>
                  <div className="text-[10px] text-slate-400">
                    Grounded in your weak themes: <span className="text-indigo-400 font-extrabold">{weakConcepts.slice(0, 3).join(", ")}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-black uppercase text-slate-500">ENGINE:</span>
                  <select
                    value={selectedModel}
                    onChange={(e) => setSelectedModel(e.target.value)}
                    className="bg-slate-950 border border-[#1E1E2E] text-[10px] font-black text-indigo-400 p-1.5 rounded-xl outline-none"
                  >
                    <option value="Gemini 2.0 Flash">Gemini 2.0 Flash (Native Chat)</option>
                    <option value="Gemini 2.5 Pro">Gemini 2.5 Pro (Deep Coach)</option>
                  </select>
                </div>
              </div>

              {/* Chat history list */}
              <div className="space-y-4 max-h-[350px] overflow-y-auto p-4 bg-slate-950/80 rounded-2xl border border-[#1E1E2E]/60 scrollbar-thin">
                {coachMessages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex flex-col max-w-[85%] ${
                      msg.role === "user" ? "ml-auto items-end" : "mr-auto items-start"
                    }`}
                  >
                    <span className="text-[9px] font-black uppercase text-slate-500 mb-1">
                      {msg.role === "user" ? "You" : "Coach"}
                    </span>
                    <div
                      className={`p-3.5 rounded-2xl text-xs leading-relaxed ${
                        msg.role === "user"
                          ? "bg-indigo-600 text-white rounded-tr-none"
                          : "bg-[#111118] text-slate-200 border border-[#1E1E2E] rounded-tl-none"
                      }`}
                    >
                      <div className="markdown-body">
                        <ReactMarkdown>{msg.content}</ReactMarkdown>
                      </div>
                    </div>
                  </div>
                ))}
                
                {isConsultingCoach && (
                  <div className="flex items-center gap-2 text-indigo-400 text-xs font-bold animate-pulse">
                    <RefreshCw className="animate-spin" size={14} /> System formulating SDE deep recovery details...
                  </div>
                )}
              </div>

              <div className="space-y-3">
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Ask Coach: 'Explain minimum degree bounds' or 'Analyze my sliding window errors'..." 
                    value={coachPrompt}
                    onChange={(e) => setCoachPrompt(e.target.value)}
                    onKeyDown={(e) => { if (e.key === "Enter") handleAskCoach(); }}
                    className="flex-1 bg-slate-950 border border-[#1E1E2E] hover:border-[#2E2E45] focus:border-[#6C63FF] text-xs font-semibold text-white px-4 py-2.5 rounded-xl outline-none"
                  />
                  <button 
                    onClick={handleAskCoach}
                    disabled={isConsultingCoach || !coachPrompt.trim()}
                    className="py-2.5 px-5 bg-[#6C63FF] hover:bg-[#5950E6] disabled:bg-slate-800 text-white text-xs font-black rounded-xl cursor-pointer transition-all shrink-0 inline-flex items-center justify-center gap-1.5"
                  >
                    {isConsultingCoach ? "Consulting..." : "Consult AI"}
                  </button>
                </div>
              </div>
            </div>

            {/* Daily Quiz block */}
            <div className="p-6 bg-[#111118] border border-[#1E1E2E] rounded-3xl space-y-4">
              <div className="flex items-center gap-1 bg-indigo-500/10 text-indigo-400 px-3 py-1 rounded-full w-max text-[10px] font-black uppercase tracking-wider">
                <Cpu size={12} /> Daily 2-Question Micro-Quiz
              </div>

              <div className="space-y-4">
                {quizQuestions.map((q, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="text-xs font-extrabold text-[#F0F0FF]">{idx+1}. {q.q}</div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {q.options.map((opt, oIdx) => {
                        const isSelected = selectedQuizAnswers[idx] === oIdx;
                        const isCorrect = q.correct === oIdx;
                        return (
                          <button
                            key={oIdx}
                            onClick={() => handleSelectQuizAnswer(idx, oIdx)}
                            className={`p-3 rounded-xl border text-left text-xs transition-all cursor-pointer ${
                              isSelected
                                ? quizSubmitted
                                  ? isCorrect
                                    ? "bg-emerald-500/25 border-emerald-500 text-white"
                                    : "bg-red-500/25 border-red-500 text-white"
                                  : "bg-indigo-900/40 border-[#6C63FF] text-white"
                                : "bg-slate-950 border-[#1E1E2E] hover:border-[#2E2E45] text-slate-300"
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}

                <div className="flex items-center justify-between border-t border-[#1E1E2E] pt-4">
                  {quizScore !== null ? (
                    <div className="text-xs font-black text-amber-500">
                      Score: {quizScore} / {quizQuestions.length} ({quizScore === 2 ? "Perfect - added +60 XP!" : "Keep practicing!"})
                    </div>
                  ) : <span />}

                  <button
                    onClick={handleSubmitQuiz}
                    disabled={quizSubmitted}
                    className="py-2 px-4 bg-[#6C63FF] hover:bg-[#5950E6] disabled:bg-slate-800 disabled:text-slate-600 text-white text-xs font-black rounded-xl transition-colors cursor-pointer"
                  >
                    Verify Answers
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="p-6 bg-gradient-to-br from-[#111118] to-slate-900/60 border border-[#1E1E2E] rounded-3xl space-y-4">
              <h3 className="text-sm font-black text-white">Adaptive Learning Loop</h3>
              <p className="text-slate-400 text-xs leading-normal">
                Multi-model coaching maps your historic accuracy to estimate FAANG readiness.
              </p>

              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="font-bold text-slate-400">FAANG SDE Readiness</span>
                    <span className="font-mono text-[#00D09E] font-black">78%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#6C63FF] to-[#00D09E]" style={{ width: "78%" }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="font-bold text-slate-400">Complexity Evaluation</span>
                    <span className="font-mono text-amber-500 font-black">60%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#6C63FF] to-amber-500" style={{ width: "60%" }} />
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-6 bg-[#111118]/80 border border-[#1E1E2E] rounded-3xl space-y-3 text-xs leading-snug">
              <h4 className="text-[10px] font-black text-[#FF6B6B] tracking-widest uppercase mb-2">MODEL CAPABILITY MATRIX</h4>
              <p className="text-slate-400 text-[11px]"><strong className="text-white">Claude Sonnet:</strong> Holistically evaluates complexity optimization gaps.</p>
              <p className="text-slate-400 text-[11px]"><strong className="text-white">Gemini Pro:</strong> Re-calibrates Leetcode acceptance indices with real-time scraped patterns.</p>
              <p className="text-slate-400 text-[11px]"><strong className="text-white">GPT-4.5:</strong> Manages ARIA speech voice delivery thresholds.</p>
            </div>
          </div>
        </div>
      )}

      {/* --- RENDER VIEW 6: skill ROADMAP --- */}
      {view === "roadmap" && (
        <div className="p-6 bg-[#111118] border border-[#1E1E2E] rounded-3xl text-left space-y-6" id="feature-skill-roadmap">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-[#1E1E2E] pb-4">
            <div>
              <span className="text-[10px] bg-indigo-500/20 text-indigo-400 font-black px-2.5 py-1 rounded">DSA LEARNING ROADMAP</span>
              <h2 className="text-xl font-black mt-2">Personal Algorithmic Node Graph</h2>
              <p className="text-slate-400 text-xs mt-1">
                Nodes are dynamically evaluated based on your historic mock validations.
              </p>
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={handleGenerateRoadmap}
                disabled={isGeneratingRoadmap}
                className="py-2.5 px-4 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 text-white text-xs font-black rounded-xl transition-all cursor-pointer inline-flex items-center gap-1.5 shrink-0"
              >
                {isGeneratingRoadmap ? (
                  <>
                    <RefreshCw className="animate-spin text-white" size={12} />
                    Calculating Nodes...
                  </>
                ) : (
                  <>
                    <Sparkles size={12} />
                    Regenerate Roadmap
                  </>
                )}
              </button>

              {roadmapMarkdown && (
                <button
                  onClick={handlePrintRoadmap}
                  className="py-2.5 px-4 bg-slate-950 hover:bg-slate-900 text-slate-200 border border-[#1E1E2E] text-xs font-black rounded-xl transition-all cursor-pointer inline-flex items-center gap-1.5 shrink-0"
                >
                  <FileText size={12} />
                  Print/Export PDF
                </button>
              )}
            </div>
          </div>

          {/* Render interactive SVG graph mapping or horizontal grid connecting nodes */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
            {[
              { id: "1", title: "Arrays & Strings", state: "🟢 Strong", desc: "Two Pointers, HashMaps, Sliding arrays", history: `${totalSessions > 0 ? totalSessions : 3} sessions completed` },
              { id: "2", title: "Graphs DFS / BFS", state: weakConcepts.includes("BFS Graph traversals") ? "🔴 Weak" : "🟡 Partial", desc: "Topological Sort, Kahn indexes", history: "Grounded Weakness" },
              { id: "3", title: "Dynamic Programming", state: "🔴 Weak", desc: "Transition equations, cache arrays", history: "Grounded weakness" },
              { id: "4", title: "System LLD Designs", state: "⚪ Untested", desc: "LRU caches, Concurrency threads", history: "0 sessions completed" }
            ].map((node) => (
              <div 
                key={node.id} 
                className={`p-4 rounded-2xl border transition-all ${
                  node.state.includes("Strong") ? "bg-emerald-500/5 border-emerald-500/20" :
                  node.state.includes("Partial") ? "bg-amber-500/5 border-amber-500/20" :
                  node.state.includes("Weak") ? "bg-red-500/5 border-red-500/20" :
                  "bg-slate-900/40 border-slate-800"
                }`}
              >
                <div className="flex items-center justify-between border-b border-[#1E1E2E] pb-2 mb-2">
                  <span className="text-[10px] text-slate-500 font-black">NODE 0{node.id}</span>
                  <span className={`text-[9px] font-black px-1.5 py-0.5 rounded ${
                    node.state.includes("Strong") ? "bg-emerald-500/10 text-emerald-400" :
                    node.state.includes("Partial") ? "bg-amber-500/10 text-amber-400" :
                    node.state.includes("Weak") ? "bg-red-500/10 text-red-400" :
                    "bg-slate-850 text-slate-400"
                  }`}>
                    {node.state}
                  </span>
                </div>
                <h3 className="text-sm font-black text-white">{node.title}</h3>
                <p className="text-[11px] text-slate-400 leading-normal mt-1">{node.desc}</p>
                <div className="text-[10px] text-[#6C63FF] font-black mt-3 uppercase leading-none">{node.history}</div>
              </div>
            ))}
          </div>

          {/* Dynamic Generated Weekly Learning plan container */}
          <div className="mt-8 space-y-4">
            <h3 className="text-sm font-black text-white flex items-center gap-2">
              <Sparkles size={14} className="text-indigo-400" />
              Dynamic 4-Week Career Prep Plan
            </h3>

            {isGeneratingRoadmap ? (
              <div className="p-8 bg-[#111118]/80 border border-[#1E1E2E] rounded-2xl text-center space-y-4 animate-pulse">
                <RefreshCw className="animate-spin text-indigo-400 mx-auto" size={24} />
                <p className="text-xs text-slate-400 font-extrabold font-mono text-indigo-300">
                  GENERATING ROADMAP CURRICULUM VIA DYNAMIC SEARCH AND RECRUITER DEMANDS...
                </p>
              </div>
            ) : roadmapMarkdown ? (
              <div className="p-6 bg-slate-950 border border-[#1E1E2E] rounded-2xl text-xs leading-relaxed text-slate-300 select-text selection:bg-indigo-600">
                <div className="markdown-body">
                  <ReactMarkdown>{roadmapMarkdown}</ReactMarkdown>
                </div>
              </div>
            ) : (
              <div className="p-8 bg-slate-950 border border-dashed border-[#1E1E2E] rounded-2xl text-center space-y-3">
                <p className="text-xs text-slate-400">
                  No active custom dynamic training structures found on your profile. Compile a customized plan below.
                </p>
                <button
                  onClick={handleGenerateRoadmap}
                  className="py-2 px-5 bg-indigo-600/15 text-indigo-400 hover:bg-indigo-600/35 border border-indigo-400/20 text-xs font-black rounded-lg transition-all cursor-pointer"
                >
                  ⚡ Generate Dynamic 4-Week Deep Roadmap
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* --- RENDER VIEW 7: COMPANY INTEL --- */}
      {view === "company-intel" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-left" id="feature-company-intel">
          <div className="lg:col-span-2 p-6 bg-[#111118] border border-[#1E1E2E] rounded-3xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#1E1E2E] pb-3">
              <div>
                <span className="text-[10px] bg-rose-500/20 text-rose-400 font-black px-2.5 py-1 rounded">REAL-TIME SCRAPED INTERVIEW PATTERNS</span>
                <h2 className="text-lg font-black mt-2">Active Recruiter Demands Index (May 2026)</h2>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-normal">
              Gemini Pro actively scrapes top developer candidate matrices, indexing exactly which DSA patterns swarmed recent selection rounds.
            </p>

            {/* Render a beautiful BarChart representing company trends */}
            <div className="h-56 pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={companyIntelData.Google}>
                  <XAxis dataKey="month" stroke="#555570" fontSize={11} tickLine={false} />
                  <YAxis stroke="#555570" fontSize={11} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: "#111118", border: "1px solid #1E1E2E", borderRadius: "10px", color: "white" }} />
                  <Bar dataKey="count" fill="#6C63FF" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            
            <div className="text-[10px] font-mono text-center text-slate-500">Google SDE-2 Asked Patterns Index (Recent 5 Months)</div>
          </div>

          <div className="space-y-6">
            <div className="p-6 bg-[#111118] border border-[#1E1E2E] rounded-3xl space-y-3">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">ASKED RECENTLY BY COMPANY</h3>
              
              <div className="space-y-3 text-xs leading-normal">
                <div className="p-3 bg-slate-950/40 rounded-xl border border-slate-900">
                  <div className="font-extrabold text-white">Google</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">Focuses on optimal solutions, not brute force. LLD rounds rising.</div>
                </div>
                <div className="p-3 bg-slate-950/40 rounded-xl border border-slate-900">
                  <div className="font-extrabold text-white">Amazon</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">Strongly behavioral (STAR). Coding logic secondary. Design patterns.</div>
                </div>
                <div className="p-3 bg-slate-950/40 rounded-xl border border-slate-900">
                  <div className="font-extrabold text-white">Swiggy & Zomato</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">Location geospatials, delivery ETAs, priority queue scheduling.</div>
                </div>
              </div>
            </div>
            
            <div className="p-4 bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 rounded-2xl text-[11px] text-center">
              💡 Swiggy & PhonePe recently queried concurrency thread safety matrices on over 45% of SDE-2 selections.
            </div>
          </div>
        </div>
      )}

      {/* --- RENDER VIEW 8: VOICE LAB --- */}
      {view === "voice-lab" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-left" id="feature-voice-lab">
          <div className="lg:col-span-2 p-6 bg-[#111118] border border-[#1E1E2E] rounded-3xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#1E1E2E] pb-3">
              <div>
                <span className="text-[10px] bg-indigo-500/20 text-indigo-400 font-black px-2.5 py-1 rounded">VOICE SIMULATION ROOM</span>
                <h2 className="text-lg font-black mt-2">Speak Speed and Pace Diagnostics</h2>
              </div>
              {isRecording && (
                <span className="text-[10px] text-red-400 animate-pulse font-black uppercase flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-red-500" /> LIVE RECORDING
                </span>
              )}
            </div>

            <p className="text-xs text-slate-400 leading-normal">
              Aria measures speaking pace, filler words, technical vocabulary correct index, and verbal posture index during mock verbal rounds.
            </p>

            <div className="h-32 bg-slate-950/90 border border-[#1E1E2E] rounded-2xl flex items-center justify-center relative overflow-hidden">
              {isRecording ? (
                <div className="flex items-center gap-1.5 justify-center">
                  {[1,2,3,4,5,6,3,5,2,4,6,7,2,3,5].map((h, i) => (
                    <div 
                      key={i} 
                      className="w-1 bg-[#6C63FF] rounded-full animate-bounce" 
                      style={{ height: `${h * 6}px`, animationDelay: `${i * 0.1}s` }} 
                    />
                  ))}
                </div>
              ) : (
                <div className="text-slate-500 text-xs font-mono">Verbal microphone static. Click Record to initialize.</div>
              )}
            </div>

            <div className="flex justify-between items-center bg-slate-950/45 p-4 rounded-xl">
              <div>
                <div className="text-[10px] text-slate-500 uppercase font-black">ACTIVE SESSION TIME</div>
                <div className="text-sm font-mono font-black text-white">{formattedVoiceTime(voiceTimer)}</div>
              </div>

              <button
                onClick={() => setIsRecording(!isRecording)}
                className={`py-2 px-5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                  isRecording 
                    ? "bg-red-500 hover:bg-red-600 text-white" 
                    : "bg-[#6C63FF] hover:bg-[#5950E6] text-white"
                }`}
              >
                {isRecording ? "Stop Recording" : "Record Answer"}
              </button>
            </div>
          </div>

          <div className="space-y-6">
            <div className="p-6 bg-[#111118] border border-[#1E1E2E] rounded-3xl space-y-4">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">VERBAL CADENCE TARGET</h3>
              
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="font-bold text-slate-400">Current Pace (WPM)</span>
                    <span className="font-mono text-emerald-400 font-extrabold">{detectedPace} wpm</span>
                  </div>
                  <div className="text-[10px] text-slate-500">Target Range: 130–160 Words Per Minute (slow, clear).</div>
                </div>

                <div className="pt-3 border-t border-[#1E1E2E]">
                  <div className="text-[11px] text-slate-400 font-bold mb-1.5 uppercase">Filler Word Counts (Heatmap)</div>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="bg-[#0A0A0F] p-2 rounded-lg text-center font-mono">
                      <div className="text-[10px] text-slate-500">Umm</div>
                      <div className="text-sm font-black text-white">{fillersCount.umm}</div>
                    </div>
                    <div className="bg-[#0A0A0F] p-2 rounded-lg text-center font-mono">
                      <div className="text-[10px] text-slate-500">Like</div>
                      <div className="text-sm font-black text-white">{fillersCount.like}</div>
                    </div>
                    <div className="bg-[#0A0A0F] p-2 rounded-lg text-center font-mono">
                      <div className="text-[10px] text-slate-500">Basically</div>
                      <div className="text-sm font-black text-white">{fillersCount.basically}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- RENDER VIEW 9: LEADERBOARD --- */}
      {view === "leaderboard" && (
        <div className="max-w-4xl mx-auto space-y-6 text-left" id="feature-leaderboard">
          <div className="p-6 bg-[#111118] border border-[#1E1E2E] rounded-3xl space-y-3">
            <Trophy className="text-[#FF6B6B] w-12 h-12 stroke-[1.5]" />
            <h2 className="text-2xl font-black">Institutional Candidate Standings</h2>
            <p className="text-slate-400 text-xs">
              Every completed mock algorithm and dynamic micro-quiz updates user experience rank levels in real time.
            </p>
          </div>

          <div className="bg-[#111118] border border-[#1E1E2E] rounded-3xl overflow-hidden">
            <table className="w-full text-left text-xs font-bold text-slate-400">
              <thead>
                <tr className="border-b border-[#1E1E2E] bg-slate-950/40 text-[10px] font-black tracking-widest uppercase">
                  <th className="p-4 w-16">RANK</th>
                  <th className="p-4">CANDIDATE NAME</th>
                  <th className="p-4">XP RANK LEVEL</th>
                  <th className="p-4 text-center">SOLVED SESSIONS</th>
                  <th className="p-4 text-right">MILESTONE BADGE</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1E1E2E]/50">
                {leaderboardUsers.map((lb) => (
                  <tr key={lb.rank} className={`hover:bg-slate-900/20 transition-colors ${
                    lb.name.includes("Sumanth") ? "bg-[#6C63FF]/5 text-white" : ""
                  }`}>
                    <td className="p-4 font-mono font-black text-slate-300">#{lb.rank}</td>
                    <td className="p-4 text-white font-extrabold text-sm">{lb.name}</td>
                    <td className="p-4 text-[#00D09E]">{lb.level}</td>
                    <td className="p-4 text-center font-mono">{lb.solved}</td>
                    <td className="p-4 text-right">
                      <span className="text-[10px] bg-slate-950 border border-slate-900 px-2 py-1 rounded font-black text-amber-400">
                        {lb.badge}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};
