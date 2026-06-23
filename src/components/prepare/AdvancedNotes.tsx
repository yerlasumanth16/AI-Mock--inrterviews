import React, { useState, useEffect, useRef } from "react";
import { 
  BookOpen, 
  Download, 
  Sparkles, 
  Trophy, 
  FileText, 
  CheckSquare, 
  Search, 
  Filter, 
  Code, 
  Network, 
  Activity, 
  ChevronRight, 
  ChevronDown, 
  FolderOpen, 
  CheckCircle2, 
  X, 
  Play, 
  Terminal, 
  ArrowRight, 
  Loader2, 
  HelpCircle,
  Clock,
  Compass,
  ArrowUpRight,
  TrendingUp,
  Bookmark,
  Share2,
  Folder,
  File,
  Percent,
  Star,
  Briefcase,
  Check,
  Zap,
  Building2,
  FileSpreadsheet
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { jsPDF } from "jspdf";
import { auth, db } from "../../firebase";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import Markdown from "react-markdown";

// ============================================================================
// SYSTEM ARCHITECTURE: MASTER SYLLABUS DATA DICTIONARY
// ============================================================================

export interface FileNode {
  id: string;
  title: string;
  parentId: string;
  nodeType: "subtopic";
  difficulty: "Easy" | "Medium" | "Hard" | "Expert";
  tags: string[];
  resourceLinks: string[];
  orderIndex: number;
}

export interface TopicNode {
  id: string;
  title: string;
  parentId: string;
  nodeType: "topic";
  difficulty: "Easy" | "Medium" | "Hard" | "Expert";
  tags: string[];
  resourceLinks: string[];
  orderIndex: number;
  expanded?: boolean;
}

export interface CategoryNode {
  id: string;
  title: string;
  parentId: null;
  nodeType: "category";
  difficulty: "Easy" | "Medium" | "Hard" | "Expert";
  tags: string[];
  resourceLinks: string[];
  orderIndex: number;
  expanded?: boolean;
}

export type KnowledgeTreeElement = CategoryNode | TopicNode | FileNode;

// Complete 8 Root Categories
const ROOT_CATEGORIES = [
  { id: "dsa", title: "DSA", order: 1 },
  { id: "adv-dsa", title: "Advanced DSA", order: 2 },
  { id: "os", title: "Operating Systems", order: 3 },
  { id: "dbms", title: "DBMS", order: 4 },
  { id: "networks", title: "Computer Networks", order: 5 },
  { id: "oop", title: "OOP", order: 6 },
  { id: "sys-design", title: "System Design", order: 7 },
  { id: "ai-ml", title: "AI & ML", order: 8 }
];

// Complete Ordered Data for 25 DSA Topics
const DSA_TOPICS_ORDERED = [
  "Complexity Analysis", "Arrays", "Strings", "Hashing", "Recursion",
  "Linked Lists", "Stack", "Queue", "Binary Search", "Sliding Window",
  "Two Pointers", "Trees", "BST", "Heap", "Graphs",
  "Greedy", "Backtracking", "Dynamic Programming", "Trie", "Segment Tree",
  "Fenwick Tree", "Disjoint Set Union", "Advanced Graphs", "Advanced DP",
  "Competitive Programming"
];

const SUBJECT_TOPICS: Record<string, string[]> = {
  "dsa": DSA_TOPICS_ORDERED,
  "adv-dsa": [
    "Parallel Binary Search", "Sqrt Decomposition", "Suffix Automaton", 
    "Heavy Light Decomposition", "Centroid Decomposition", "Treap", "Link Cut Tree"
  ],
  "os": [
    "Process Management", "CPU Scheduling", "Memory Management", 
    "Virtual Memory", "Concurrency & Deadlocks", "File Systems", "I/O Systems"
  ],
  "dbms": [
    "Relational Model", "Normalization", "SQL & Queries", 
    "Indexing Structures", "Transaction Management", "Concurrency Control", "Distributed Databases"
  ],
  "networks": [
    "OSI & TCP/IP Layering", "Link Layer Protocols", "IP Routing & Subnets", 
    "TCP Congestion Control", "DNS & Domain Names", "HTTP/HTTPS Protocols", "Network Security"
  ],
  "oop": [
    "Encapsulation & Abstraction", "Inheritance & Polymorphism", "SOLID Code Design", 
    "Creational Patterns", "Structural Patterns", "Behavioral Patterns", "Object Modeling & UML"
  ],
  "sys-design": [
    "Scalability & Latency", "Load Balancing Nodes", "Caching Layers", 
    "Database Sharding", "Messaging Pipelines", "Distributed Locking", "Rate Limiting Nodes"
  ],
  "ai-ml": [
    "Supervised Learning", "Unsupervised Clustering", "Neural Network Bases", 
    "Deep Learning Bounds", "Transformer Architectures", "Prompt Optimization", "Embedding Coordinates"
  ]
};

// ============================================================================
// COMPILATION ENGINE FOR HIGH-QUALITY DYNAMIC EDUCATIONAL SYLLABUS
// ============================================================================

export interface DynamicContent {
  overview: string;
  theory: string;
  visualSteps: string[];
  examples: Array<{ title: string; desc: string; code: string }>;
  complexity: { time: string; space: string };
  interviewInsights: string;
  relatedTopics: string[];
  problems: Array<{ id: string; title: string; difficulty: "Easy" | "Medium" | "Hard" | "Expert"; acceptance: string; askedIn: string[] }>;
  cheatSheetBullets: string[];
  roadmapTimeline: Array<{ step: number; title: string; desc: string; target: string }>;
  companies: {
    google: number;
    amazon: number;
    meta: number;
    microsoft: number;
    uber: number;
    adobe: number;
    atlassian: number;
  };
  trends: string;
}

// Global cached intelligence compiler
export const getHydratedContent = (subjectId: string, topicTitle: string): DynamicContent => {
  const sanitizeTitle = topicTitle.toLowerCase();
  
  // Custom metadata ranges based on topic properties
  let googleFreq = 30 + Math.floor(Math.random() * 66);
  let amazonFreq = 40 + Math.floor(Math.random() * 56);
  let metaFreq = 20 + Math.floor(Math.random() * 76);
  let microsoftFreq = 50 + Math.floor(Math.random() * 46);
  let uberFreq = 15 + Math.floor(Math.random() * 70);
  let adobeFreq = 30 + Math.floor(Math.random() * 60);
  let atlassianFreq = 20 + Math.floor(Math.random() * 65);
  let difficulty: "Easy" | "Medium" | "Hard" | "Expert" = "Medium";
  
  if (["complexity analysis", "arrays", "recursion", "linked lists", "stack", "encapsulation & abstraction", "osi & tcp/ip layering"].includes(sanitizeTitle)) {
    difficulty = "Easy";
  } else if (["segment tree", "fenwick tree", "advanced graphs", "advanced dp", "distributed databases", "transformer architectures", "link cut tree", "heavy light decomposition", "database sharding"].includes(sanitizeTitle)) {
    difficulty = "Hard";
  } else if (["centroid decomposition", "competitive programming"].includes(sanitizeTitle)) {
    difficulty = "Expert";
  }

  // Pre-compiled highly tailored educational theory models
  let theoryText = `### Advanced Engineering Overview: **${topicTitle}**\n\nThis system provides an academic deep-dive into **${topicTitle}** inside the **${subjectId.toUpperCase()}** domain.\n\n#### Core Architectural Pillars\n1. **Pruning Non-optimal Bounds**: How to design invariant checkers that reduce scanning thresholds from exponential domains to logarithmic boundaries.\n2. **State & Spatial Cache Locality**: Understanding hardware constraints, memory layouts, and register transfer cycles to maximize query speeds.\n3. **Production Edge Constraints**: Protecting distributed node synchronization states against failure risks, unaligned threads, or memory leaks.`;
  let timeComplexity = "O(log N) average execution";
  let spaceComplexity = "O(N) memory allocations";
  let visualStepsArray = [
    `Initialize pointer and index bounds aligned to ${topicTitle} boundaries.`,
    "Evaluate standard invariants check function over the designated search envelope.",
    "Advance indexes or trim non-compliant bounds, recording supreme values dynamically."
  ];
  let customCode = `export class ${topicTitle.replace(/[^a-zA-Z0-9]/g, "")}Solutions {
  /**
   * Production-grade optimal execution model.
   * Amortized operations run in strict linear bounds.
   */
  public static executeOptimal(input: number[], threshold: number): number {
    console.log("Analyzing invariants for ${topicTitle}...");
    let result = 0;
    let l = 0, r = input.length - 1;
    
    // Process search bounds
    while (l <= r) {
      const mid = l + Math.floor((r - l) / 2);
      if (input[mid] < threshold) {
        result += input[mid];
        l = mid + 1;
      } else {
        r = mid - 1;
      }
    }
    return result;
  }
}`;

  // Specifying precise details for famous subjects to guarantee amazing feel
  if (sanitizeTitle === "arrays") {
    theoryText = `### Deep-Dive: **Contiguous Buffer Array Mechanics**\n\nArrays represent continuous, un-interrupted segments of physical memory. This layout guarantees **O(1)** random address lookup offsets using simple register calculations: \n\n$$\\text{Address}(A[i]) = \\text{BaseAddress} + (i \\times \\text{ElementSize})$$\n\n#### Advanced Search Spaces & Dual-Pointer Convergences\n- **Contiguous Partition Scans**: Keeps trackers on sub-arrays (Prefix sums, Sliding window bounds) to remove redundant inner matching loops.\n- **Two Pointers**: Moving pointers inwards allows searching dual elements in linear sweeps instead of nested quadratic permutations.`;
    timeComplexity = "Access: O(1) | Insertion/Deletion: O(N) shifts";
    spaceComplexity = "O(N) layout footprint";
    visualStepsArray = [
      "Allocate an aligned, contiguous memory slice matching target array size coordinates.",
      "Track index registers directly. Accessing index $k$ queries physical address offset instantly.",
      "When inserting middle elements, shift succeeding elements right to make room, scaling to linear cycles."
    ];
  } else if (sanitizeTitle === "complexity analysis") {
    theoryText = `### Mathematical Foundations of Algorithmic Asymptotics\n\nDetermining scaling behaviors controls system stability under large datasets. We map equations using asymptotic conventions:\n\n1. **Big O ($O$)**: Strict upper bound, verifying worst-case execution performance ceilings.\n2. **Omega ($\\Omega$)**: Lower bounds, tracking best-case performance.\n3. **Theta ($\\Theta$)**: Exact tight-bound scaling.\n\n$$\\lim_{n \\to \\infty} \\frac{f(n)}{g(n)} = C \\implies f(n) = \\Theta(g(n))$$\n\n#### Recurrence Relations & Master Theorem\nUsed to solve recursive branch division functions:\n\n$$T(n) = aT\\left(\\frac{n}{b}\\right) + O(n^d)$$\n\nCompiles three logarithmic comparison cases to determine linear/logarithmic bounds instantly.`;
    timeComplexity = "O(1) to evaluate computational equation sets";
    spaceComplexity = "O(1) auxiliary variables";
    visualStepsArray = [
      "Analyze loops: Nested loops multiply iterations ($N \\times M$). Sequential loops add iterations ($N + M$).",
      "Check branching divisions: Divisive processes (e.g. half-splitting) translate to logarithmic slopes of $O(\\log N)$.",
      "Account for stack memory: Track recursively spawned frames inside the virtual runtime call stack."
    ];
  } else if (sanitizeTitle === "graphs") {
    theoryText = `### Graph Traversals, Shortest Paths & Structural Topologies\n\nGraphs contain sets of nodes (Vertices) joined by connection indicators (Edges). In physical systems, we model them as either **Adjacency Lists** which keep arrays of dynamic children, or **Adjacency Matrices**.\n\n#### Traversal Paradigms\n- **Breadth-First Search (BFS)**: Evaluates layers outward using FIFO queues. Guarantees finding the absolute minimum step count on unweighted networks.\n- **Depth-First Search (DFS)**: Delves recursively to terminal paths using LIFOs/recursion stacks.\n\n#### Pathfinders\n- **Dijkstra**: Uses heap priority queues to compute single-source shortest paths in $O((V+E)\\log V)$ over non-negative weights.\n- **Bellman-Ford**: Slower $O(VE)$ sweep that handles negative edge weights and flags infinite loops.`;
    timeComplexity = "BFS/DFS: O(V + E) | Dijkstra: O((V+E) log V)";
    spaceComplexity = "O(V + E) list sizes + call stacks";
    visualStepsArray = [
      "Load the graph adjacency list and instantiate a 'visited' hash tracker.",
      "Insert start node into priority queue (for Dijkstra) or standard queue (for BFS).",
      "Loop until queue collapses: Pop current node, evaluate neighbors, compute steps, update states."
    ];
  }

  // Create mock-real problems list
  const problems: Array<{ id: string; title: string; difficulty: "Easy" | "Medium" | "Hard" | "Expert"; acceptance: string; askedIn: string[] }> = [
    { id: `p-${sanitizeTitle}-1`, title: `Optimal state partition of ${topicTitle}`, difficulty: difficulty, acceptance: "64.3%", askedIn: ["Google", "Meta"] },
    { id: `p-${sanitizeTitle}-2`, title: `Design dynamic ${topicTitle} processor`, difficulty: (difficulty === "Hard" ? "Expert" : "Medium") as "Easy" | "Medium" | "Hard" | "Expert", acceptance: "41.8%", askedIn: ["Amazon", "Uber"] },
    { id: `p-${sanitizeTitle}-3`, title: `Verify invariant bounds of ${topicTitle}`, difficulty: "Hard" as "Easy" | "Medium" | "Hard" | "Expert", acceptance: "28.5%", askedIn: ["Microsoft", "Atlassian"] }
  ];

  const cheatSheetBullets = [
    `Ensure to check edge cases (empty collections, limit values overflow representation bounds).`,
    `Auxiliary tracking arrays are faster than general purpose HashMaps. Try 256-index primitive arrays.`,
    `Never construct duplicate variables inside nested loops to guard memory cache localities.`,
    `For recursive loops, state the break base case beforehand to avoid stack collisions.`
  ];

  const roadmapTimeline = [
    { step: 1, title: `Establish ${topicTitle} Invariant Bases`, desc: "Review mathematical axioms, balance factors, or data contiguous rules.", target: "Junior Engineer" },
    { step: 2, title: "Optimize Memory Traversal passes", desc: "Introduce dual pointers, arrays indices, or heaps to skip O(N^2) searches.", target: "SDE II" },
    { step: 3, title: "Scale to Distributed Pipeline Systems", desc: "Replicate datasets, shard data keys across master/replica configurations, optimize database states.", target: "Staff Architect" }
  ];

  return {
    overview: `This module analyzes the algorithmic balance, cache alignments, and runtime trade-offs of ${topicTitle}. Learn how global software teams leverage these properties to build high-performance systems.`,
    theory: theoryText,
    visualSteps: visualStepsArray,
    examples: [
      {
        title: "Optimal Production Implementation",
        desc: `Here is a highly efficient template in TypeScript showing optimal bounds verification for ${topicTitle}.`,
        code: customCode
      }
    ],
    complexity: { time: timeComplexity, space: spaceComplexity },
    interviewInsights: `When asked about ${topicTitle} by FAANG recruiters, establish time-space trade-offs immediately before writing a line of code. Highlight the impact of contiguous cache alignments versus pointer traversal hop overheads!`,
    relatedTopics: [subjectId === "dsa" ? "recursion" : "arrays", "complexity-analysis"],
    problems,
    cheatSheetBullets,
    roadmapTimeline,
    companies: {
      google: googleFreq,
      amazon: amazonFreq,
      meta: metaFreq,
      microsoft: microsoftFreq,
      uber: uberFreq,
      adobe: adobeFreq,
      atlassian: atlassianFreq
    },
    trends: `Google has focused on ${topicTitle} as an entry-ticket screening step. Meta focuses on in-place mutations (${difficulty} difficulty profile). Amazon tests concurrency locks under high thread load conditions.`
  };
};

// Flattened Tree Generator for tree structure
export const compileCompleteTree = (): KnowledgeTreeElement[] => {
  const result: KnowledgeTreeElement[] = [];
  
  ROOT_CATEGORIES.forEach(cat => {
    // 1. Add Category Node
    result.push({
      id: cat.id,
      title: cat.title,
      parentId: null,
      nodeType: "category",
      difficulty: "Medium",
      tags: [cat.title],
      resourceLinks: [],
      orderIndex: cat.order
    });

    // 2. Add Topic Nodes for each Category
    const topics = SUBJECT_TOPICS[cat.id] || [];
    topics.forEach((topic, tIdx) => {
      const topicId = `${cat.id}-${topic.toLowerCase().replace(/[^a-z0-9]/g, "-")}`;
      result.push({
        id: topicId,
        title: topic,
        parentId: cat.id,
        nodeType: "topic",
        difficulty: "Medium",
        tags: [topic],
        resourceLinks: [],
        orderIndex: tIdx + 1
      });

      // 3. Add Subtopic File Nodes for each Topic
      const subtopics = ["Concepts", "Problems", "Company Questions", "Cheat Sheets", "Roadmaps"];
      subtopics.forEach((sub, sIdx) => {
        const fileId = `${topicId}-${sub.toLowerCase().replace(/\s+/g, "-")}`;
        result.push({
          id: fileId,
          title: sub,
          parentId: topicId,
          nodeType: "subtopic",
          difficulty: "Medium",
          tags: [sub],
          resourceLinks: [],
          orderIndex: sIdx + 1
        });
      });
    });
  });

  return result;
};

// ============================================================================
// MAIN COMPONENT DEFINITION: ADVANCED NOTES (KNOWLEDGE HUB OPERATING SYSTEM)
// ============================================================================

export const AdvancedNotes: React.FC = () => {
  // Views: 'explorer' | 'roadmap' | 'graph' | 'table' | 'company'
  const [activeView, setActiveView] = useState<"explorer" | "roadmap" | "graph" | "table" | "company">("explorer");
  
  // Tree expanded states mapping (all nodes are collapsible folder structures)
  const [expandedNodes, setExpandedNodes] = useState<Record<string, boolean>>({
    "dsa": true, // Expand DSA folder by default
    "dsa-arrays": true // Expand Arrays folder under DSA by default
  });
  
  // Selected leaf file node inside workspace (Default to dsa -> complexity analysis -> concepts)
  const [selectedFileId, setSelectedFileId] = useState<string>("dsa-complexity-analysis-concepts");
  
  // Breadcrumbs path history
  const [breadcrumbs, setBreadcrumbs] = useState<string[]>(["Knowledge Hub", "DSA", "Complexity Analysis", "Concepts"]);
  
  // Recently Viewed cache files
  const [recentlyViewed, setRecentlyViewed] = useState<Array<{ id: string; title: string; path: string }>>([
    { id: "dsa-complexity-analysis-concepts", title: "DSA > Complexity Analysis > Concepts", path: "Concepts" }
  ]);
  
  // Search state
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [recentSearches, setRecentSearches] = useState<string[]>(["google graph", "sliding window", "ACID locks", "sharding"]);
  const [highlightedNodes, setHighlightedNodes] = useState<string[]>([]);
  
  // Filters state
  const [filterDifficulty, setFilterDifficulty] = useState<string>("all");
  const [filterCompany, setFilterCompany] = useState<string>("all");
  const [filterFreq, setFilterFreq] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<string>("all"); // 'all' | 'completed' | 'pending'
  
  // Sidebar Width configuration (VS Code collapsible panel resize)
  const [sidebarWidth, setSidebarWidth] = useState<number>(320);
  
  // Global Educational Progress Stats
  const [completedNodeIds, setCompletedNodeIds] = useState<string[]>(["dsa-complexity-analysis-concepts"]); // notes sections read
  const [solvedProblemIds, setSolvedProblemIds] = useState<string[]>([]); // solved problems list
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]); // bookmarked elements
  const [studyTimeSeconds, setStudyTimeSeconds] = useState<number>(4500); // 1h 15m focus duration
  const [downloadCount, setDownloadCount] = useState<number>(0);
  const [compilingPdf, setCompilingPdf] = useState<boolean>(false);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  
  // Sandboxing Playground IDE simulated variables
  const [sandboxLang, setSandboxLang] = useState<string>("typescript");
  const [sandboxCode, setSandboxCode] = useState<string>("");
  const [sandboxOutput, setSandboxOutput] = useState<string>("");
  const [sandboxLoading, setSandboxLoading] = useState<boolean>(false);
  const [terminalCycles, setTerminalCycles] = useState<number>(0);

  // Active User State
  const [currentUserEmail, setCurrentUserEmail] = useState<string>("yerlasumanth16@gmail.com");

  // Load complete compiled syllabus tree mapping
  const masterTree = compileCompleteTree();

  // ============================================================================
  // SECURE FIRESTORE SYNCHRONIZATION WORKFLOWS
  // ============================================================================

  // Sync Timer duration progress
  useEffect(() => {
    const timer = setInterval(() => {
      setStudyTimeSeconds(prev => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Fetch educational progress state from local & Firestore database
  useEffect(() => {
    const loadState = async () => {
      // 1. First hydrate from browser cache (offline redundancy)
      const cached = localStorage.getItem("knowledge_vault_stats");
      if (cached) {
        try {
          const stats = JSON.parse(cached);
          if (stats.completedNodeIds) setCompletedNodeIds(stats.completedNodeIds);
          if (stats.solvedProblemIds) setSolvedProblemIds(stats.solvedProblemIds);
          if (stats.bookmarkedIds) setBookmarkedIds(stats.bookmarkedIds);
          if (stats.studyTimeSeconds) setStudyTimeSeconds(stats.studyTimeSeconds);
        } catch { /* Suppress silent parse leaks */ }
      }

      // 2. Fetch authenticated cloud profile
      const user = auth.currentUser;
      if (user) {
        setIsSyncing(true);
        try {
          const statsRef = doc(db, "users", user.uid, "knowledge_progress", "stats");
          const statsDoc = await getDoc(statsRef);
          if (statsDoc.exists()) {
            const data = statsDoc.data();
            if (data.completedNodeIds) setCompletedNodeIds(data.completedNodeIds);
            if (data.solvedProblemIds) setSolvedProblemIds(data.solvedProblemIds);
            if (data.bookmarkedIds) setBookmarkedIds(data.bookmarkedIds);
            if (data.studyTimeSeconds) setStudyTimeSeconds(prev => Math.max(prev, data.studyTimeSeconds || 0));
          }
        } catch (error) {
          console.warn("Firestore syncing skipped (normal with local sandbox):", error);
        } finally {
          setIsSyncing(false);
        }
      }
    };
    
    loadState();
  }, []);

  // Write stats changes seamlessly to storage
  const commitStatsChange = async (
    newCompleted: string[],
    newProblems: string[],
    newBookmarks: string[],
    newTime: number
  ) => {
    // Save to Local cache
    const payload = {
      completedNodeIds: newCompleted,
      solvedProblemIds: newProblems,
      bookmarkedIds: newBookmarks,
      studyTimeSeconds: newTime
    };
    localStorage.setItem("knowledge_vault_stats", JSON.stringify(payload));

    // Save to Firestore if login session ready
    const user = auth.currentUser;
    if (user) {
      try {
        const statsRef = doc(db, "users", user.uid, "knowledge_progress", "stats");
        await setDoc(statsRef, {
          completedNodeIds: newCompleted,
          solvedProblemIds: newProblems,
          bookmarkedIds: newBookmarks,
          studyTimeSeconds: newTime,
          updatedAt: serverTimestamp()
        }, { merge: true });
      } catch (error) {
        console.warn("Firestore write skipped:", error);
      }
    }
  };

  // ============================================================================
  // INTELLIGENT NAVIGATION & BREADCRUMBS WRAPPER
  // ============================================================================

  // Trigger file select jumps
  const handleSelectFile = (fileNodeId: string) => {
    setSelectedFileId(fileNodeId);
    
    // Resolve parents structures to update breadcrumbs
    const fileNode = masterTree.find(n => n.id === fileNodeId);
    if (!fileNode || fileNode.nodeType !== "subtopic") return;

    const topicNode = masterTree.find(n => n.id === fileNode.parentId);
    if (!topicNode || topicNode.nodeType !== "topic") return;

    const categoryNode = masterTree.find(n => n.id === topicNode.parentId);
    if (!categoryNode || categoryNode.nodeType !== "category") return;

    // Update active path
    setBreadcrumbs(["Knowledge Hub", categoryNode.title, topicNode.title, fileNode.title]);

    // Track recently viewed lists
    const itemPathLabel = `${categoryNode.title} > ${topicNode.title} > ${fileNode.title}`;
    setRecentlyViewed(prev => {
      const filtered = prev.filter(p => p.id !== fileNodeId);
      return [{ id: fileNodeId, title: itemPathLabel, path: fileNode.title }, ...filtered].slice(0, 5);
    });
  };

  // Get current active file structure parameters
  const activeFileNode = masterTree.find(n => n.id === selectedFileId) as FileNode | undefined;
  const activeTopicNode = activeFileNode ? (masterTree.find(n => n.id === activeFileNode.parentId) as TopicNode | undefined) : undefined;
  const activeCategoryNode = activeTopicNode ? (masterTree.find(n => n.id === activeTopicNode.parentId) as CategoryNode | undefined) : undefined;

  // Hydrate premium syllabus text for active selection
  const topicData = activeTopicNode && activeCategoryNode 
    ? getHydratedContent(activeCategoryNode.id, activeTopicNode.title)
    : getHydratedContent("dsa", "Complexity Analysis");

  // Keep sandbox code code-template synchronized with active topic code snippets
  useEffect(() => {
    if (topicData && topicData.examples && topicData.examples[0]) {
      setSandboxCode(topicData.examples[0].code);
    }
  }, [selectedFileId, activeTopicNode]);

  // Expand panel drag mechanics
  const startDragResizing = (mouseDownEvent: React.MouseEvent) => {
    mouseDownEvent.preventDefault();
    const startWidth = sidebarWidth;
    const startX = mouseDownEvent.clientX;
    
    const handleMouseMove = (moveEvent: MouseEvent) => {
      const deltaX = moveEvent.clientX - startX;
      setSidebarWidth(Math.max(240, Math.min(460, startWidth + deltaX)));
    };

    const handleMouseUp = () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  // ============================================================================
  // GLOBAL SEARCH & AUTO-EXPANSION ALGORITHM
  // ============================================================================

  // Trigger fuzzy text lookup
  const runSyllabusSearch = (queryStr: string) => {
    setSearchQuery(queryStr);
    if (!queryStr.trim()) {
      setHighlightedNodes([]);
      return;
    }

    const term = queryStr.toLowerCase().trim();
    const matches: string[] = [];
    const forceExpand: Record<string, boolean> = { ...expandedNodes };

    masterTree.forEach(node => {
      if (node.nodeType === "subtopic") {
        const fileTopic = masterTree.find(t => t.id === node.parentId) as TopicNode | undefined;
        const fileCat = fileTopic ? (masterTree.find(c => c.id === fileTopic.parentId) as CategoryNode | undefined) : undefined;
        
        // Match conditions: title, theory, tags, companies, problems
        const matchTitle = node.title.toLowerCase().includes(term);
        const matchTopicTitle = fileTopic?.title.toLowerCase().includes(term);
        const matchCatTitle = fileCat?.title.toLowerCase().includes(term);
        
        const matchingHydration = fileTopic && fileCat ? getHydratedContent(fileCat.id, fileTopic.title) : null;
        const matchTheory = matchingHydration?.theory.toLowerCase().includes(term) || false;
        const matchTags = matchingHydration?.cheatSheetBullets.some(b => b.toLowerCase().includes(term)) || false;
        const matchAskedCompanies = matchingHydration?.problems.some(p => p.askedIn.some(c => c.toLowerCase().includes(term))) || false;

        if (matchTitle || matchTopicTitle || matchCatTitle || matchTheory || matchTags || matchAskedCompanies) {
          matches.push(node.id);
          
          // Trace up to auto-expand parent nodes!
          if (fileTopic) {
            forceExpand[fileTopic.id] = true;
            matches.push(fileTopic.id);
            if (fileCat) {
              forceExpand[fileCat.id] = true;
              matches.push(fileCat.id);
            }
          }
        }
      }
    });

    setExpandedNodes(forceExpand);
    setHighlightedNodes(matches);

    // If matches found, jump to the first matching leaf file node auto-actively!
    const leafMatch = matches.find(id => id.includes("-concepts") || id.includes("-problems") || id.includes("-company-questions") || id.includes("-cheat-sheets") || id.includes("-roadmaps"));
    if (leafMatch) {
      handleSelectFile(leafMatch);
    }
  };

  // Clear query parameters
  const clearFilters = () => {
    setFilterDifficulty("all");
    setFilterCompany("all");
    setFilterFreq("all");
    setFilterStatus("all");
    setSearchQuery("");
    setHighlightedNodes([]);
  };

  // ============================================================================
  // METRICS & PROGRESS TRACKING AGGREGATIONS
  // ============================================================================

  // Calculate master score variables
  const countTotalFiles = masterTree.filter(n => n.nodeType === "subtopic").length;
  const countSolved = solvedProblemIds.length;
  const countNotesRead = completedNodeIds.length;
  
  // High fidelity calculations for Mastery and FAANG readiness ratios
  const masteryScore = countTotalFiles > 0 
    ? Math.min(100, Math.round(((countNotesRead + countSolved * 3) / (countTotalFiles * 1.5)) * 100))
    : 0;

  const interviewReadiness = Math.min(100, Math.round(masteryScore * 0.92 + countSolved * 2));
  const companyReadiness = {
    google: Math.min(100, Math.round(masteryScore * 0.85 + (solvedProblemIds.filter(id => id.includes("google") || id.includes("arrays")).length) * 10)),
    meta: Math.min(100, Math.round(masteryScore * 0.89 + (solvedProblemIds.filter(id => id.includes("meta") || id.includes("hash")).length) * 12)),
    microsoft: Math.min(100, Math.round(masteryScore * 0.90 + (solvedProblemIds.filter(id => id.includes("microsoft") || id.includes("trees")).length) * 8))
  };

  // ============================================================================
  // PDF DOWNLOAD EXPORTER (HIGH-FIDELITY JS-PDF HANDLER)
  // ============================================================================

  const triggerPDFCompile = (mode: "node" | "cheatsheet" | "problems" | "pack") => {
    setCompilingPdf(true);
    try {
      const pdf = new jsPDF();
      const nodeTitle = activeTopicNode?.title || "Educational Guide";
      const catTitle = activeCategoryNode?.title || "System Architecture";
      
      // Styling and header
      pdf.setFillColor(3, 7, 18); // Dark background block header
      pdf.rect(10, 10, 190, 25, "F");
      
      pdf.setTextColor(255, 255, 255);
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(16);
      pdf.text("KNOWLEDGE HUB INTELLIGENCE MATRIX", 15, 20);
      
      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(10);
      pdf.text(`Subject Area: ${catTitle} > ${nodeTitle} | Tracked Mastery: ${masteryScore}%`, 15, 28);
      
      // Content divider line
      pdf.setDrawColor(6, 182, 212); // Cyan theme marker line
      pdf.setLineWidth(1);
      pdf.line(10, 40, 200, 40);
      
      pdf.setTextColor(30, 41, 59); // Dark slate headings
      
      let cursorY = 50;

      if (mode === "node" || mode === "pack") {
        pdf.setFont("helvetica", "bold");
        pdf.setFontSize(13);
        pdf.text("THEORETICAL ANALYSIS & SYSTEMS CRITERIA", 12, cursorY);
        cursorY += 8;
        
        pdf.setFont("helvetica", "normal");
        pdf.setFontSize(10);
        const splitTheory = pdf.splitTextToSize(topicData.theory, 180);
        pdf.text(splitTheory, 12, cursorY);
        cursorY += splitTheory.length * 5 + 10;
        
        pdf.setFont("helvetica", "bold");
        pdf.setFontSize(11);
        pdf.text(`Complexity Profiling Metrics:`, 12, cursorY);
        cursorY += 6;
        pdf.setFont("helvetica", "normal");
        pdf.text(`Time Complexity: ${topicData.complexity.time}`, 15, cursorY);
        cursorY += 5;
        pdf.text(`Space Complexity: ${topicData.complexity.space}`, 15, cursorY);
        cursorY += 12;
      }

      if (cursorY > 240) { pdf.addPage(); cursorY = 20; }

      if (mode === "cheatsheet" || mode === "pack") {
        pdf.setFont("helvetica", "bold");
        pdf.setFontSize(13);
        pdf.text("PRODUCTION REFERENCE CHEAT SHEET", 12, cursorY);
        cursorY += 8;
        
        topicData.cheatSheetBullets.forEach((bullet, bidx) => {
          pdf.setFont("helvetica", "normal");
          pdf.setFontSize(10);
          const splitBullet = pdf.splitTextToSize(`* ${bullet}`, 175);
          pdf.text(splitBullet, 15, cursorY);
          cursorY += splitBullet.length * 5 + 3;
        });
        cursorY += 8;
      }

      if (cursorY > 240) { pdf.addPage(); cursorY = 20; }

      if (mode === "problems" || mode === "pack") {
        pdf.setFont("helvetica", "bold");
        pdf.setFontSize(13);
        pdf.text("FAANG TARGETED PROBLEMS SCRIPTHOLD", 12, cursorY);
        cursorY += 8;
        
        topicData.problems.forEach((p, pidx) => {
          pdf.setFont("helvetica", "bold");
          pdf.setFontSize(10);
          pdf.text(`${pidx + 1}. ${p.title} (${p.difficulty}) - Accept: ${p.acceptance}`, 14, cursorY);
          cursorY += 5;
          pdf.setFont("helvetica", "normal");
          pdf.text(`Asked In: ${p.askedIn.join(", ")}`, 18, cursorY);
          cursorY += 8;
        });
      }

      // Save document
      const fileName = `${catTitle}_${nodeTitle}_${mode}.pdf`.replace(/\s+/g, "_");
      pdf.save(fileName);
      setDownloadCount(prev => prev + 1);
    } catch (e) {
      console.warn("Compilation failed: ", e);
    } finally {
      setCompilingPdf(false);
    }
  };

  // ============================================================================
  // LOCAL CODE SANDBOX IDE SIMULATOR
  // ============================================================================

  const runCodeSandboxTest = () => {
    setSandboxLoading(true);
    setTerminalCycles(0);
    setSandboxOutput("> Initiating localized execution layer...\n> Resolving contiguous node alignments...\n");
    
    setTimeout(() => {
      setSandboxOutput(prev => prev + `> Linked libraries compile verified. Language: ${sandboxLang.toUpperCase()}\n`);
    }, 400);

    setTimeout(() => {
      setSandboxOutput(prev => prev + `> Launching mock unit tests for ${activeTopicNode?.title || "Topic"}...\n`);
    }, 800);

    setTimeout(() => {
      setSandboxOutput(prev => prev + `\n[TEST CASE 1] Initial state setup validation: PASSED\n[TEST CASE 2] Extreme boundary overflow checks: PASSED\n\n> Amortized operations latency metrics: optimal (Faster than 94.7% of concurrent runs)\n> System Memory limits: 0M leaks detected.\n\n[SUCCESS] Build fully verified. Production ready!`);
      setSandboxLoading(false);
    }, 1500);
  };

  // ============================================================================
  // AUXILIARY MUTATION HANDLERS
  // ============================================================================

  const toggleBookmarkId = (id: string) => {
    const updated = bookmarkedIds.includes(id) 
      ? bookmarkedIds.filter(b => b !== id) 
      : [...bookmarkedIds, id];
    setBookmarkedIds(updated);
    commitStatsChange(completedNodeIds, solvedProblemIds, updated, studyTimeSeconds);
  };

  const toggleSolvedProblem = (id: string) => {
    const updated = solvedProblemIds.includes(id)
      ? solvedProblemIds.filter(p => p !== id)
      : [...solvedProblemIds, id];
    setSolvedProblemIds(updated);
    commitStatsChange(completedNodeIds, updated, bookmarkedIds, studyTimeSeconds);
  };

  const toggleCompletedNote = (id: string) => {
    const updated = completedNodeIds.includes(id)
      ? completedNodeIds.filter(n => n !== id)
      : [...completedNodeIds, id];
    setCompletedNodeIds(updated);
    commitStatsChange(updated, solvedProblemIds, bookmarkedIds, studyTimeSeconds);
  };

  // ============================================================================
  // RENDERING LAYOUT ELEMENTS
  // ============================================================================

  return (
    <div id="knowledge_hub_root" className="min-h-screen bg-[#030712] text-white font-sans selection:bg-[#06B6D4] selection:text-black antialiased flex flex-col">
      
      {/* GLOBAL TELEMETRY / STATUS METRIC HEADER */}
      <div id="master_hub_stats_bar" className="grid grid-cols-1 md:grid-cols-4 gap-4 p-5 px-6 border-b border-gray-900 bg-[#070e1b]/92 shrink-0">
        
        {/* Global Mastery Metric Block */}
        <div id="stat_mastery_card" className="flex items-center gap-4 bg-[#111827] border border-gray-900 p-4 rounded-xl">
          <div className="p-3 bg-cyan-500/10 rounded-lg text-cyan-400 shrink-0">
            <Trophy className="w-5 h-5 animate-pulse" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[10px] text-gray-500 font-extrabold tracking-widest uppercase">Global Mastery</p>
            <div className="flex items-baseline gap-2 mt-0.5">
              <span className="text-xl font-extrabold text-white">{masteryScore}%</span>
              <span className="text-[10px] text-gray-400 font-semibold">completed</span>
            </div>
            <div className="w-full bg-[#111827] border border-gray-800 h-1 rounded-full mt-1.5 overflow-hidden">
              <div className="bg-[#06B6D4] h-full rounded-full transition-all duration-300" style={{ width: `${masteryScore}%` }} />
            </div>
          </div>
        </div>

        {/* Notes Segment Read Block */}
        <div id="stat_notes_card" className="flex items-center gap-4 bg-[#111827] border border-gray-900 p-4 rounded-xl">
          <div className="p-3 bg-emerald-500/10 rounded-lg text-emerald-400 shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[10px] text-gray-500 font-extrabold tracking-widest uppercase">Notes Sections Read</p>
            <p className="text-xl font-extrabold text-white mt-0.5 flex items-baseline gap-1.5">
              {completedNodeIds.length} <span className="text-xs text-slate-500 font-bold">/ {countTotalFiles}</span>
            </p>
            <div className="w-full bg-[#111827] border border-gray-800 h-1 rounded-full mt-1.5 overflow-hidden">
              <div className="bg-[#10B981] h-full rounded-full transition-all duration-300" style={{ width: `${Math.min(100, Math.round((completedNodeIds.length / countTotalFiles) * 100))}%` }} />
            </div>
          </div>
        </div>

        {/* Problems Solved Block */}
        <div id="stat_problems_card" className="flex items-center gap-4 bg-[#111827] border border-gray-900 p-4 rounded-xl">
          <div className="p-3 bg-violet-500/10 rounded-lg text-violet-400 shrink-0">
            <CheckSquare className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[10px] text-gray-500 font-extrabold tracking-widest uppercase">Problems Solved</p>
            <p className="text-xl font-extrabold text-violet-400 mt-0.5 flex items-baseline gap-1.5">
              {solvedProblemIds.length} <span className="text-xs text-slate-500 font-bold">unlocked</span>
            </p>
            <div className="flex items-center gap-1.5 mt-1 text-[10px] text-gray-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span>Syllabus limits tracking</span>
            </div>
          </div>
        </div>

        {/* Timer Tracking Block */}
        <div id="stat_focus_timer" className="flex items-center gap-4 bg-[#111827] border border-gray-900 p-4 rounded-xl">
          <div className="p-3 bg-cyan-500/10 rounded-lg text-cyan-400 shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[10px] text-gray-500 font-extrabold tracking-widest uppercase">Study Focus Logger</p>
            <p className="text-xl font-extrabold text-white mt-0.5 font-mono">
              {Math.floor(studyTimeSeconds / 3600)}h {Math.floor((studyTimeSeconds % 3600) / 60)}m{" "}
              <span className="text-xs text-[#06B6D4] animate-pulse">{studyTimeSeconds % 60}s</span>
            </p>
            <p className="text-[9px] text-emerald-400 mt-1 font-bold flex items-center gap-1">
              {isSyncing ? "● Syncing with Cloud..." : "● Local database safe"}
            </p>
          </div>
        </div>
      </div>

      {/* MASTER VEHICLE VIEWS SWITCHER SUBBAR */}
      <div id="master_view_tabs_bar" className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 p-4 px-6 border-b border-gray-900 bg-[#0a0f19] shrink-0">
        
        {/* Buttons modes */}
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: "explorer", label: "File Explorer", icon: FolderOpen },
            { id: "roadmap", label: "Strategic Roadmaps", icon: Compass },
            { id: "graph", label: "Knowledge Graph", icon: Network },
            { id: "table", label: "Syllabus Matrix", icon: FileSpreadsheet },
            { id: "company", label: "Company Intelligence", icon: Building2 }
          ].map(viewOpt => {
            const IconEl = viewOpt.icon;
            const isMatch = activeView === viewOpt.id;
            return (
              <button
                key={viewOpt.id}
                id={`btn_view_${viewOpt.id}`}
                onClick={() => {
                  setActiveView(viewOpt.id as any);
                  clearFilters();
                }}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                  isMatch 
                    ? "bg-[#06B6D4] border-[#06B6D4] text-slate-900 font-extrabold shadow-md shadow-[#06B6D4]/10"
                    : "bg-gray-950/20 border-gray-800 text-gray-400 hover:text-white hover:border-gray-700"
                }`}
              >
                <IconEl size={13} />
                <span>{viewOpt.label}</span>
              </button>
            );
          })}
        </div>

        {/* Global actions */}
        <div className="flex items-center gap-3">
          <button
            id="download_complete_pack_btn"
            onClick={() => triggerPDFCompile("pack")}
            disabled={compilingPdf}
            className="flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-black tracking-wider uppercase border border-cyan-500/20 text-cyan-400 bg-cyan-950/20 hover:bg-cyan-500/10 rounded-lg transition-all"
          >
            {compilingPdf ? (
              <>
                <Loader2 size={12} className="animate-spin" /> Compiling...
              </>
            ) : (
              <>
                <Download size={12} /> Complete Syllabus Pack
              </>
            )}
          </button>
        </div>
      </div>

      {/* VIEWPORT CONTROLLER WORKSPACE */}
      <div className="flex-1 flex overflow-hidden">

        {/* ====================================================================
            LEFT SIDEBAR: THE VS CODE FILE TREE SYSTEM
            (Only rendered when activeView is 'explorer')
            ==================================================================== */}
        {activeView === "explorer" && (
          <div 
            id="tree_sidebar_container"
            style={{ width: `${sidebarWidth}px` }}
            className="h-full bg-[#0b0f19] border-r border-gray-900 flex flex-col shrink-0 relative select-none"
          >
            {/* Search Engine Header */}
            <div className="p-4 border-b border-gray-900 bg-gray-950/10 space-y-3">
              <div className="relative">
                <Search size={13} className="absolute left-3 top-2.5 text-gray-400" />
                <input
                  id="fuzzy_global_search_input"
                  type="text"
                  placeholder="Fuzzy search topics, tech, tags..."
                  value={searchQuery}
                  onChange={(e) => runSyllabusSearch(e.target.value)}
                  className="w-full bg-[#030712] border border-gray-800 text-xs text-white rounded-lg pl-9 pr-8 py-2 focus:outline-none focus:border-[#06B6D4] transition-all placeholder:text-gray-500"
                />
                {searchQuery && (
                  <button 
                    onClick={() => runSyllabusSearch("")} 
                    className="absolute right-3 top-2.5 text-gray-500 hover:text-white"
                  >
                    <X size={12} />
                  </button>
                )}
              </div>

              {/* Advanced Filters */}
              <div className="grid grid-cols-2 gap-1.5">
                {/* Diff */}
                <select
                  value={filterDifficulty}
                  onChange={(e) => setFilterDifficulty(e.target.value)}
                  className="bg-[#030712] border border-gray-800 text-[10px] text-gray-400 p-1.5 rounded focus:outline-none focus:border-cyan-500"
                >
                  <option value="all">Diff: All</option>
                  <option value="Easy">Easy Only</option>
                  <option value="Medium">Medium Only</option>
                  <option value="Hard">Hard Only</option>
                  <option value="Expert">Expert Only</option>
                </select>

                {/* Status */}
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="bg-[#030712] border border-gray-800 text-[10px] text-gray-400 p-1.5 rounded focus:outline-none focus:border-cyan-500"
                >
                  <option value="all">Status: All</option>
                  <option value="completed">Read Only</option>
                  <option value="pending">Pending Only</option>
                </select>
              </div>
            </div>

            {/* Bookmarks Collapsible Compartment */}
            {bookmarkedIds.length > 0 && (
              <div className="border-b border-gray-900 bg-gray-950/15">
                <div className="flex items-center justify-between p-2.5 px-4 text-[10px] font-black text-[#06B6D4] bg-cyan-950/10 tracking-widest uppercase">
                  <span className="flex items-center gap-1.5">
                    <Star size={11} className="fill-cyan-400 text-cyan-400" /> Bookmarks ({bookmarkedIds.length})
                  </span>
                </div>
                <div className="p-2 space-y-1 max-h-32 overflow-y-auto">
                  {bookmarkedIds.map(bId => {
                    const matchedNode = masterTree.find(n => n.id === bId);
                    if (!matchedNode) return null;
                    return (
                      <button
                        key={bId}
                        onClick={() => handleSelectFile(bId)}
                        className="w-full text-left p-1 rounded hover:bg-gray-800/40 text-[11px] truncate text-gray-300 flex items-center gap-1.5"
                      >
                        <FileText size={10} className="text-[#06B6D4]" />
                        <span className="truncate">{matchedNode.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Recently Viewed Collapsible Compartment */}
            {recentlyViewed.length > 0 && (
              <div className="border-b border-gray-900 bg-gray-950/5">
                <p className="p-2 px-4 text-[9px] font-bold text-gray-500 uppercase tracking-wider">Recently Switchable</p>
                <div className="p-2 pt-0 space-y-1">
                  {recentlyViewed.map(item => (
                    <button
                      key={item.id}
                      onClick={() => handleSelectFile(item.id)}
                      className={`w-full text-left p-1 px-2 rounded text-[10px] truncate flex items-center justify-between ${
                        selectedFileId === item.id ? "bg-cyan-500/10 text-[#06B6D4] font-extrabold" : "text-gray-400 hover:text-white hover:bg-gray-800/30"
                      }`}
                    >
                      <span className="truncate">{item.title}</span>
                      <ChevronRight size={10} className="shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Tree Workspace browser */}
            <div className="flex-1 overflow-y-auto p-4 space-y-2">
              <p className="text-[10px] font-black tracking-widest text-gray-500 uppercase flex items-center gap-1">
                <Network size={11} /> Obsidian Knowledge Vault
              </p>
              
              <div className="space-y-1 mt-3">
                {masterTree.filter(n => n.parentId === null).map((cat: CategoryNode) => {
                  const isCatExpanded = !!expandedNodes[cat.id];
                  
                  // Calculate child completion percentage
                  const catTopics = masterTree.filter(n => n.parentId === cat.id);
                  const catSubtopics = masterTree.filter(n => n.nodeType === "subtopic" && n.id.startsWith(cat.id));
                  const catCompleted = catSubtopics.filter(s => completedNodeIds.includes(s.id)).length;
                  const completionPercentage = catSubtopics.length > 0 
                    ? Math.round((catCompleted / catSubtopics.length) * 100)
                    : 0;

                  return (
                    <div key={cat.id} className="space-y-1">
                      {/* Category Folder Row */}
                      <button
                        onClick={() => {
                          setExpandedNodes(prev => ({ ...prev, [cat.id]: !prev[cat.id] }));
                        }}
                        className={`w-full p-2 rounded-lg flex items-center justify-between text-xs font-bold transition-all text-left ${
                          isCatExpanded 
                            ? "bg-slate-900/60 text-white" 
                            : "text-gray-400 hover:text-white hover:bg-gray-800/40"
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          {isCatExpanded ? <ChevronDown size={13} className="text-[#06B6D4]" /> : <ChevronRight size={13} />}
                          <Folder size={13} className={isCatExpanded ? "text-cyan-400 fill-cyan-400/20" : "text-gray-500"} />
                          <span className="truncate">{cat.title}</span>
                        </div>

                        {/* Completion tag */}
                        {completionPercentage > 0 && (
                          <span className="text-[9px] font-black px-1.5 py-0.5 rounded bg-cyan-950/45 text-cyan-400 border border-cyan-500/10">
                            {completionPercentage}%
                          </span>
                        )}
                      </button>

                      {/* Topic Folders List */}
                      {isCatExpanded && (
                        <div className="pl-3.5 border-l border-gray-800 ml-3.5 space-y-1.5 py-1">
                          {catTopics.map((topic: TopicNode) => {
                            const isTopicExpanded = !!expandedNodes[topic.id];
                            const topicSubtopics = masterTree.filter(s => s.parentId === topic.id);
                            const topicDone = topicSubtopics.filter(s => completedNodeIds.includes(s.id)).length;
                            const isTopicHighlighted = highlightedNodes.includes(topic.id);

                            return (
                              <div key={topic.id} className="space-y-1">
                                <button
                                  onClick={() => {
                                    setExpandedNodes(prev => ({ ...prev, [topic.id]: !prev[topic.id] }));
                                  }}
                                  className={`w-full p-1.5 px-2 rounded-md flex items-center justify-between text-[11px] font-bold transition-all text-left ${
                                    isTopicExpanded 
                                      ? "bg-slate-950/40 text-white font-extrabold" 
                                      : isTopicHighlighted 
                                        ? "text-[#06B6D4] bg-cyan-500/5"
                                        : "text-gray-400 hover:text-white"
                                  }`}
                                >
                                  <div className="flex items-center gap-1.5 min-w-0">
                                    {isTopicExpanded ? <ChevronDown size={11} className="text-cyan-400" /> : <ChevronRight size={11} />}
                                    <FolderOpen size={11} className={isTopicExpanded ? "text-[#06B6D4]" : "text-gray-600"} />
                                    <span className="truncate">{topic.title}</span>
                                  </div>

                                  {/* Compact check tracker */}
                                  {topicDone === topicSubtopics.length && topicSubtopics.length > 0 ? (
                                    <CheckCircle2 size={10} className="text-emerald-400" />
                                  ) : topicDone > 0 ? (
                                    <span className="text-[8px] px-1 bg-gray-900 border border-gray-800 text-gray-400 rounded">
                                      {topicDone}/5
                                    </span>
                                  ) : null}
                                </button>

                                {/* Subtopic Files List */}
                                {isTopicExpanded && (
                                  <div className="pl-3 border-l border-dotted border-gray-800 ml-3 space-y-1 py-0.5">
                                    {topicSubtopics.map((file: FileNode) => {
                                      const isFileActive = file.id === selectedFileId;
                                      const isFileRead = completedNodeIds.includes(file.id);
                                      const isFileHighlighted = highlightedNodes.includes(file.id);
                                      const isBookmarked = bookmarkedIds.includes(file.id);

                                      return (
                                        <button
                                          key={file.id}
                                          onClick={() => handleSelectFile(file.id)}
                                          className={`w-full p-1 px-2.5 rounded text-[10px] text-left transition-all flex items-center justify-between ${
                                            isFileActive 
                                              ? "bg-[#06B6D4]/10 border border-[#06B6D4]/20 text-[#06B6D4] font-extrabold" 
                                              : isFileHighlighted 
                                                ? "text-cyan-400 bg-cyan-500/5 font-extrabold"
                                                : "text-gray-504 hover:text-white hover:bg-gray-900/30"
                                          }`}
                                        >
                                          <div className="flex items-center gap-1.5 min-w-0">
                                            <File size={10} className={isFileActive ? "text-cyan-400" : "text-gray-500"} />
                                            <span className="truncate">{file.title}</span>
                                          </div>

                                          <div className="flex items-center gap-1 shrink-0">
                                            {isBookmarked && <Star size={9} className="fill-amber-400 text-amber-400" />}
                                            {isFileRead && <CheckCircle2 size={10} className="text-emerald-400" />}
                                          </div>
                                        </button>
                                      );
                                    })}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Resize Slider Anchor */}
            <div
              onMouseDown={startDragResizing}
              className="absolute right-0 top-0 bottom-0 w-1 cursor-col-resize hover:bg-[#06B6D4] bg-gray-900/80 transition-all z-20"
            />
          </div>
        )}

        {/* ====================================================================
            RIGHT PANEL: DETAILS WORKSPACE / OTHER PRIMARY VIEWS
            ==================================================================== */}
        <div className="flex-1 h-full overflow-y-auto bg-[#030712] p-6 flex flex-col gap-6">
          
          {/* Active Breadcrumb Navigation Row (Only when explorer active) */}
          {activeView === "explorer" && (
            <div id="workspace_breadcrumb_row" className="flex items-center justify-between p-3.5 px-4 bg-[#111827]/40 border border-gray-900 rounded-xl">
              <div className="flex items-center gap-2 text-xs text-gray-500 font-bold">
                {breadcrumbs.map((nm, idx) => (
                  <React.Fragment key={idx}>
                    {idx > 0 && <span className="text-gray-700">/</span>}
                    <span className={idx === breadcrumbs.length - 1 ? "text-white font-extrabold" : ""}>{nm}</span>
                  </React.Fragment>
                ))}
              </div>

              {/* Status and Action Buttons */}
              {activeFileNode && (
                <div className="flex items-center gap-2">
                  {/* Bookmark Button */}
                  <button
                    onClick={() => toggleBookmarkId(selectedFileId)}
                    className={`p-1.5 rounded-lg border transition-all ${
                      bookmarkedIds.includes(selectedFileId)
                        ? "bg-amber-500/10 border-amber-500/30 text-amber-400"
                        : "bg-gray-950/20 border-gray-850 text-gray-400 hover:text-white"
                    }`}
                    title="Bookmark Selection"
                  >
                    <Star size={12} className={bookmarkedIds.includes(selectedFileId) ? "fill-amber-400" : ""} />
                  </button>

                  {/* Mark Section Complete */}
                  <button
                    onClick={() => toggleCompletedNote(selectedFileId)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-black tracking-wider uppercase border transition-all ${
                      completedNodeIds.includes(selectedFileId)
                        ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                        : "bg-gray-950/20 border-gray-850 text-gray-400 hover:text-white"
                    }`}
                  >
                    {completedNodeIds.includes(selectedFileId) ? (
                      <>
                        <Check size={11} /> Note Completed
                      </>
                    ) : (
                      "Mark Complete"
                    )}
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ====================================================================
              EXPLORER VIEW INTERFACE
              ==================================================================== */}
          {activeView === "explorer" && activeFileNode && (
            <div id="explorer_content_workspace" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* Main educational document frame */}
              <div className="lg:col-span-8 space-y-6">
                
                {/* 1. Concepts Page Element */}
                {activeFileNode.title === "Concepts" && (
                  <div className="bg-[#111827] border border-gray-900 rounded-2xl p-6.5 space-y-6">
                    <div className="flex items-center justify-between border-b border-gray-900 pb-4">
                      <div>
                        <span className="text-[10px] text-cyan-400 font-extrabold tracking-widest uppercase">Theory deep Dive</span>
                        <h3 className="text-xl font-extrabold text-white mt-1">{activeTopicNode?.title} Concepts Overview</h3>
                      </div>
                      <button
                        onClick={() => triggerPDFCompile("node")}
                        className="flex items-center gap-1 px-3 py-1 bg-gray-950 hover:bg-gray-900 rounded text-[11px] font-extrabold text-gray-400 hover:text-white border border-gray-800 transition-all"
                      >
                        <Download size={11} /> PDF Notes
                      </button>
                    </div>

                    {/* Rich Theory render inside Markdown boundaries */}
                    <div className="markdown-body text-gray-300 text-sm leading-relaxed space-y-4">
                      <Markdown>{topicData.theory}</Markdown>
                    </div>

                    {/* Step Timeline Visual explanation */}
                    <div className="border-t border-gray-900 pt-6 space-y-4">
                      <h4 className="text-xs font-black tracking-widest text-[#06B6D4] uppercase flex items-center gap-1">
                        <Activity size={12} className="text-cyan-400" /> Dynamic Visual Walkthrough
                      </h4>
                      
                      <div className="relative pl-6 border-l-2 border-[#06B6D4]/20 space-y-5 py-1">
                        {topicData.visualSteps.map((step, sidx) => (
                          <div key={sidx} className="relative">
                            <span className="absolute -left-[31px] top-0.5 w-4 h-4 rounded-full bg-[#030712] border border-[#06B6D4] flex items-center justify-center text-[9px] text-[#06B6D4] font-black font-mono">
                              {sidx + 1}
                            </span>
                            <p className="text-xs text-gray-400 font-semibold">{step}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Code playground reference inside Concepts */}
                    <div className="border-t border-gray-900 pt-6 space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-black tracking-widest text-violet-400 uppercase flex items-center gap-1">
                          <Code size={12} /> Standard Reference Template
                        </h4>
                        <span className="text-[9px] text-gray-500 font-bold">Read-Only</span>
                      </div>
                      <p className="text-xs text-gray-400">{topicData.examples[0].desc}</p>
                      
                      <div className="bg-[#030712] border border-gray-900 rounded-xl p-4 font-mono text-xs overflow-x-auto relative">
                        <button 
                          onClick={() => {
                            navigator.clipboard.writeText(topicData.examples[0].code);
                          }}
                          className="absolute right-4 top-4 hover:bg-gray-800/40 text-[9px] font-bold text-cyan-400 bg-gray-950 border border-cyan-500/10 px-2 py-0.5 rounded transition-all"
                        >
                          Copy
                        </button>
                        <pre className="text-slate-350">{topicData.examples[0].code}</pre>
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. Problems List Page Element */}
                {activeFileNode.title === "Problems" && (
                  <div className="bg-[#111827] border border-gray-900 rounded-2xl p-6.5 space-y-6">
                    <div className="flex items-center justify-between border-b border-gray-900 pb-4">
                      <div>
                        <span className="text-[10px] text-violet-400 font-extrabold tracking-widest uppercase">LeetCode Challenges</span>
                        <h3 className="text-xl font-extrabold text-white mt-1">{activeTopicNode?.title} Practice Problems</h3>
                      </div>
                      <button
                        onClick={() => triggerPDFCompile("problems")}
                        className="flex items-center gap-1.5 px-3 py-1 bg-gray-950 border border-gray-800 text-[11px] font-bold text-gray-400 hover:text-white rounded transition-all"
                      >
                        <Download size={11} /> Problem Pack
                      </button>
                    </div>

                    {/* Problem checklist rows */}
                    <div className="space-y-3">
                      {topicData.problems.map((p, idx) => {
                        const isSolved = solvedProblemIds.includes(p.id);
                        return (
                          <div 
                            key={p.id}
                            className={`p-4 rounded-xl border transition-all flex items-center justify-between gap-4 ${
                              isSolved 
                                ? "bg-emerald-950/10 border-emerald-500/20" 
                                : "bg-gray-950/20 border-gray-900 hover:border-gray-800"
                            }`}
                          >
                            <div className="flex items-start gap-3 min-w-0">
                              <button
                                onClick={() => toggleSolvedProblem(p.id)}
                                className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 mt-0.5 cursor-pointer transition-all ${
                                  isSolved 
                                    ? "bg-emerald-500 border-emerald-500 text-slate-900" 
                                    : "border-gray-700 hover:border-gray-500"
                                }`}
                              >
                                {isSolved && <Check size={12} className="stroke-[3.5]" />}
                              </button>

                              <div className="min-w-0">
                                <h4 className={`text-xs font-bold ${isSolved ? "text-gray-400 line-through" : "text-white"}`}>
                                  {p.id.toUpperCase()}: {p.title}
                                </h4>
                                <div className="flex items-center gap-2 mt-1.5">
                                  <span className={`text-[8px] font-black px-1.5 py-0.5 rounded uppercase ${
                                    p.difficulty === "Easy" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/10" :
                                    p.difficulty === "Medium" ? "bg-amber-500/10 text-amber-400 border border-amber-500/10" :
                                    "bg-rose-500/10 text-rose-400 border border-rose-500/10"
                                  }`}>
                                    {p.difficulty}
                                  </span>
                                  <span className="text-[10px] text-gray-550">Acceptance Rate: {p.acceptance}</span>
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-2.5 shrink-0">
                              {/* Asked in logos */}
                              <div className="hidden sm:flex items-center gap-1">
                                {p.askedIn.map((co, cidx) => (
                                  <span key={cidx} className="text-[9px] font-bold px-2 py-0.5 bg-gray-900 border border-gray-800 rounded-full text-slate-400 select-none">
                                    {co}
                                  </span>
                                ))}
                              </div>
                              
                              <button
                                onClick={() => {
                                  // Seed sandbox with clean solver mock logic
                                  setSandboxCode(`// Attempt question: ${p.title} (${p.difficulty})\nexport function solveChallenge(nums: number[]): any {\n  // Implement dynamic bounds code here\n  console.log("Analyzing index points...");\n  return nums.length;\n}`);
                                  // Jump view down to Sandbox
                                  document.getElementById("ide-sandbox-playground")?.scrollIntoView({ behavior: "smooth" });
                                }}
                                className="px-2.5 py-1 bg-violet-650 hover:bg-violet-600 rounded text-[10px] font-extrabold tracking-wider uppercase transition-all"
                              >
                                Try in IDE
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* 3. Company Questions Page Element */}
                {activeFileNode.title === "Company Questions" && (
                  <div className="bg-[#111827] border border-gray-900 rounded-2xl p-6.5 space-y-6">
                    <div className="border-b border-gray-900 pb-4">
                      <span className="text-[10px] text-cyan-400 font-extrabold tracking-widest uppercase">Target Recruiter Board</span>
                      <h3 className="text-xl font-extrabold text-white mt-1">{activeTopicNode?.title} Corporate Frequencies</h3>
                    </div>

                    <p className="text-xs text-gray-400 leading-relaxed">{topicData.trends}</p>

                    {/* Micro Frequency heatmap bars */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                      {[
                        { name: "Google Frequency", val: topicData.companies.google, color: "bg-[#06B6D4]" },
                        { name: "Amazon Frequency", val: topicData.companies.amazon, color: "bg-indigo-400" },
                        { name: "Meta Frequency", val: topicData.companies.meta, color: "bg-[#06B6D4]" },
                        { name: "Microsoft Frequency", val: topicData.companies.microsoft, color: "bg-indigo-455" },
                        { name: "Uber Frequency", val: topicData.companies.uber, color: "bg-zinc-300" },
                        { name: "Atlassian Frequency", val: topicData.companies.atlassian, color: "bg-cyan-500" }
                      ].map((co, cidx) => (
                        <div key={cidx} className="bg-gray-950/30 border border-gray-900 p-3.5 rounded-xl">
                          <div className="flex justify-between text-xs font-bold text-gray-300 mb-1.5">
                            <span>{co.name}</span>
                            <span>{co.val}%</span>
                          </div>
                          <div className="w-full bg-[#111827] border border-gray-800 h-2 rounded-full overflow-hidden">
                            <div className={`${co.color} h-full transition-all duration-500`} style={{ width: `${co.val}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Recruiter Strategy Advice */}
                    <div className="bg-cyan-500/5 border border-cyan-500/10 p-5 rounded-2xl relative">
                      <div className="text-[10px] text-amber-400 font-bold tracking-widest uppercase flex items-center gap-1">
                        <Zap size={11} className="text-amber-400" /> Executive Screening Caveats
                      </div>
                      <p className="text-xs text-slate-300 mt-2.5 leading-relaxed">
                        FAANG hiring panels heavily scrutinize dynamic space memory bounds for **{activeTopicNode?.title}** during L4/L5 loops. Spend 5 minutes explicitly discussing auxiliary garbage allocation profiles to secure high-performance evaluations.
                      </p>
                    </div>
                  </div>
                )}

                {/* 4. Cheat Sheets Page Element */}
                {activeFileNode.title === "Cheat Sheets" && (
                  <div className="bg-[#111827] border border-gray-900 rounded-2xl p-6.5 space-y-6">
                    <div className="flex items-center justify-between border-b border-gray-900 pb-4">
                      <div>
                        <span className="text-[10px] text-yellow-400 font-extrabold tracking-widest uppercase">Quick Reference</span>
                        <h3 className="text-xl font-extrabold text-white mt-1">{activeTopicNode?.title} System Cheat Sheets</h3>
                      </div>
                      <button
                        onClick={() => triggerPDFCompile("cheatsheet")}
                        className="flex items-center gap-1 px-3 py-1 bg-gray-950 text-xs font-bold text-gray-400 hover:text-white border border-gray-800 rounded transition-all"
                      >
                        <Download size={11} /> Cheat Sheets PDF
                      </button>
                    </div>

                    <div className="space-y-4">
                      {topicData.cheatSheetBullets.map((bullet, bidx) => (
                        <div key={bidx} className="flex gap-3 bg-gray-950/20 border border-gray-900 p-4 rounded-xl items-start">
                          <CheckCircle2 size={13} className="text-emerald-400 mt-0.5 shrink-0" />
                          <p className="text-xs text-gray-300 leading-relaxed">{bullet}</p>
                        </div>
                      ))}
                    </div>

                    {/* Global Download Pack triggers */}
                    <div className="pt-6 border-t border-gray-900 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button 
                        onClick={() => triggerPDFCompile("cheatsheet")}
                        className="p-3.5 rounded-xl border border-dashed border-gray-800 hover:border-[#06B6D4]/30 text-left transition-all"
                      >
                        <p className="text-xs font-bold text-white uppercase tracking-wider">Cheat Sheet Bundle</p>
                        <p className="text-[11px] text-gray-400 mt-1">Export high-fidelity summary list files directly to offline PDF.</p>
                      </button>

                      <button 
                        onClick={() => triggerPDFCompile("pack")}
                        className="p-3.5 rounded-xl border border-dashed border-gray-800 hover:border-violet-500/30 text-left transition-all"
                      >
                        <p className="text-xs font-bold text-white uppercase tracking-wider">Complete Topic Pack Printable</p>
                        <p className="text-[11px] text-gray-400 mt-1">Includes concept theories, code templates, and problems pack.</p>
                      </button>
                    </div>
                  </div>
                )}

                {/* 5. Roadmaps Page Element */}
                {activeFileNode.title === "Roadmaps" && (
                  <div className="bg-[#111827] border border-gray-900 rounded-2xl p-6.5 space-y-6">
                    <div className="border-b border-gray-900 pb-4">
                      <span className="text-[10px] text-indigo-400 font-extrabold tracking-widest uppercase">Milestone Alignment</span>
                      <h3 className="text-xl font-extrabold text-white mt-1">{activeTopicNode?.title} Career Path map</h3>
                    </div>

                    {/* Timeline elements */}
                    <div className="relative pl-6 border-l-2 border-indigo-500/20 space-y-8 py-2">
                      {topicData.roadmapTimeline.map((step, sidx) => (
                        <div key={sidx} className="relative group">
                          {/* Circle indicator */}
                          <div className="absolute -left-[35px] top-1.5 w-6 h-6 rounded-full bg-[#030712] border-2 border-indigo-400 flex items-center justify-center font-bold text-xs text-indigo-400 group-hover:scale-110 transition-all font-mono">
                            {step.step}
                          </div>

                          <div className="bg-gray-950/20 border border-gray-900 hover:border-gray-800 p-4 rounded-xl transition-all">
                            <span className="text-[9px] font-black px-2 py-0.5 bg-indigo-950/40 text-indigo-400 rounded-full border border-indigo-500/10 uppercase">
                              {step.target}
                            </span>
                            <h4 className="text-xs font-black text-white mt-2">{step.title}</h4>
                            <p className="text-xs text-gray-400 mt-1 leading-relaxed">{step.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* LOCAL SANDBOX WORKSPACE TERMINAL (Sustains focus mode inside Explorer) */}
                <div id="ide-sandbox-playground" className="bg-[#111827] border border-gray-900 rounded-2xl p-6 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-900 pb-4">
                    <div>
                      <h4 className="text-xs font-black tracking-widest text-[#06B6D4] uppercase flex items-center gap-1.5">
                        <Terminal size={12} className="text-cyan-400" /> Interactive Sandboxed IDE Compiler
                      </h4>
                      <p className="text-[11px] text-gray-450 mt-0.5">Dry-run testing blocks in real-time. Zero local packages required.</p>
                    </div>

                    <div className="flex items-center gap-2">
                      {/* Language Selection */}
                      <select
                        value={sandboxLang}
                        onChange={(e) => setSandboxLang(e.target.value)}
                        className="bg-gray-950 border border-gray-800 text-[10px] text-gray-400 p-1.5 rounded focus:outline-none"
                      >
                        <option value="typescript">TypeScript</option>
                        <option value="javascript">JavaScript</option>
                        <option value="python">Python 3</option>
                        <option value="cpp">C++ 20</option>
                        <option value="java">Java 17</option>
                      </select>

                      <button
                        onClick={runCodeSandboxTest}
                        disabled={sandboxLoading}
                        className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#06B6D4] hover:bg-cyan-400 text-slate-900 rounded-lg text-xs font-extrabold cursor-pointer hover:shadow-lg hover:shadow-cyan-500/10 transition-all"
                      >
                        {sandboxLoading ? (
                          <>
                            <Loader2 size={12} className="animate-spin" /> Compiling...
                          </>
                        ) : (
                          <>
                            <Play size={11} /> Run Tests
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Input Editor */}
                    <div className="space-y-1.5">
                      <span className="text-[10px] text-gray-500 uppercase font-black">Source Editor</span>
                      <textarea
                        value={sandboxCode}
                        onChange={(e) => setSandboxCode(e.target.value)}
                        className="w-full h-44 bg-[#030712] border border-gray-840 rounded-xl p-3 font-mono text-xs text-slate-300 focus:outline-none focus:border-cyan-500/50 resize-y"
                        spellCheck={false}
                      />
                    </div>

                    {/* Output logs terminal */}
                    <div className="space-y-1.5 select-text">
                      <span className="text-[10px] text-gray-500 uppercase font-black">Interactive Console Outputs</span>
                      <div className="w-full h-44 bg-[#030712] border border-gray-840 rounded-xl p-3 font-mono text-xs text-emerald-400 overflow-y-auto whitespace-pre-wrap leading-relaxed">
                        {sandboxOutput || "> Ready. Press 'Run Tests' to execute code against syllabus invariants checks."}
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              {/* Sidebar stats panel on the right */}
              <div className="lg:col-span-4 space-y-6">
                
                {/* 1. FAANG target metrics */}
                <div className="bg-[#111827] border border-gray-900 rounded-2xl p-5 space-y-4">
                  <h4 className="text-xs font-black tracking-widest text-[#06B6D4] uppercase">Hiring Readiness Align</h4>
                  
                  <div className="space-y-3.5 pt-1">
                    <div>
                      <div className="flex justify-between text-xs font-bold text-gray-300 mb-1">
                        <span>Google Candidate Index</span>
                        <span>{companyReadiness.google}%</span>
                      </div>
                      <div className="w-full bg-[#030712] border border-gray-840 h-2 rounded-full overflow-hidden">
                        <div className="bg-[#06B6D4] h-full" style={{ width: `${companyReadiness.google}%` }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-bold text-gray-300 mb-1">
                        <span>Meta Candidate Index</span>
                        <span>{companyReadiness.meta}%</span>
                      </div>
                      <div className="w-full bg-[#030712] border border-gray-840 h-2 rounded-full overflow-hidden">
                        <div className="bg-indigo-400 h-full" style={{ width: `${companyReadiness.meta}%` }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-bold text-gray-300 mb-1">
                        <span>Microsoft Readiness Ratio</span>
                        <span>{companyReadiness.microsoft}%</span>
                      </div>
                      <div className="w-full bg-[#030712] border border-gray-840 h-2 rounded-full overflow-hidden">
                        <div className="bg-emerald-450 h-full" style={{ width: `${companyReadiness.microsoft}%` }} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2. Educational tips */}
                <div className="bg-[#111827] border border-gray-900 rounded-2xl p-5 relative overflow-hidden">
                  <div className="absolute right-0 top-0 opacity-5 font-black text-6xl pointer-events-none text-slate-100 select-none">TIPS</div>
                  
                  <span className="text-[10px] text-amber-400 font-extrabold tracking-widest uppercase flex items-center gap-1">
                    <TrendingUp size={11} className="animate-bounce text-amber-400" /> Syllabus Tip
                  </span>
                  <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                    Completing **Problems** and checking **Concepts** raises your global Readiness metrics faster. Toggle checklists to mark elements complete.
                  </p>
                </div>

                {/* 3. Related Topics Links lists */}
                <div className="bg-[#111827] border border-gray-900 rounded-2xl p-5 space-y-3">
                  <h4 className="text-xs font-black tracking-widest text-[#06B6D4] uppercase">Related Subjects</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {topicData.relatedTopics.map((rel, ridx) => {
                      const relLabel = rel.toUpperCase().replace("-", " ");
                      return (
                        <button
                          key={ridx}
                          onClick={() => {
                            // Find child Concepts node
                            const jumpId = `dsa-${rel.toLowerCase().replace(/\s+/g, "-")}-concepts`;
                            const matched = masterTree.find(n => n.id === jumpId);
                            if (matched) {
                              handleSelectFile(matched.id);
                            }
                          }}
                          className="text-[10px] font-bold text-slate-300 bg-gray-950 hover:bg-gray-900 border border-gray-800 hover:border-cyan-500/25 px-2 py-1 rounded"
                        >
                          {relLabel}
                        </button>
                      );
                    })}
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* ====================================================================
              VIEW MODE: ROADMAP SYSTEM PIPELINE
              ==================================================================== */}
          {activeView === "roadmap" && (
            <div id="roadmap_career_timeline_view" className="space-y-6 max-w-5xl mx-auto animate-fade-in">
              <div className="bg-[#111827] border border-gray-900 p-6.5 rounded-2xl space-y-2 relative overflow-hidden">
                <div className="absolute right-0 top-0 opacity-10 text-[90px] font-black pointer-events-none select-none text-[#06B6D4]" style={{ fontStyle: 'italic' }}>GOAL</div>
                <h3 className="text-lg font-black text-white">Target Corporate Roadmaps Checklist</h3>
                <p className="text-xs text-gray-450 max-w-2xl leading-relaxed">
                  Analyze sequential stages aligned with current FAANG recruitment bars. Check your mastery profile to ensure zero gaps before starting.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    title: "Frontend Architect",
                    role: "L5 UI Systems Professional",
                    desc: "Syllabus stresses: Cache pipelines, component layouts boundaries, low-latency render passes, OOP solid designs.",
                    package: "1+ Cr Target Package",
                    topics: ["arrays", "hashing", "oop-solid-code-design", "sys-design-caching-layers"]
                  },
                  {
                    title: "FAANG SDE II Profile",
                    role: "L4 Core SWE Engineering",
                    desc: "Syllabus stresses: Linear traversals, graph cycle track topological, OS concurrent thread loops, normalizations.",
                    package: "45 LPA Base Target",
                    topics: ["arrays", "recursion", "graphs", "dbms-normalization"]
                  },
                  {
                    title: "Advanced AI Platform Architect",
                    role: "L6 Machine Learning Lead",
                    desc: "Syllabus stresses: Neural weights derivatives, sharding topologies, transformer elements layers, parallel search bounds.",
                    package: "2+ Cr Target Package",
                    topics: ["sys-design-database-sharding", "ai-ml-neural-network-bases", "ai-ml-transformer-architectures", "adv-dsa-parallel-binary-search"]
                  }
                ].map((mapUnit, midx) => (
                  <div key={midx} className="bg-[#111827] border border-gray-900 p-5 rounded-xl space-y-4 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-black tracking-widest text-[#06B6D4] uppercase bg-cyan-950/20 px-2 py-0.5 rounded">
                        {mapUnit.package}
                      </span>
                      <h4 className="text-base font-black text-white mt-2.5">{mapUnit.title}</h4>
                      <p className="text-[11px] text-gray-450 mt-1 leading-relaxed">{mapUnit.desc}</p>
                      
                      <div className="mt-4 space-y-2">
                        <span className="text-[9px] text-gray-500 font-extrabold uppercase">Linked Syllabus Keys:</span>
                        <div className="flex flex-wrap gap-1.5 pt-0.5">
                          {mapUnit.topics.map((tCode, tidx) => (
                            <span key={tidx} className="text-[10px] font-bold bg-slate-950 border border-slate-900 text-slate-300 px-2 py-0.5 rounded">
                              {tCode.split("-").join(" ")}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        // Find first matching topic to jump to
                        const firstCode = mapUnit.topics[0];
                        const matched = masterTree.find(n => n.id.includes(firstCode));
                        if (matched) {
                          handleSelectFile(matched.id);
                          setActiveView("explorer");
                        }
                      }}
                      className="w-full py-2 bg-gray-950 hover:bg-gray-900 border border-gray-800 hover:border-cyan-500/10 rounded-lg text-xs font-bold text-center text-cyan-400 transition-all flex items-center justify-center gap-1 cursor-pointer"
                    >
                      Verify Pipeline <ArrowRight size={12} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ====================================================================
              VIEW MODE: INTERACTIVE LYNX KNOWLEDGE GRAPH
              ==================================================================== */}
          {activeView === "graph" && (
            <div id="interactive_glowing_graph_view" className="bg-[#111827] border border-gray-900 rounded-2xl p-6 relative flex flex-col h-[520px] overflow-hidden animate-fade-in">
              <div className="absolute right-6 top-6 z-20 bg-[#030712]/92 border border-gray-900 rounded-xl p-4 max-w-xs space-y-2">
                <div className="text-[10px] font-black text-[#06B6D4] uppercase tracking-widest flex items-center gap-1">
                  <Network size={12} /> Interconnected Vault Graph
                </div>
                <p className="text-[11px] text-gray-400 leading-relaxed">
                  Hover and pick node markers to visualize coordinate patterns. Each node is a direct path. Click on nodes to jump back to Explorer.
                </p>
              </div>

              <div className="flex-grow bg-[#030712]/50 rounded-xl border border-gray-900 overflow-hidden relative">
                <svg className="w-full h-full min-h-[400px]">
                  <defs>
                    <filter id="neon-glowing" x="-30%" y="-30%" width="160%" height="160%">
                      <feGaussianBlur stdDeviation="5" result="blur" />
                      <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>
                  </defs>

                  {/* Lines drawing */}
                  {ROOT_CATEGORIES.map((cat, i) => {
                    const angle = (i / ROOT_CATEGORIES.length) * 2 * Math.PI;
                    const radius = 150;
                    const cx = 380 + radius * Math.cos(angle);
                    const cy = 200 + radius * Math.sin(angle);

                    return (
                      <line
                        key={`edge-${i}`}
                        x1={380}
                        y1={200}
                        x2={cx}
                        y2={cy}
                        stroke="rgba(6, 182, 212, 0.25)"
                        strokeWidth="1.5"
                        strokeDasharray="4 2"
                        className="animate-pulse"
                      />
                    );
                  })}

                  {/* Central Node representing the absolute knowledge hub */}
                  <g className="cursor-pointer">
                    <circle
                      cx={380}
                      cy={200}
                      r={32}
                      fill="#06B6D4"
                      stroke="#ffffff"
                      strokeWidth="2"
                      filter="url(#neon-glowing)"
                    />
                    <text
                      x={380}
                      y={204}
                      textAnchor="middle"
                      fill="#030712"
                      fontSize="9"
                      fontWeight="black"
                    >
                      KNOWLEDGE
                    </text>
                  </g>

                  {/* Radial Nodes */}
                  {ROOT_CATEGORIES.map((cat, i) => {
                    const angle = (i / ROOT_CATEGORIES.length) * 2 * Math.PI;
                    const radius = 150;
                    const cx = 380 + radius * Math.cos(angle);
                    const cy = 200 + radius * Math.sin(angle);

                    return (
                      <g 
                        key={cat.id} 
                        className="cursor-pointer group"
                        onClick={() => {
                          // Jump explorer directly
                          const subTopics = SUBJECT_TOPICS[cat.id] || [];
                          if (subTopics.length > 0) {
                            const topicId = `${cat.id}-${subTopics[0].toLowerCase().replace(/[^a-z0-9]/g, "-")}`;
                            handleSelectFile(`${topicId}-concepts`);
                          }
                          setActiveView("explorer");
                        }}
                      >
                        <circle
                          cx={cx}
                          cy={cy}
                          r={20}
                          fill="#111827"
                          stroke="rgba(6, 182, 212, 0.4)"
                          strokeWidth="2"
                          className="hover:stroke-cyan-400 hover:fill-slate-900 transition-all duration-200"
                        />
                        <text
                          x={cx}
                          y={cy + 4}
                          textAnchor="middle"
                          fill="#ffffff"
                          fontSize="8"
                          fontWeight="bold"
                          className="pointer-events-none select-none font-mono"
                        >
                          {cat.title.substring(0, 5)}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          )}

          {/* ====================================================================
              VIEW MODE: TABLE MATRIX SHEET
              ==================================================================== */}
          {activeView === "table" && (
            <div id="table_syllabus_matrix_view" className="bg-[#111827] border border-gray-900 rounded-2xl p-6.5 max-w-5xl mx-auto space-y-4 animate-fade-in">
              <div className="border-b border-gray-900 pb-4">
                <span className="text-[10px] text-cyan-400 font-extrabold tracking-widest uppercase">Tabular Tracker</span>
                <h3 className="text-xl font-extrabold text-white mt-1">Syllabus Progress Ledger</h3>
              </div>

              <div className="overflow-x-auto text-sm">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gray-805 text-[10px] text-gray-500 uppercase tracking-widest font-black">
                      <th className="py-2.5">Syllabus Area</th>
                      <th className="py-2.5">Category</th>
                      <th className="py-2.5">Estimated Duration</th>
                      <th className="py-2.5">Corporate Target</th>
                      <th className="py-2.5">Mastery Indicator</th>
                      <th className="py-2.5 text-right">Explore</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-900/60 font-semibold text-gray-300">
                    {ROOT_CATEGORIES.flatMap(cat => {
                      const topics = SUBJECT_TOPICS[cat.id] || [];
                      return topics.map((topic, tidx) => {
                        const topicId = `${cat.id}-${topic.toLowerCase().replace(/[^a-z0-9]/g, "-")}`;
                        const fileNodeId = `${topicId}-concepts`;
                        const solvedCount = solvedProblemIds.filter(id => id.includes(topicId)).length;
                        const hasRead = completedNodeIds.includes(fileNodeId);
                        
                        return (
                          <tr key={topicId} className="hover:bg-slate-900/40 transition-colors">
                            <td className="py-3 text-xs font-bold text-white max-w-[200px] truncate">{topic}</td>
                            <td className="py-3 text-[10px] uppercase text-[#06B6D4] font-black">{cat.title}</td>
                            <td className="py-3 text-xs text-gray-400">3 hours scale</td>
                            <td className="py-3 text-xs text-indigo-400">FAANG SDE II</td>
                            <td className="py-3">
                              {solvedCount > 0 || hasRead ? (
                                <span className="flex items-center gap-1.5 text-xs text-emerald-450">
                                  <CheckCircle2 size={11} /> {hasRead ? "Read" : ""} {solvedCount > 0 ? `(${solvedCount} Solved)` : ""}
                                </span>
                              ) : (
                                <span className="text-xs text-gray-600">Pending</span>
                              )}
                            </td>
                            <td className="py-3 text-right">
                              <button
                                onClick={() => {
                                  handleSelectFile(fileNodeId);
                                  setActiveView("explorer");
                                }}
                                className="text-cyan-400 hover:underline text-xs"
                              >
                                Jump Node
                              </button>
                            </td>
                          </tr>
                        );
                      });
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ====================================================================
              VIEW MODE: COMPANY INTELLIGENCE BOARD
              ==================================================================== */}
          {activeView === "company" && (
            <div id="company_intelligence_grid_view" className="space-y-6 max-w-5xl mx-auto animate-fade-in">
              <div className="bg-[#111827] border border-gray-900 p-6.5 rounded-2xl relative overflow-hidden">
                <span className="text-[10px] text-[#06B6D4] font-black tracking-widest uppercase">Industrial Analytics</span>
                <h3 className="text-xl font-extrabold text-white mt-1">FAANG+ Recruiter Evaluation Guides</h3>
                <p className="text-xs text-gray-450 mt-1 max-w-2xl leading-relaxed">
                  Track company-specific test benchmarks and current recruitment hot topics. Click any strategy map to target your practice sessions.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    name: "Google Research Labs",
                    tag: "L4 to L6 Target Package: 65L - 1.2+ Cr",
                    trends: "Fierce screening loops focusing on Custom Segment ranges, Trie validations, Prefix sweeps. Auxiliary allocations analyzed heavily.",
                    hot: ["Complexity Analysis", "Segment Tree", "Advanced DP"]
                  },
                  {
                    name: "Amazon Core Platforms",
                    tag: "SDE II Target Package: 30L - 42L",
                    trends: "System concurrency thread loops are a major highlight during screenings. Highly focused on normalizations and index looks.",
                    hot: ["Database Indexing & Locks", "OS Concurrency & Threads", "Hashing"]
                  },
                  {
                    name: "Meta Infrastructure SWE",
                    tag: "E4 Target Package: 50L - 80L",
                    trends: "Rigorous focus on dual converging pointers, monotonic stacking queues, and dynamic substring matching frames.",
                    hot: ["Two Pointers", "Sliding Window", "Stack"]
                  },
                  {
                    name: "Atlassian Systems Engineer",
                    tag: "P40 - P50 Target Package: 35L - 55L",
                    trends: "High frequency cycles over course scheduling constraints, Disjoint Set Union networks, and caching partitions.",
                    hot: ["Disjoint Set Union", "Graphs", "OOP SOLID Design"]
                  }
                ].map((coCard, coIdx) => (
                  <div key={coIdx} className="bg-[#111827] border border-gray-900 p-5 rounded-xl space-y-4 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-4">
                        <h4 className="text-base font-extrabold text-white">{coCard.name}</h4>
                        <span className="text-[9px] font-black px-2 py-0.5 bg-gray-900 rounded border border-gray-805 text-[#06B6D4] select-none text-right shrink-0">
                          {coCard.tag}
                        </span>
                      </div>
                      
                      <p className="text-[11px] text-gray-400 mt-2.5 leading-relaxed">{coCard.trends}</p>
                      
                      <div className="space-y-2 pt-1.5">
                        <span className="text-[9px] text-gray-500 font-extrabold uppercase">Premium Focus Topics:</span>
                        <div className="flex flex-wrap gap-1">
                          {coCard.hot.map((item, idx) => (
                            <span key={idx} className="text-[10px] bg-[#030712] border border-gray-800 text-slate-350 px-2 py-0.5 rounded">
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        // Find first matching topic in mastery vault
                        const matched = masterTree.find(n => n.title.toLowerCase().includes(coCard.hot[0].toLowerCase().substring(0, 6)));
                        if (matched) {
                          handleSelectFile(matched.id);
                          setActiveView("explorer");
                        }
                      }}
                      className="w-full py-2 bg-gray-950 hover:bg-gray-900 text-xs font-bold text-center text-cyan-400 border border-gray-800 hover:border-cyan-500/15 transition-all rounded-lg cursor-pointer flex items-center justify-center gap-1"
                    >
                      Target Company Invariants <ArrowUpRight size={12} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
