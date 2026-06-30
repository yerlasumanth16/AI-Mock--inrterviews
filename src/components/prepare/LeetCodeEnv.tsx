import React, { useState, useEffect } from "react";
import Editor from "@monaco-editor/react";
import ReactMarkdown from "react-markdown";
import { 
  Play, 
  Send, 
  ArrowLeft, 
  MessageSquare, 
  Terminal, 
  CheckCircle, 
  XCircle, 
  Sparkles, 
  BookOpen, 
  HelpCircle, 
  Loader2, 
  Code, 
  FileText, 
  RefreshCw, 
  Filter, 
  TrendingUp, 
  Layers 
} from "lucide-react";
import { PracticeProblem } from "../../types";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase";

const DEFAULT_PROBLEMS: PracticeProblem[] = [
  {
    id: "LC-76",
    title: "Minimum Window Substring",
    difficulty: "Hard",
    topic: "Sliding Window",
    acceptance: "42.3%",
    asked: "Google, PhonePe, Microsoft",
    timeLimit: "30 min",
    packages: "50 LPA+",
    description: `Given two strings \`s\` and \`t\` of lengths \`m\` and \`n\` respectively, return the minimum window substring of \`s\` such that every character in \`t\` (including duplicates) is included in the window. If there is no such substring, return the empty string \`""\`.

The test cases will be generated such that the answer is unique.`,
    constraints: [
      "m == s.length, n == t.length",
      "1 <= m, n <= 10^5",
      "s and t consist of uppercase and lowercase English letters."
    ],
    examples: [
      {
        input: 's = "ADOBECODEBANC", t = "ABC"',
        output: '"BANC"',
        explanation: 'The minimum window substring "BANC" includes \'A\', \'B\', and \'C\' from string t.'
      },
      {
        input: 's = "a", t = "a"',
        output: '"a"',
        explanation: "The entire string s is the minimum window."
      }
    ],
    starterCode: {
      python: `class Solution:\n    def minWindow(self, s: str, t: str) -> str:\n        # Write your O(N) optimized code here\n        pass`,
      javascript: `/**\n * @param {string} s\n * @param {string} t\n * @return {string}\n */\nvar minWindow = function(s, t) {\n    // Implement sliding window\n    return "";\n};`,
      typescript: `function minWindow(s: string, t: string): string {\n    // Implement optimal sliding window here\n    return "";\n}`,
      cpp: `class Solution {\npublic:\n    string minWindow(string s, string t) {\n        // Code goes here\n        return "";\n    }\n};`,
      java: `class Solution {\n    public String minWindow(String s, String t) {\n        // Code goes here\n        return "";\n    }\n}`
    },
    testCases: [
      { input: '"ADOBECODEBANC" "ABC"', output: '"BANC"' },
      { input: '"a" "a"', output: '"a"' }
    ]
  },
  {
    id: "LC-207",
    title: "Course Schedule",
    difficulty: "Medium",
    topic: "Graphs / BFS",
    acceptance: "45.1%",
    asked: "Microsoft, Amazon, Atlassian",
    timeLimit: "20 min",
    packages: "30 LPA+",
    description: `There are a total of \`numCourses\` courses you have to take, labeled from \`0\` to \`numCourses - 1\`. You are given an array \`prerequisites\` where \`prerequisites[i] = [ai, bi]\` indicates that you must take course \`bi\` first if you want to take course \`ai\`.

Return \`true\` if you can finish all courses. Otherwise, return \`false\`.`,
    constraints: [
      "1 <= numCourses <= 2000",
      "0 <= prerequisites.length <= 5000",
      "prerequisites[i].length == 2",
      "All prerequisites pairs are unique."
    ],
    examples: [
      {
        input: "numCourses = 2, prerequisites = [[1,0]]",
        output: "true",
        explanation: "To take course 1 you should have finished course 0. So it is possible."
      },
      {
        input: "numCourses = 2, prerequisites = [[1,0],[0,1]]",
        output: "false",
        explanation: "To take course 1 you should have finished course 0, and to take course 0 you should also have finished course 1. Cyclic dependencies exist, hence impossible."
      }
    ],
    starterCode: {
      python: `class Solution:\n    def canFinish(self, numCourses: int, prerequisites: List[List[int]]) -> bool:\n        # Write cycle-detection or BFS code here\n        return True`,
      javascript: `var canFinish = function(numCourses, prerequisites) {\n    // Kahn's algorithm or DFS cycle detect\n    return true;\n};`,
      typescript: `function canFinish(numCourses: number, prerequisites: number[][]): boolean {\n    return true;\n}`,
      cpp: `class Solution {\npublic:\n    bool canFinish(int numCourses, vector<vector<int>>& prerequisites) {\n        return true;\n    }\n};`,
      java: `class Solution {\n    public boolean canFinish(int numCourses, int[][] prerequisites) {\n        return true;\n    }\n}`
    },
    testCases: [
      { input: "2 [[1,0]]", output: "true" },
      { input: "2 [[1,0],[0,1]]", output: "false" }
    ]
  },
  {
    id: "LC-300",
    title: "Longest Increasing Subsequence",
    difficulty: "Medium",
    topic: "Dynamic Programming",
    acceptance: "52.0%",
    asked: "Meta, Adobe, Google",
    timeLimit: "25 min",
    packages: "30 LPA+",
    description: `Given an integer array \`nums\`, return the length of the longest strictly increasing subsequence.`,
    constraints: [
      "1 <= nums.length <= 2500",
      "-10^4 <= nums[i] <= 10^4"
    ],
    examples: [
      {
        input: "nums = [10,9,2,5,3,7,101,18]",
        output: "4",
        explanation: "The longest increasing subsequence is [2,3,7,101], therefore the length is 4."
      }
    ],
    starterCode: {
      python: `class Solution:\n    def lengthOfLIS(self, nums: List[int]) -> int:\n        # Write DP or Binary Search O(N log N) code\n        return 0`
    }
  },
  {
    id: "LC-42",
    title: "Trapping Rain Water",
    difficulty: "Hard",
    topic: "Two Pointers",
    acceptance: "38.5%",
    asked: "Google, Uber, Goldman Sachs",
    timeLimit: "30 min",
    packages: "50 LPA+",
    description: `Given \`n\` non-negative integers representing an elevation map where the width of each bar is \`1\`, compute how much water it can trap after raining.`,
    constraints: [
      "n == height.length",
      "1 <= n <= 2 * 10^4",
      "0 <= height[i] <= 10^5"
    ],
    examples: [
      {
        input: "height = [0,1,0,2,1,0,1,3,2,1,2,1]",
        output: "6",
        explanation: "In this case, 6 units of rain water are being trapped."
      }
    ],
    starterCode: {
      python: `class Solution:\n    def trap(self, height: List[int]) -> int:\n        return 0`
    }
  }
];

