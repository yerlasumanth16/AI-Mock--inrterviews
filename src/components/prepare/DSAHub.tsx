import React, { useState, useEffect } from "react";
import { BookOpen, Play, SkipForward, RotateCcw, Brain, Sparkles, Send, Loader2, Trophy, HelpCircle, ArrowRight, Check } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { ConceptNode } from "../../types";

const INITIAL_CONCEPTS: ConceptNode[] = [
  {
    name: "Sliding Window",
    level: "Medium",
    desc: "Optimizes contiguous subarray or substring problems from brute-force O(N²) down to O(N) linear time complexity by maintaining moving interval bounds.",
    asked: "Google, Amazon, Meta, Uber, Microsoft",
    tip: "Whenever asked to find a subarray satisfying a constraint, think of maintaining two pointers defining the active window.",
    code: `def minWindow(s: str, t: str) -> str:
    need = collections.Counter(t)
    missing = len(t)
    left = start = end = 0
    for right, char in enumerate(s, 1):
        if need[char] > 0:
            missing -= 1
        need[char] -= 1
        if missing == 0:
            while left < right and need[s[left]] < 0:
                need[s[left]] += 1
                left += 1
            if not end or right - left <= end - start:
                start, end = left, right
    return s[start:end]`,
    intuition: "Instead of rebuilding results from scratch at each position, we slide the window from left to right. We only add the incoming element and subtract the outgoing element to determine the current window's score in O(1) time.",
    visualizationSteps: [
      "Initial: Array = [2, 1, 5, 1, 3, 2], Target Sum K = 7. Left = 0, Right = 0, currentSum = 2. Inside window: [2]",
      "Step 1: Expand. Right = 1, currentSum = 3. Inside window: [2, 1]",
      "Step 2: Expand. Right = 2, currentSum = 8 (>= 7). Left = 0. Window [2, 1, 5] is valid. Track min length = 3.",
      "Step 3: Shrink. Left = 1, currentSum = 6 (< 7). We slide left pointer rightwards. Window now [1, 5].",
      "Step 4: Expand. Right = 3, currentSum = 7 (>= 7). Window [1, 5, 1]. Length = 3. Valid.",
      "Step 5: Shrink. Left = 2, currentSum = 6 (< 7). Window now [5, 1].",
      "Step 6: Expand. Right = 4, currentSum = 9 (>= 7). Window [5, 1, 3]. Valid. Shrink Left to index 3. Window [1, 3]. Sum = 4.",
      "Step 7: Expand. Right = 5, currentSum = 6 (< 7). Window [1, 3, 2]. Done. Min length found is 3."
    ],
    useCases: [
      "Longest Substring with K Distinct Characters",
      "Minimum Size Subarray Sum",
      "Anagram Search in Strings"
    ]
  },
  {
    name: "BFS & Directed Graphs",
    level: "Medium",
    desc: "Explores vertices level-by-level in concentric rings, making it optimal for finding shortest paths in unweighted graphs.",
    asked: "Meta, Google, Uber, Swiggy, Atlassian",
    tip: "Use a FIFO Queue to manage the traversal frontier, and keep a visited set/array to prevent cycle-induced deadlocks.",
    code: `def bfs(graph, start):
    visited = {start}
    queue = collections.deque([start])
    while queue:
        vertex = queue.popleft()
        for neighbor in graph[vertex]:
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)`,
    intuition: "BFS explores all vertices at depth d before moving to depth d+1. This makes it impossible to find a shorter path to any node later, aligning naturally with shortest distance bounds.",
    visualizationSteps: [
      "Initial State: Queue = [A], Visited = {A}. Active graph nodes: A, B, C, D.",
      "Step 1: Dequeue A. Visit neighbors B and C. Queue = [B, C], Visited = {A, B, C}. Highlight path edges A->B, A->C.",
      "Step 2: Dequeue B. Visit neighbor D. Queue = [C, D], Visited = {A, B, C, D}. Highlight B->D.",
      "Step 3: Dequeue C. Neighbors B, D already visited. Queue = [D], Visited = {A, B, C, D}.",
      "Step 4: Dequeue D. Devoid of unvisited neighbors. Queue = []. Traversal Complete!"
    ],
    useCases: [
      "Shortest Grid Route Pathfinder",
      "Social Network Degree of Separation",
      "Web Crawler Link Mapping"
    ]
  },
  {
    name: "Binary Heaps",
    level: "Hard",
    desc: "A complete binary tree enforcing partial order rules to achieve instant O(1) retrieval of maximum or minimum keys.",
    asked: "Amazon, Goldman Sachs, MicroSoft, Adobe",
    tip: "Use Heaps when constantly asking for the 'k-th largest' or merging multiple lists with overlapping intervals.",
    code: `import heapq
def findKthLargest(nums, k):
    min_heap = []
    for num in nums:
        heapq.heappush(min_heap, num)
        if len(min_heap) > k:
            heapq.heappop(min_heap)
    return min_heap[0]`,
    intuition: "A Heap provides access to the root element in O(1) time. When the root is removed, the last element replaces it and bubbles down (sifts down) to find its correct position in O(log N) time, preserving the structural heap invariant.",
    visualizationSteps: [
      "Initial: Array = [10, 5, 30, 2, 40]. Push 10. Heap array = [10]",
      "Step 1: Push 5. Sift up: 5 is smaller than 10. Heap array = [5, 10]",
      "Step 2: Push 30. No change needed. Heap array = [5, 10, 30]",
      "Step 3: Push 2. Sift up: 2 is smaller than 10, then smaller than 5. Heap array = [2, 5, 30, 10]",
      "Step 4: Push 40. No sift up needed. Heap array = [2, 5, 30, 10, 40]. Root node is 2 (minimum)."
    ],
    useCases: [
      "Merge K Sorted Lists",
      "Task Scheduling by Priority Index",
      "Dijkstra's Shortest Path Algorithm"
    ]
  }
];

export const DSAHub: React.FC = () => {
  const [concepts, setConcepts] = useState<ConceptNode[]>(INITIAL_CONCEPTS);
  const [selectedConcept, setSelectedConcept] = useState<ConceptNode>(INITIAL_CONCEPTS[0]);
  const [visStep, setVisStep] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [inputMessage, setInputMessage] = useState<string>("");
  const [chatLoading, setChatLoading] = useState<boolean>(false);
  const [chatMessages, setChatMessages] = useState<Array<{ role: "user" | "ai"; content: string }>>([
    { role: "ai", content: "Hello! I am your advanced Gemini AI DSA Tutor. Feel free to ask me anything about sliding windows, time space equations, or custom optimizations!" }
  ]);

  // Handle Play/Pause autoplay for visualizer steps
  useEffect(() => {
    let timer: any;
    if (isPlaying) {
      timer = setInterval(() => {
        setVisStep((prev) => {
          if (prev >= selectedConcept.visualizationSteps.length - 1) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 2500);
    }
    return () => clearInterval(timer);
  }, [isPlaying, selectedConcept]);

  const handleConceptSelect = (concept: ConceptNode) => {
    setSelectedConcept(concept);
    setVisStep(0);
    setIsPlaying(false);
    setChatMessages([
      { role: "ai", content: `You've opened the **${concept.name}** module! Ask me complex questions, edge cases, or how to translate this pattern to different programming languages.` }
    ]);
  };

  const handleSendChat = async () => {
    if (!inputMessage.trim()) return;
    const userMsg = inputMessage.trim();
    setInputMessage("");
    setChatMessages((prev) => [...prev, { role: "user", content: userMsg }]);
    setChatLoading(true);

    try {
      const response = await fetch("/api/prepare/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          concept: selectedConcept.name,
          message: userMsg,
          chatHistory: chatMessages
        })
      });
      const data = await response.json();
      if (data.success) {
        setChatMessages((prev) => [...prev, { role: "ai", content: data.response }]);
      } else {
        setChatMessages((prev) => [...prev, { role: "ai", content: `⚠️ My connections timed out: ${data.error || "System is busy."}` }]);
      }
    } catch (err: any) {
      setChatMessages((prev) => [...prev, { role: "ai", content: `⚠️ Network error: ${err.message || err}` }]);
    } finally {
      setChatLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left animate-fade-in" id="advanced-dsa-learning-hub">
      {/* LEFT: Topic nodes selection list */}
      <div className="lg:col-span-3 space-y-4">
        <h3 className="text-xs font-black text-slate-500 tracking-wider">CHOOSE DSA PATTERN NODE</h3>
        <div className="space-y-2">
          {concepts.map((concept) => (
            <button
              key={concept.name}
              id={`node-${concept.name.toLowerCase().replace(/\s+/g, "-")}`}
              onClick={() => handleConceptSelect(concept)}
              className={`w-full p-4 rounded-2xl border text-left transition-all flex items-center justify-between group ${
                selectedConcept.name === concept.name
                  ? "bg-gradient-to-r from-indigo-950/40 to-slate-900 border-indigo-500 text-white shadow-lg shadow-indigo-950/50"
                  : "bg-[#0c1020]/90 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/40"
              }`}
            >
              <div>
                <div className="font-extrabold text-sm group-hover:text-indigo-400 transition-colors">{concept.name}</div>
                <div className="text-[10px] text-slate-500 mt-1 lines-clamp-1">{concept.useCases[0]}</div>
              </div>
              <span className={`text-[9px] px-2 py-0.5 rounded font-black ${
                concept.level === "Hard" ? "bg-red-500/10 text-red-400 border border-red-500/20" : "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
              }`}>
                {concept.level}
              </span>
            </button>
          ))}
        </div>

        {/* Company aggregate usage metadata */}
        <div className="p-4 bg-slate-950/60 border border-slate-800/80 rounded-2xl space-y-2">
          <div className="flex items-center gap-2 text-indigo-400">
            <Trophy size={14} className="animate-pulse" />
            <span className="text-[10px] font-black tracking-widest uppercase">INTERVIEW STATS SUMMARY</span>
          </div>
          <p className="text-[11px] text-slate-400 leading-normal">
            FAANG & Tier-1 companies ask <span className="text-indigo-400 font-black">{selectedConcept.name}</span> patterns in over <span className="text-emerald-400 font-bold">48% of coding rounds</span> as dynamic problem-variations.
          </p>
        </div>
      </div>

      {/* MIDDLE: Theoretical details, interactive step visualization & live execution */}
      <div className="lg:col-span-5 space-y-6">
        {/* Core Description block */}
        <div className="p-6 bg-[#0c1020] border border-slate-800/80 rounded-3xl space-y-4 shadow-xl">
          <div className="flex items-center justify-between">
            <span className="text-[10px] bg-indigo-500/10 text-indigo-450 font-black px-2.5 py-1 rounded-md border border-indigo-500/20">
              CONCEPT INTUITION DECK
            </span>
            <span className="text-xs text-slate-400 font-medium">As asked in: <strong className="text-slate-350">{selectedConcept.asked.split(",").slice(0, 3).join(", ")}</strong></span>
          </div>
          
          <h2 className="text-xl font-black text-white">{selectedConcept.name} Deep-Dive</h2>
          <p className="text-slate-300 text-sm leading-relaxed">{selectedConcept.desc}</p>
          <p className="text-slate-400 text-xs italic bg-slate-900/50 p-3 rounded-xl border border-slate-800/50">
            <strong>Intuition:</strong> {selectedConcept.intuition}
          </p>

          <div className="space-y-2 pt-1 border-t border-slate-800/50">
            <h4 className="text-[10px] font-black text-slate-500 tracking-wider">TOP INTERVIEW VARIATIONS:</h4>
            <div className="flex flex-wrap gap-2">
              {selectedConcept.useCases.map((uc, i) => (
                <span key={i} className="text-[10px] bg-slate-950 border border-slate-800 text-slate-300 px-2 py-1 rounded-md font-medium">
                  {uc}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* STEP-BY-STEP VISUAL DRY RUN & MOVEMENT ANIMATION */}
        <div className="p-6 bg-[#0c1020] border border-slate-800/80 rounded-3xl space-y-4 shadow-xl" id="interactive-algorithm-visualizer">
          <div className="flex items-center justify-between border-b border-slate-800/50 pb-3">
            <div className="flex items-center gap-2">
              <Play size={14} className="text-indigo-400" />
              <h3 className="text-xs font-black tracking-widest text-slate-300 uppercase">INTERACTIVE VISUAL DRY RUN</h3>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => {
                  setVisStep(0);
                  setIsPlaying(false);
                }}
                title="Reset steps"
                className="p-1 px-2 border border-slate-800 hover:bg-slate-900 text-slate-400 rounded transition-colors text-[10px] font-black cursor-pointer"
              >
                <RotateCcw size={10} />
              </button>
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className={`p-1 px-3.5 text-[10px] font-black rounded cursor-pointer transition-colors ${
                  isPlaying ? "bg-amber-600 hover:bg-amber-500 text-white" : "bg-indigo-600 hover:bg-indigo-500 text-white"
                }`}
              >
                {isPlaying ? "Pause Simulation" : "Auto Play"}
              </button>
              <button
                disabled={visStep >= selectedConcept.visualizationSteps.length - 1}
                onClick={() => setVisStep((prev) => prev + 1)}
                className="p-1 px-2 bg-slate-905 border border-slate-800 hover:bg-slate-900 text-white rounded disabled:opacity-40 transition-colors text-[10px] font-black cursor-pointer flex items-center gap-1"
              >
                <SkipForward size={10} />
              </button>
            </div>
          </div>

          {/* Visual representations of dynamic state data */}
          <div className="bg-slate-950 p-4 border border-slate-900 rounded-2xl flex flex-col items-center justify-center min-h-[140px] relative overflow-hidden">
            {/* Sliding Window Visualizer block */}
            {selectedConcept.name === "Sliding Window" && (
              <div className="space-y-4 w-full">
                <div className="flex items-center justify-center gap-2">
                  {[2, 1, 5, 1, 3, 2].map((num, idx) => {
                    // Check if current idx is in window bound (based on active visStep)
                    // Let's draft indices for steps: 
                    // step 0: [0,0], step 1: [0,1], step 2: [0,2], step 3: [1,2], step 4: [1,3], step 5: [2,3], step 6: [2,4], step 7: [3,5]
                    let winStart = 0;
                    let winEnd = 0;
                    if (visStep === 0) { winStart = 0; winEnd = 0; }
                    else if (visStep === 1) { winStart = 0; winEnd = 1; }
                    else if (visStep === 2) { winStart = 0; winEnd = 2; }
                    else if (visStep === 3) { winStart = 1; winEnd = 2; }
                    else if (visStep === 4) { winStart = 1; winEnd = 3; }
                    else if (visStep === 5) { winStart = 2; winEnd = 3; }
                    else if (visStep === 6) { winStart = 2; winEnd = 4; }
                    else if (visStep === 7) { winStart = 3; winEnd = 5; }

                    const isInWindow = idx >= winStart && idx <= winEnd;
                    return (
                      <div
                        key={idx}
                        className={`w-10 h-10 rounded-lg flex items-center justify-center font-black transition-all ${
                          isInWindow 
                            ? "bg-indigo-650 border-2 border-indigo-400 text-white scale-110 shadow-lg shadow-indigo-950" 
                            : "bg-slate-900 border border-slate-800 text-slate-500"
                        }`}
                      >
                        {num}
                        {isInWindow && idx === winStart && (
                          <span className="absolute -top-3 text-[9px] font-black text-indigo-450">L</span>
                        )}
                        {isInWindow && idx === winEnd && (
                          <span className="absolute -bottom-3 text-[9px] font-black text-pink-400">R</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Directed BFS Visualizer block */}
            {selectedConcept.name === "BFS & Directed Graphs" && (
              <div className="relative w-full h-[100px] flex items-center justify-center">
                {/* Visual node nodes */}
                <div className="absolute left-[10%] top-[35%] flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full border flex items-center justify-center font-bold text-xs ${visStep >= 1 ? "bg-indigo-600 text-white scale-110 border-indigo-400" : "bg-slate-900 text-slate-400 border-slate-800"}`}>A</div>
                  <span className="text-[8px] text-slate-500 mt-1">Start</span>
                </div>
                <div className="absolute left-[38%] top-[10%] flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full border flex items-center justify-center font-bold text-xs ${visStep >= 2 ? "bg-indigo-600 text-white scale-110 border-indigo-400" : "bg-slate-900 text-slate-400 border-slate-800"}`}>B</div>
                </div>
                <div className="absolute left-[38%] top-[60%] flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full border flex items-center justify-center font-bold text-xs ${visStep >= 3 ? "bg-indigo-600 text-white scale-110 border-indigo-400" : "bg-slate-900 text-slate-400 border-slate-800"}`}>C</div>
                </div>
                <div className="absolute left-[70%] top-[35%] flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full border flex items-center justify-center font-bold text-xs ${visStep >= 4 ? "bg-indigo-600 text-white scale-110 border-indigo-400" : "bg-slate-900 text-slate-400 border-slate-800"}`}>D</div>
                  <span className="text-[8px] text-slate-500 mt-1">Goal</span>
                </div>
              </div>
            )}

            {/* Binary Heaps visual blocks */}
            {selectedConcept.name === "Binary Heaps" && (
              <div className="w-full flex flex-col items-center justify-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-extrabold text-xs bg-indigo-500 text-white shadow`}>2</div>
                <div className="flex gap-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-extrabold text-xs ${visStep >= 1 ? "bg-indigo-600 text-white text-emerald-300" : "bg-slate-900 text-slate-500"}`}>{visStep >= 1 ? "5" : "10"}</div>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-extrabold text-xs bg-indigo-900 text-ellipsis text-slate-200`}>15</div>
                </div>
              </div>
            )}

            {/* Static step guidance print card */}
            <div className="text-[11px] font-mono font-bold mt-4 text-amber-400 px-3 py-1 bg-amber-500/10 border border-amber-500/10 rounded-xl leading-relaxed text-center max-w-[90%]">
              {selectedConcept.visualizationSteps[visStep]}
            </div>
          </div>

          <div className="p-3 bg-indigo-950/20 border border-indigo-900/30 rounded-xl text-indigo-350 text-[11px] leading-relaxed">
            💡 <strong>Algorithmic Tip:</strong> {selectedConcept.tip}
          </div>
        </div>
      </div>

      {/* RIGHT: Gemini AI tutor interactive section */}
      <div className="lg:col-span-4 flex flex-col h-[520px] bg-[#0c1020] border border-slate-800/80 rounded-3xl overflow-hidden shadow-xl" id="dsa-ai-tutor-sidepanel">
        <div className="p-4 bg-slate-950/60 border-b border-slate-800/60 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Brain className="text-indigo-400 w-4 h-4 animate-bounce" />
            <span className="text-xs font-black tracking-widest text-white uppercase">AI TUTOR ON DEMAND</span>
          </div>
          <span className="text-[9px] px-1.5 py-0.5 bg-emerald-500/10 text-emerald-400 font-extrabold rounded-md border border-emerald-500/20 flex items-center gap-1">
            <Sparkles size={8} /> LIVE
          </span>
        </div>

        {/* Scrollable chat body */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3 scrollbar-thin scrollbar-thumb-slate-800">
          {chatMessages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex flex-col max-w-[85%] ${
                msg.role === "user" ? "ml-auto items-end" : "mr-auto items-start"
              }`}
            >
              <span className="text-[9px] text-slate-500 mb-1 font-bold">
                {msg.role === "user" ? "You" : "Gemini AI Tutor"}
              </span>
              <div
                className={`p-3 rounded-2xl text-[11px] leading-relaxed font-semibold max-w-full ${
                  msg.role === "user"
                    ? "bg-indigo-650 text-white rounded-tr-none font-sans"
                    : "bg-[#121626] text-slate-200 rounded-tl-none border border-slate-800/50"
                }`}
              >
                <div className="markdown-body">
                  <ReactMarkdown>{msg.content}</ReactMarkdown>
                </div>
              </div>
            </div>
          ))}
          {chatLoading && (
            <div className="flex items-center gap-2 text-slate-500 py-1">
              <Loader2 size={12} className="animate-spin text-indigo-400" />
              <span className="text-[10px] font-bold">AI tutor formulating custom explanation...</span>
            </div>
          )}
        </div>

        {/* Fast quick prompt queries bar */}
        <div className="p-2.5 bg-slate-950/30 border-t border-slate-800/60 grid grid-cols-2 gap-1.5">
          <button
            onClick={() => {
              setInputMessage("Why is this O(N) runtime?");
            }}
            className="text-[9px] py-1 border border-slate-800 bg-[#121626] hover:bg-slate-900 text-slate-400 rounded-md font-bold text-center cursor-pointer text-ellipsis overflow-hidden whitespace-nowrap"
          >
            "Why is this O(N)?"
          </button>
          <button
            onClick={() => {
              setInputMessage("Why not use hashmap?");
            }}
            className="text-[9px] py-1 border border-slate-800 bg-[#121626] hover:bg-slate-900 text-slate-400 rounded-md font-bold text-center cursor-pointer text-ellipsis overflow-hidden whitespace-nowrap"
          >
            "Why not use hashmap?"
          </button>
        </div>

        {/* Typing container */}
        <div className="p-3 bg-slate-950 border-t border-slate-800/80 flex items-center gap-2">
          <input
            type="text"
            placeholder="Ask something about this pattern..."
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSendChat();
            }}
            className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs font-semibold text-white outline-none focus:border-indigo-500 transition-colors"
          />
          <button
            onClick={handleSendChat}
            disabled={chatLoading}
            className="p-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-colors cursor-pointer"
          >
            <Send size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};