const LANGUAGES = [
  { id: "python", name: "Python3" },
  { id: "javascript", name: "JavaScript (Node)" },
  { id: "typescript", name: "TypeScript" },
  { id: "cpp", name: "C++ (GCC)" },
  { id: "java", name: "Java (JDK 21)" },
  { id: "go", name: "Go" },
  { id: "rust", name: "Rust" },
  { id: "kotlin", name: "Kotlin" },
  { id: "swift", name: "Swift" },
  { id: "ruby", name: "Ruby" },
  { id: "sql", name: "SQL" }
];

interface LeetCodeEnvProps {
  user?: any;
  onNavigate?: (view: string) => void;
  onStartInterview?: (company: string, role: string, interviewerId: string, difficulty: string, resumeText: string) => void;
<<<<<<< HEAD
  onStartCoding?: (problemId: string) => void;
}

export const LeetCodeEnv: React.FC<LeetCodeEnvProps> = ({ user, onNavigate, onStartInterview, onStartCoding }) => {
=======
}

export const LeetCodeEnv: React.FC<LeetCodeEnvProps> = ({ user, onNavigate, onStartInterview }) => {
>>>>>>> ad1a6b105fc8557af6566f43acf87d03c20211d4
  const [problems, setProblems] = useState<PracticeProblem[]>(DEFAULT_PROBLEMS);
  const [activeProblem, setActiveProblem] = useState<PracticeProblem | null>(null);

  // Filters State
  const [filterSearch, setFilterSearch] = useState<string>("");
  const [filterDifficulty, setFilterDifficulty] = useState<string>("All");
  const [filterPattern, setFilterPattern] = useState<string>("All");
  const [filterCompany, setFilterCompany] = useState<string>("All");
  const [filterPackage, setFilterPackage] = useState<string>("All");

  // Monaco and Left-Pane tab setups
  const [selectedLanguage, setSelectedLanguage] = useState<string>("python");
  const [editorCode, setEditorCode] = useState<string>("");
  const [leftTab, setLeftTab] = useState<"description" | "solution" | "assistant">("description");
  
  // Custom Execution & Submit Results 
  const [customInput, setCustomInput] = useState<string>("");
  const [consoleTab, setConsoleTab] = useState<"input" | "results">("input");
  const [executingCode, setExecutingCode] = useState<boolean>(false);
  const [submittingCode, setSubmittingCode] = useState<boolean>(false);
  const [executionResult, setExecutionResult] = useState<any>(null);
  const [submitAnalysis, setSubmitAnalysis] = useState<string>("");
  const [loadingMessage, setLoadingMessage] = useState<string>("Thinking...");

  // Problem-specific chat assistant
  const [chatbotMessage, setChatbotMessage] = useState<string>("");
  const [chatbotLoading, setChatbotLoading] = useState<boolean>(false);
  const [chatbotHistory, setChatbotHistory] = useState<Array<{ role: "user" | "ai"; content: string }>>([]);

  // Dynamic rotating loader statuses
  useEffect(() => {
    if (submittingCode || chatbotLoading) {
      const msgs = [
        "Thinking...",
        "Analyzing Code...",
        "Generating Solution...",
        "Creating Interview Insights..."
      ];
      let i = 0;
      setLoadingMessage(msgs[0]);
      const intv = setInterval(() => {
        i = (i + 1) % msgs.length;
        setLoadingMessage(msgs[i]);
      }, 1500);
      return () => clearInterval(intv);
    }
  }, [submittingCode, chatbotLoading]);

  // Fetch real-time created problems from Firestore
  useEffect(() => {
    const fetchCustomProblems = async () => {
      try {
        const colRef = collection(db, "problems");
        const snapshot = await getDocs(colRef);
        const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as PracticeProblem[];
        if (list.length > 0) {
          // Merge distinct items 
          const merged = [...list, ...DEFAULT_PROBLEMS.filter(dp => !list.some(l => l.id === dp.id))];
          setProblems(merged);
        }
      } catch (err) {
        console.warn("Firestore collection problems could not load on startup. Using statically cached problems.", err);
      }
    };
    fetchCustomProblems();
  }, []);

  // Update starter template whenever active problem or language changes
  useEffect(() => {
    if (activeProblem) {
      const template = activeProblem.starterCode?.[selectedLanguage] || 
        `# Skeleton starter for ${selectedLanguage}\n# Write your solution function\n\ndef solution():\n    pass`;
      setEditorCode(template);
      
      // Reset variables
      setExecutionResult(null);
      setSubmitAnalysis("");
      setLeftTab("description");
      setChatbotHistory([
        { role: "ai", content: `Welcome! I am your Problem Assistant for online question **${activeProblem.title}**. Ask me for progressive hints, edge case audits, or code explanations!` }
      ]);
    }
  }, [activeProblem, selectedLanguage]);

  // Filters logic
  const filteredProblems = problems.filter((prob) => {
    const matchesSearch = prob.title.toLowerCase().includes(filterSearch.toLowerCase()) || 
                          prob.id.toLowerCase().includes(filterSearch.toLowerCase()) ||
                          prob.topic.toLowerCase().includes(filterSearch.toLowerCase());
    const matchesDiff = filterDifficulty === "All" || prob.difficulty === filterDifficulty;
    const matchesPattern = filterPattern === "All" || prob.topic.toLowerCase().includes(filterPattern.toLowerCase());
    const matchesCompany = filterCompany === "All" || prob.asked.toLowerCase().includes(filterCompany.toLowerCase());
    const matchesPackage = filterPackage === "All" || prob.packages === filterPackage;

    return matchesSearch && matchesDiff && matchesPattern && matchesCompany && matchesPackage;
  });

  const handleRunCode = async () => {
    if (!activeProblem) return;
    setExecutingCode(true);
    setConsoleTab("results");
    setExecutionResult(null);

    try {
      const res = await fetch("/api/prepare/problems/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          probId: activeProblem.id,
          title: activeProblem.title,
          code: editorCode,
          lang: selectedLanguage,
          customInput
        })
      });
      const data = await res.json();
      setExecutionResult(data);
    } catch (err: any) {
      console.error(err);
      setExecutionResult({
        success: false,
        stderr: err.message || "Failed running sandbox container.",
        exitCode: 1
      });
    } finally {
      setExecutingCode(false);
    }
  };

  const handleSubmitCode = async () => {
    if (!activeProblem) return;
    setSubmittingCode(true);
    setSubmitAnalysis("");
    setLeftTab("solution");

    try {
      const res = await fetch("/api/prepare/problems/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          probId: activeProblem.id,
          title: activeProblem.title,
          code: editorCode,
          lang: selectedLanguage
        })
      });
      const data = await res.json();
      if (data.success) {
        setSubmitAnalysis(data.analysis);
      } else {
        setSubmitAnalysis(`⚠️ AI Assistant is currently busy. Retrying automatically.`);
      }
    } catch (err: any) {
      setSubmitAnalysis(`⚠️ AI Assistant is currently busy. Retrying automatically.`);
    } finally {
      setSubmittingCode(false);
    }
  };

  const handleSendChat = async () => {
    if (!activeProblem || !chatbotMessage.trim()) return;
    const msg = chatbotMessage.trim();
    setChatbotMessage("");
    setChatbotHistory((prev) => [...prev, { role: "user", content: msg }]);
    setChatbotLoading(true);

    try {
      const res = await fetch("/api/prepare/problems/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          probId: activeProblem.id,
          title: activeProblem.title,
          message: msg,
          chatHistory: chatbotHistory
        })
      });
      const data = await res.json();
      if (data.success) {
        setChatbotHistory((prev) => [...prev, { role: "ai", content: data.response }]);
      } else {
        setChatbotHistory((prev) => [...prev, { role: "ai", content: "⚠️ AI Assistant is currently busy. Retrying automatically." }]);
      }
    } catch (err: any) {
      setChatbotHistory((prev) => [...prev, { role: "ai", content: "⚠️ AI Assistant is currently busy. Retrying automatically." }]);
    } finally {
      setChatbotLoading(false);
    }
  };

  // IF PROBLEM SELECTED: OPEN LEETCODE SANDBOX WORKSPACE
  if (activeProblem) {
    return (
      <div className="flex flex-col h-[calc(100vh-140px)] text-left animate-fade-in" id="leetcode-sandbox-ide">
        {/* TOP BAR controls */}
        <div className="flex items-center justify-between p-3.5 bg-slate-950 border-b border-slate-900">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveProblem(null)}
              className="flex items-center gap-1.5 p-1.5 pr-3 text-slate-400 hover:text-white bg-slate-900 border border-slate-800 hover:border-slate-700/80 rounded-xl text-xs font-bold transition-all cursor-pointer"
            >
              <ArrowLeft size={13} /> Back to Problem Bank
            </button>
            <span className="text-sm font-black text-white">{activeProblem.id}: {activeProblem.title}</span>
            <span className={`text-[10px] font-black px-2 py-0.5 rounded ${
              activeProblem.difficulty === "Hard" ? "bg-red-500/10 text-red-400" : "bg-amber-500/10 text-amber-400"
            }`}>
              {activeProblem.difficulty}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Language Selector */}
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-bold text-slate-500">Language:</span>
              <select
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="bg-[#0c1020]/90 border border-slate-800 text-xs font-extrabold text-slate-350 p-1.5 px-2.5 rounded-xl outline-none focus:border-indigo-500"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang.id} value={lang.id}>{lang.name}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* WORKPLANE: Left side problem info, Right side Monaco Code Editor */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden bg-[#070913]">
          {/* LEFT SUB-PLANE: Description / Solution Explanation / Dynamic AI Assistant */}
          <div className="lg:col-span-5 flex flex-col border-r border-slate-900 overflow-hidden">
            {/* Tab switch buttons */}
            <div className="flex border-b border-slate-900 bg-slate-950/40 p-1">
              <button
                onClick={() => setLeftTab("description")}
                className={`flex-1 py-2 text-center text-xs font-bold transition-all rounded-lg flex items-center justify-center gap-1.5 cursor-pointer ${
                  leftTab === "description" ? "bg-[#141b34] text-indigo-400 font-extrabold" : "text-slate-500 hover:text-slate-350"
                }`}
              >
                <FileText size={13} /> Description
              </button>
              <button
                onClick={() => setLeftTab("solution")}
                className={`flex-1 py-2 text-center text-xs font-bold transition-all rounded-lg flex items-center justify-center gap-1.5 cursor-pointer ${
                  leftTab === "solution" ? "bg-[#141b34] text-indigo-400 font-extrabold" : "text-slate-500 hover:text-slate-350"
                }`}
              >
                <Sparkles size={13} /> AI Solutions
              </button>
              <button
                onClick={() => setLeftTab("assistant")}
                className={`flex-1 py-2 text-center text-xs font-bold transition-all rounded-lg flex items-center justify-center gap-1.5 cursor-pointer ${
                  leftTab === "assistant" ? "bg-[#141b34] text-indigo-400 font-extrabold" : "text-slate-500 hover:text-slate-350"
                }`}
              >
                <MessageSquare size={13} /> Problem Assistant
              </button>
            </div>

            {/* Sub-pane scroll body */}
            <div className="flex-1 p-5 overflow-y-auto space-y-4 scrollbar-thin scrollbar-thumb-slate-800">
              {leftTab === "description" && (
                <div className="space-y-4 text-slate-300 text-xs leading-relaxed">
                  <h3 className="text-sm font-black text-white mt-1">Problem Description</h3>
                  <div className="whitespace-pre-line bg-slate-950/40 p-4 border border-slate-900 rounded-xl leading-relaxed">
                    {activeProblem.description}
                  </div>

                  {activeProblem.examples && activeProblem.examples.length > 0 && (
                    <div className="space-y-3">
                      <h4 className="font-extrabold text-[#7870ff] tracking-wider text-[10px] uppercase">TRAINING EXAMPLES</h4>
                      {activeProblem.examples.map((ex, i) => (
                        <div key={i} className="p-3.5 bg-slate-950 border border-slate-900 rounded-xl space-y-1.5 font-mono text-[11px]">
                          <strong>Example {i + 1}:</strong>
                          <div><span className="text-slate-500">Input:</span> {ex.input}</div>
                          <div><span className="text-slate-500">Output:</span> {ex.output}</div>
                          {ex.explanation && (
                            <div className="text-slate-400 mt-1 pl-2 border-l border-indigo-700/60"><span className="font-bold text-slate-500">Explanation:</span> {ex.explanation}</div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {activeProblem.constraints && activeProblem.constraints.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="font-extrabold text-slate-500 tracking-wider text-[10px] uppercase">CONSTRAINTS & MEMORY MATRIX</h4>
                      <ul className="list-disc list-inside space-y-1 pl-1 font-mono text-[11px] text-slate-400">
                        {activeProblem.constraints.map((c, i) => (
                          <li key={i}>{c}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {leftTab === "solution" && (
                <div className="space-y-4 text-xs leading-relaxed text-slate-300">
                  <h3 className="text-sm font-black text-white">AI Detailed Solution Analyzer</h3>
                  {submittingCode ? (
                    <div className="flex flex-col items-center justify-center py-12 gap-3.5 bg-slate-950/40 rounded-2xl border border-slate-900 p-6 text-center animate-pulse">
                      <Loader2 size={36} className="text-[#06B6D4] animate-spin" />
                      <p className="text-xs font-black tracking-widest text-[#06B6D4] uppercase">{loadingMessage}</p>
                      <p className="text-slate-500 text-[10px] max-w-xs mx-auto">Retrieving structural code signatures, bounds metrics, performance proofs, and alternative paradigms...</p>
                    </div>
                  ) : submitAnalysis ? (
                    <div className="prose prose-invert bg-[#0c1020] p-4.5 border border-slate-900 rounded-2xl whitespace-pre-wrap leading-relaxed">
                      {submitAnalysis}
                    </div>
                  ) : (
                    <div className="p-6 bg-[#0c1020] border border-slate-900 rounded-2xl text-center space-y-3">
                      <Sparkles className="w-8 h-8 text-indigo-400 mx-auto animate-pulse" />
                      <h4 className="font-extrabold text-white text-sm">Awaiting Optimal Solution Submit</h4>
                      <p className="text-slate-400 text-[11px]">
                        Submit your code to trigger the advanced AI grader. It generates brute-force vs. optimized steps, dry run diagrams, alternative frameworks, and expectations.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {leftTab === "assistant" && (
                <div className="flex flex-col h-full space-y-3 pb-4">
                  <div className="flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-thin scrollbar-thumb-slate-850">
                    {chatbotHistory.map((item, idx) => (
                      <div
                        key={idx}
                        className={`flex flex-col max-w-[90%] ${
                          item.role === "user" ? "ml-auto items-end" : "mr-auto items-start"
                        }`}
                      >
                        <span className="text-[9px] text-slate-505 mb-0.5 font-bold">
                          {item.role === "user" ? "You" : "Problem Companion"}
                        </span>
                        <div
                          className={`p-3 rounded-2xl text-[11px] leading-relaxed font-semibold ${
                            item.role === "user"
                              ? "bg-[#06B6D4] text-slate-950 rounded-tr-none font-sans"
                              : "bg-[#0c1020] text-slate-250 border border-slate-900 rounded-tl-none"
                          }`}
                        >
                          <div className="markdown-body">
                            <ReactMarkdown>{item.content}</ReactMarkdown>
                          </div>
                        </div>
                      </div>
                    ))}
                    {chatbotLoading && (
                      <div className="text-slate-500 font-bold text-[10px] flex items-center gap-2 p-2 bg-[#0c1020]/50 border border-slate-900/60 rounded-xl max-w-fit">
                        <Loader2 size={11} className="animate-spin text-[#06B6D4]" />
                        <span className="animate-pulse text-[#cbd5e1]">{loadingMessage}</span>
                      </div>
                    )}
                  </div>

                  <div className="p-2 border-t border-slate-900 flex items-center gap-2 bg-slate-950 rounded-xl">
                    <input
                      type="text"
                      placeholder="Ask the assistant for a small hint..."
                      value={chatbotMessage}
                      onChange={(e) => setChatbotMessage(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleSendChat();
                      }}
                      className="flex-1 bg-transparent border-none text-[11px] font-semibold text-white outline-none ml-2"
                    />
                    <button
                      onClick={handleSendChat}
                      disabled={chatbotLoading}
                      className="p-1.5 bg-indigo-650 hover:bg-indigo-550 text-white rounded-lg transition-colors cursor-pointer"
                    >
                      <Send size={12} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT SUB-PLANE: Editor + execution console */}
          <div className="lg:col-span-7 flex flex-col overflow-hidden bg-[#101322]">
            {/* Editor Workspace */}
            <div className="flex-1 relative overflow-hidden" style={{ minHeight: "300px" }}>
              <Editor
                height="100%"
                language={selectedLanguage === "cpp" ? "cpp" : selectedLanguage === "java" ? "java" : "python"}
                theme="vs-dark"
                value={editorCode}
                onChange={(val) => setEditorCode(val || "")}
                options={{
                  fontFamily: "JetBrains Mono, Fira Code, Courier New, monospace",
                  fontSize: 12,
                  fontWeight: "500",
                  minimap: { enabled: false },
                  automaticLayout: true,
                  scrollbar: {
                    vertical: "visible",
                    horizontal: "visible"
                  }
                }}
              />
            </div>

            {/* CONSOLE DRAWER footer */}
            <div className="h-60 border-t border-slate-900 bg-[#070913] flex flex-col overflow-hidden">
              <div className="flex items-center justify-between px-4 bg-slate-950 border-b border-slate-900 py-1">
                <div className="flex gap-2">
                  <button
                    onClick={() => setConsoleTab("input")}
                    className={`py-2 px-3 text-xs font-black rounded transition-all cursor-pointer ${
                      consoleTab === "input" ? "text-indigo-400 border-b-2 border-indigo-500" : "text-slate-505"
                    }`}
                  >
                    Custom Input
                  </button>
                  <button
                    onClick={() => setConsoleTab("results")}
                    className={`py-2 px-3 text-xs font-black rounded transition-all cursor-pointer ${
                      consoleTab === "results" ? "text-indigo-400 border-b-2 border-indigo-500" : "text-slate-550"
                    }`}
                  >
                    Output Console
                  </button>
                </div>

                <div className="flex gap-2">
                  <button
                    disabled={executingCode}
                    onClick={handleRunCode}
                    className="p-2 px-4 bg-[#1b254a] hover:bg-[#253266] text-slate-300 text-xs font-black rounded-xl transition-all cursor-pointer flex items-center gap-1 disabled:opacity-40"
                  >
                    {executingCode ? <Loader2 size={12} className="animate-spin" /> : <Play size={12} />} Run Code
                  </button>
                  <button
                    disabled={submittingCode}
                    onClick={handleSubmitCode}
                    className="p-2 px-5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-black rounded-xl transition-all cursor-pointer flex items-center gap-1 disabled:opacity-40"
                  >
                    Submit Code
                  </button>
                </div>
              </div>

              {/* Console logs body */}
              <div className="flex-1 p-4 overflow-y-auto text-xs leading-normal">
                {consoleTab === "input" ? (
                  <div className="space-y-2">
                    <span className="text-[10px] font-black tracking-widest text-slate-500">TESTCASE CUSTOM INPUT PARAMETERS:</span>
                    <textarea
                      placeholder="e.g., s = 'ADOBECODEBANC' t = 'ABC'"
                      value={customInput}
                      onChange={(e) => setCustomInput(e.target.value)}
                      className="w-full h-32 bg-slate-950 border border-slate-900 rounded-2xl p-3 outline-none font-mono text-[11px] text-[#A9DC76]"
                    />
                  </div>
                ) : (
                  <div className="font-mono text-[11px] space-y-2">
                    {executingCode ? (
                      <div className="flex items-center gap-2 text-slate-450 text-xs py-4 justify-center">
                        <Loader2 size={13} className="animate-spin text-indigo-400" /> Compiling sandbox solution on the cloud container...
                      </div>
                    ) : executionResult ? (
                      <div className="space-y-3 text-left">
                        {/* Summary line */}
                        <div className="flex items-center gap-4 border-b border-slate-900 pb-2">
                          <span className="flex items-center gap-1.5 font-bold">
                            {executionResult.exitCode === 0 ? (
                              <span className="text-emerald-450 font-black flex items-center gap-1"><CheckCircle size={13} /> Accepted</span>
                            ) : (
                              <span className="text-rose-500 font-black flex items-center gap-1"><XCircle size={13} /> Runtime Error</span>
                            )}
                          </span>
                          <span className="text-slate-500">Time Complexity: <strong className="text-slate-350">{executionResult.timeComplexity || "O(N)"}</strong></span>
                          <span className="text-slate-500">Memory: <strong className="text-slate-350">{executionResult.memoryComplexity || "O(1)"}</strong></span>
                        </div>

                        {/* Stderr warnings */}
                        {executionResult.stderr && (
                          <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-xl whitespace-pre-wrap">
                            {executionResult.stderr}
                          </div>
                        )}

                        {/* Stdout Logs */}
                        {executionResult.stdout && (
                          <div className="space-y-1">
                            <span className="text-[9px] font-black text-slate-550 uppercase">STANDARD OUTPUT LOGS:</span>
                            <pre className="p-3 bg-[#0a0c16] rounded-xl text-slate-300 border border-slate-900 overflow-x-auto whitespace-pre-wrap">{executionResult.stdout}</pre>
                          </div>
                        )}

                        {/* Multi Hidden Test cases results validation list */}
                        {executionResult.testCases && executionResult.testCases.length > 0 && (
                          <div className="space-y-2">
                            <span className="text-[9px] font-black text-slate-550 uppercase">RUNNING MULTI-CASE GRADERS:</span>
                            <div className="space-y-1.5">
                              {executionResult.testCases.map((tc: any, i: number) => (
                                <div key={i} className="p-2.5 bg-slate-950 rounded-xl border border-slate-900/40 flex items-center justify-between text-[11px]">
                                  <div className="flex items-center gap-2">
                                    <span className={tc.passed ? "text-emerald-400" : "text-rose-500"}>●</span>
                                    <span>Case {tc.id}: Inputs: <strong className="text-emerald-305/70">{tc.input}</strong></span>
                                  </div>
                                  <div className="space-x-3 text-slate-450">
                                    <span>Output: <strong className="text-slate-200">{tc.output}</strong></span>
                                    <span>Expected: <strong className="text-slate-350">{tc.expected}</strong></span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="text-slate-500 text-center py-6 text-xs">
                        Awaiting code run. Select custom input parameters or click Run Code.
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // DEFAULT VIEW: LIST OF LANDING PROBLEMS TABLE WITH FILTERS
  return (
    <div className="space-y-6 text-left animate-fade-in" id="interviewiq-leetcode-problem-bank">
      {/* Search filters menu container */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-3.5 p-4.5 bg-[#0c1020] border border-slate-800/80 rounded-3xl" id="problem-filters-container">
        {/* Search */}
        <div className="relative col-span-1 md:col-span-1">
          <input
            type="text"
            placeholder="Search matching problems..."
            value={filterSearch}
            onChange={(e) => setFilterSearch(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800/60 hover:border-slate-700/80 focus:border-indigo-500 text-xs font-semibold text-white pl-4 pr-4 py-3 rounded-2xl outline-none transition-colors"
          />
        </div>

        {/* Difficulty */}
        <div>
          <select
            value={filterDifficulty}
            onChange={(e) => setFilterDifficulty(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800/60 text-xs font-black text-slate-400 p-3 rounded-2xl outline-none"
          >
            <option value="All">All Difficulty</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </div>

        {/* Topic pattern filter */}
        <div>
          <select
            value={filterPattern}
            onChange={(e) => setFilterPattern(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800/60 text-xs font-black text-slate-400 p-3 rounded-2xl outline-none"
          >
            <option value="All">All DSA Patterns</option>
            <option value="Sliding Window">Sliding Window</option>
            <option value="Graphs">Graphs / BFS</option>
            <option value="Dynamic Programming">Dynamic Programming</option>
            <option value="Two Pointers">Two Pointers</option>
            <option value="Heaps">Heaps</option>
          </select>
        </div>

        {/* Target MNC Company filter */}
        <div>
          <select
            value={filterCompany}
            onChange={(e) => setFilterCompany(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800/60 text-xs font-black text-slate-400 p-3 rounded-2xl outline-none"
          >
            <option value="All">All Companies</option>
            <option value="Google">Google</option>
            <option value="Amazon">Amazon</option>
            <option value="Microsoft">Microsoft</option>
            <option value="PhonePe">PhonePe</option>
            <option value="Meta">Meta</option>
          </select>
        </div>

        {/* Package target filter */}
        <div>
          <select
            value={filterPackage}
            onChange={(e) => setFilterPackage(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800/60 text-xs font-black text-slate-400 p-3 rounded-2xl outline-none"
          >
            <option value="All">All Package Targets</option>
            <option value="30 LPA+">30 LPA+</option>
            <option value="50 LPA+">50 LPA+</option>
          </select>
        </div>
      </div>

      {/* Grid Table of filtered problems */}
      <div className="bg-[#0c1020] border border-slate-800/80 rounded-3xl overflow-hidden shadow-xl">
        <table className="w-full text-left text-xs font-bold text-slate-400">
          <thead>
            <tr className="border-b border-slate-850 bg-slate-950/60 text-[10px] font-black tracking-widest uppercase">
              <th className="p-4 px-6">PROBLEM ID</th>
              <th className="p-4">TITLE</th>
              <th className="p-4">DIFFICULTY</th>
              <th className="p-4">PATTERN</th>
              <th className="p-4">COMPANIES</th>
              <th className="p-4">PACKAGE</th>
              <th className="p-4 text-center">ACTION</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-850">
            {filteredProblems.map((prob) => (
              <tr key={prob.id} className="hover:bg-slate-900/20 transition-colors">
                <td className="p-4 px-6 text-[#FF6B68] font-mono font-black">{prob.id}</td>
                <td className="p-4 text-white font-black text-sm">{prob.title}</td>
                <td className="p-4">
                  <span className={`text-[10px] font-black px-2 py-0.5 rounded ${
                    prob.difficulty === "Hard" ? "bg-red-500/10 text-red-400 border border-red-500/20" : "bg-amber-500/10 text-amber-400 border border-amber-500/10"
                  }`}>
                    {prob.difficulty}
                  </span>
                </td>
                <td className="p-4 text-slate-300 font-semibold">{prob.topic}</td>
                <td className="p-4 text-slate-450 max-w-[200px] truncate">{prob.asked}</td>
                <td className="p-4 text-emerald-400 font-black">{prob.packages || "30 LPA+"}</td>
                <td className="p-4 text-center">
                  <button
<<<<<<< HEAD
                    onClick={() => {
                      if (onStartCoding) {
                        onStartCoding(prob.id);
                      } else {
                        setActiveProblem(prob);
                      }
                    }}
=======
                    onClick={() => setActiveProblem(prob)}
>>>>>>> ad1a6b105fc8557af6566f43acf87d03c20211d4
                    className="py-2 px-4 bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-black rounded-xl transition-all cursor-pointer flex items-center gap-1.5 mx-auto"
                  >
                    <Code size={11} /> Practice Mode
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredProblems.length === 0 && (
          <div className="p-12 text-center text-slate-500 text-xs">
            No matching problems found. Adjust filters or search keywords.
          </div>
        )}
      </div>
    </div>
  );
};
