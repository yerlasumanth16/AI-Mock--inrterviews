import { KnowledgeNode, KnowledgeEdge, Roadmap } from "./knowledgeTypes";

export const KNOWLEDGE_CATEGORIES = [
  { id: "dsa", name: "DSA", desc: "Data Structures & Algorithms core foundations" },
  { id: "advanced-dsa", name: "Advanced DSA", desc: "Complex collections, segment trees, non-trivial queries" },
  { id: "os", name: "Operating Systems", desc: "Threads, scheduling, paging, disk algorithms, deadlocks" },
  { id: "dbms", name: "DBMS", desc: "Triggers, indexing models, normalization levels, CP/AP partitions" },
  { id: "networks", name: "Computer Networks", desc: "TCP/IP sliding window, BGP route metrics, security layers" },
  { id: "oop", name: "OOP", desc: "Object-oriented paradigms, solid design, design patterns" },
  { id: "system-design", name: "System Design", desc: "Microservices layout, replication, caching, sharding topologies" },
  { id: "ai-ml", name: "AI & ML", desc: "Neural layouts, activation derivatives, vector searches, transformer blocks" },
  { id: "behavioral", name: "Behavioral Interviews", desc: "STAR principles, performance metrics, conflict pitches" },
  { id: "company-prep", name: "Company Preparation", desc: "Curated profiles, specific company logs, frequency matrices" }
];

export const KNOWLEDGE_NODES: KnowledgeNode[] = [
  // --- DSA NODES ---
  {
    id: "comp-analysis",
    title: "Complexity Analysis",
    category: "DSA",
    parent: null,
    estimatedTime: "2 hours",
    interviewFrequency: "High",
    packageLevel: "10 LPA",
    companies: ["Google", "Amazon", "Microsoft"],
    tags: ["Big O", "Asymptotic Bounds", "Recursion Tree"],
    theory: `Understanding Time and Space complexity is the cornerstone of writing elite-level code.
1. **Asymptotic Notations**:
   - **Big O (O)**: Upper bound, worst-case execution envelope.
   - **Omega (Ω)**: Lower bound, best-case scenario.
   - **Theta (Θ)**: Tight bound, exact scaling rate.
   
2. **Master Theorem formula**:
   Used for recurrences of the form: $T(n) = aT(n/b) + f(n)$
   Ensures logarithmic state boundaries are computed easily.
   
3. **Space Bounds**:
   Auxiliary Space is memory used excluding parameters, while Space Complexity covers all allocated segments.`,
    complexity: { time: "O(1) to evaluate equations", space: "O(1) extra space" },
    visualExplanation: [
      "1. Identify loops: Sequential loops add ($N + M$), nested loops multiply ($N * M$).",
      "2. Check division steps: Division by constant factor scales as O(log N) (e.g. Binary Search).",
      "3. Account for call stack depth in recursively spawned execution frames."
    ],
    commonPatterns: ["Dropping constants", "Nested loops scale products", "Recurrence relation expansion"],
    interviewInsights: "Always mention Space Complexity BEFORE the interviewer has to ask. Standard memory restrictions apply to mobile systems or container scaling.",
    codeSnippet: `// Example of binary pruning time scale: O(log N)
export function binaryPruningSearch(arr: number[], value: number): number {
  let left = 0, right = arr.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] === value) return mid;
    else if (arr[mid] < value) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}`,
    problems: [
      { id: "p-comp-1", title: "Recurrence Tree evaluation", difficulty: "Easy", acceptance: "92%", askedIn: ["Microsoft"] },
      { id: "p-comp-2", title: "Amortized continuous stack complexity", difficulty: "Medium", acceptance: "78%", askedIn: ["Google", "Amazon"] }
    ],
    cheatSheets: ["O(1) < O(log N) < O(N) < O(N log N) < O(N²) < O(2^N)"],
    relatedTopicIds: ["arrays", "recursion"]
  },
  {
    id: "arrays",
    title: "Arrays",
    category: "DSA",
    parent: null,
    estimatedTime: "3 hours",
    interviewFrequency: "High",
    packageLevel: "20 LPA",
    companies: ["Amazon", "Meta", "Google", "Goldman Sachs"],
    tags: ["Contiguous Memory", "Subarrays", "Prefix Sum"],
    theory: `Arrays store elements in contiguous blocks of virtual memory. This layout guarantees O(1) random access indexes.
Key array paradigms are:
1. **Sliding Window**: Moving continuous sub-bounds.
2. **Two Pointers**: Converging bounds or slow-fast pointers.
3. **Prefix Sums**: Multi-range queries made in O(1) time after O(N) preprocessing.`,
    complexity: { time: "Random Access: O(1) | Insertion/Deletion: O(N)", space: "O(N) layout memory" },
    visualExplanation: [
      "1. Index access points to direct physical address offsets ($BaseAddress + Index * ElementSize$).",
      "2. Shifting is required if elements are deleted or appended inside middle bounds."
    ],
    commonPatterns: ["Dual pointers converging from ends", "Accumulating prefix hash bounds", "Dynamic-sizing buffers"],
    interviewInsights: "Beware of array index overflow boundaries, especially when summing array elements or calculating standard midpoints.",
    codeSnippet: `// Standard O(1) Range-Query with Prefix Sums
export function constructPrefixSum(arr: number[]): number[] {
  const prefix = new Array(arr.length);
  prefix[0] = arr[0];
  for (let i = 1; i < arr.length; i++) {
    prefix[i] = prefix[i - 1] + arr[i];
  }
  return prefix;
}`,
    problems: [
      { id: "p-arr-1", title: "Two Sum", difficulty: "Easy", acceptance: "49%", askedIn: ["Google", "Amazon"] },
      { id: "p-arr-2", title: "Container With Most Water", difficulty: "Medium", acceptance: "54%", askedIn: ["Meta", "Adobe", "Uber"] },
      { id: "p-arr-3", title: "First Missing Positive", difficulty: "Hard", acceptance: "37%", askedIn: ["Microsoft", "Google"] }
    ],
    cheatSheets: ["Prefix Sum eliminates nested subarray scanning", "Array mutation in-place saves memory space"],
    relatedTopicIds: ["comp-analysis", "two-pointers", "sliding-window"]
  },
  {
    id: "strings",
    title: "Strings",
    category: "DSA",
    parent: null,
    estimatedTime: "3 hours",
    interviewFrequency: "High",
    packageLevel: "20 LPA",
    companies: ["Google", "Apple", "Microsoft"],
    tags: ["Anagrams", "Palindromes", "Pattern Matching"],
    theory: `Strings are character sequences. In languages like Java or Python, strings are immutable, creating a high-overhead memory garbage layout unless managed via string builders.
Optimized string matching utilizes tries, rolling hashes (KMP, Rabin-Karp), and suffix arrays.`,
    complexity: { time: "Comparison: O(N) | Concatenation: O(N)", space: "O(N)" },
    visualExplanation: [
      "1. Check if characters represent palindromes by mapping converging bounds.",
      "2. Moving sliding window tracks unique substring frequencies."
    ],
    commonPatterns: ["Rolling Hash matches", "Sliding window string bounds", "Frequency mapping with arrays"],
    interviewInsights: "String hashing is prone to collisions. Mention Rabin-Karp double hashing when talking to Google or Meta interviewers.",
    codeSnippet: `// Fast palindromic sequence checker
export function isPalindrome(str: string): boolean {
  let l = 0, r = str.length - 1;
  while (l < r) {
    if (str[l] !== str[r]) return false;
    l++;
    r--;
  }
  return true;
}`,
    problems: [
      { id: "p-str-1", title: "Valid Anagram", difficulty: "Easy", acceptance: "63%", askedIn: ["Amazon", "Uber"] },
      { id: "p-str-2", title: "Longest Palindromic Substring", difficulty: "Medium", acceptance: "32%", askedIn: ["Microsoft", "FAANG"] }
    ],
    cheatSheets: ["Map strings to 26-integer size frequency arrays to avoid heavy hash tables"],
    relatedTopicIds: ["arrays", "sliding-window"]
  },
  {
    id: "hashing",
    title: "Hashing",
    category: "DSA",
    parent: null,
    estimatedTime: "2 hours",
    interviewFrequency: "High",
    packageLevel: "30 LPA",
    companies: ["Meta", "Netflix", "Atlassian"],
    tags: ["Hash Maps", "Collision Resolution", "Chaining"],
    theory: `Hashing projects arbitrary data maps to fixed index frames via hash functions: $h(k) = k \\pmod m$.
Collision handling includes:
1. **Chaining**: Linked lists inside bucket slots.
2. **Open Addressing**: Linear probing, quadratic probing, or double hashing.`,
    complexity: { time: "Search/Insert: O(1) amortized | Space: O(N)", space: "O(N)" },
    visualExplanation: [
      "1. Put key through the hashing formula to resolve a positive integer offset index.",
      "2. Place key-value payload in a designated collision-chain bucket list."
    ],
    commonPatterns: ["Frequency tracker maps", "Constant time value presence validation", "Bucketed indexes"],
    interviewInsights: "Amortized O(1) can degrade to O(N) if collisions converge on the same list index. Explain rehashing steps to preserve low-density indices.",
    codeSnippet: `// Simple custom frequency map
export function getFrequencyMap(items: string[]): Map<string, number> {
  const map = new Map<string, number>();
  for (const item of items) {
    map.set(item, (map.get(item) || 0) + 1);
  }
  return map;
}`,
    problems: [
      { id: "p-hash-1", title: "Group Anagrams", difficulty: "Medium", acceptance: "67%", askedIn: ["Meta", "Apple"] }
    ],
    cheatSheets: ["Use maps for high frequency lookups, use sets for presence validations"],
    relatedTopicIds: ["arrays", "strings"]
  },
  {
    id: "recursion",
    title: "Recursion",
    category: "DSA",
    parent: null,
    estimatedTime: "3 hours",
    interviewFrequency: "Medium",
    packageLevel: "20 LPA",
    companies: ["Google", "Swiggy", "Amazon"],
    tags: ["Base Case", "Call Stacks", "Divide and Conquer"],
    theory: `Recursion is structural self-reference.
1. **Base Case**: Breaks the recursive spiral. Must be verified before executing recursive logic.
2. **Recurrence Relation**: Formula linking larger problems to subproblems (e.g. Fibonacci, Merge Sort).
3. **Stack Overflow Avoidance**: Max stack depth represents logical boundaries. Tail recursion optimizations can help.`,
    complexity: { time: "Dependent on branching branches (commonly O(k^N))", space: "O(Callstack depth)" },
    visualExplanation: [
      "1. Spawn function execution frame.",
      "2. Continue spawning sub-frames until base condition satisfies.",
      "3. Unroll stack values to consolidate final answer returns."
    ],
    commonPatterns: ["Divide and conquer divisions", "Recursive tree backtracking", "State path building"],
    interviewInsights: "Always mention the recursive stack space footprint. Stack overflows represent critical crash risk in real production APIs.",
    codeSnippet: `// Classic Divide and Conquer: Merge Sort step
export function mergeSort(arr: number[]): number[] {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  return merge(left, right);
}
function merge(l: number[], r: number[]): number[] {
  const res: number[] = [];
  let li = 0, ri = 0;
  while (li < l.length && ri < r.length) {
    if (l[li] < r[ri]) res.push(l[li++]);
    else res.push(r[ri++]);
  }
  return res.concat(l.slice(li)).concat(r.slice(ri));
}`,
    problems: [
      { id: "p-rec-1", title: "Fibonacci numbers scaling", difficulty: "Easy", acceptance: "69%", askedIn: ["Uber"] },
      { id: "p-rec-2", title: "Tower of Hanoi moves", difficulty: "Medium", acceptance: "50%", askedIn: ["Atlassian"] }
    ],
    cheatSheets: ["State Base Cases immediately to prevent infinite recursions"],
    relatedTopicIds: ["comp-analysis", "backtracking"]
  },
  {
    id: "linked-lists",
    title: "Linked Lists",
    category: "DSA",
    parent: null,
    estimatedTime: "2 hours",
    interviewFrequency: "High",
    packageLevel: "20 LPA",
    companies: ["Meta", "Amazon", "Flipkart"],
    tags: ["Pointers", "Singly Linked", "Doubly Linked"],
    theory: `Linked Lists assemble elements non-contiguously, linking elements via forward/backward node pointers.
1. **Singly Linked**: Holds value and 'next' pointer.
2. **Doubly Linked**: Holds value, 'next', and 'prev' pointer.
3. **Circular List**: Loops tail node reference back to head sequence.`,
    complexity: { time: "Lookup: O(N) | Insertion/Deletion (indexed): O(1)", space: "O(N)" },
    visualExplanation: [
      "1. Head node -> Node A -> Node B -> Null.",
      "2. Manipulate next hooks securely to isolate or insert mid-points without losing node contexts."
    ],
    commonPatterns: ["Fast & slow pointers (Floyd's Cycle)", "Dummy node headers", "Reversing link arrows"],
    interviewInsights: "Using a 'dummy head node' saves you from complex if-else code checks for head mutations. Great visual style!",
    codeSnippet: `// Node interface and fast reversing sequence
export interface ListNode {
  val: number;
  next: ListNode | null;
}
export function reverseList(head: ListNode | null): ListNode | null {
  let prev = null, curr = head;
  while (curr !== null) {
    const nextTemp = curr.next;
    curr.next = prev;
    prev = curr;
    curr = nextTemp;
  }
  return prev;
}`,
    problems: [
      { id: "p-ll-1", title: "Reverse Linked List", difficulty: "Easy", acceptance: "73%", askedIn: ["Google", "Meta"] },
      { id: "p-ll-2", title: "Linked List Cycle Detection", difficulty: "Medium", acceptance: "46%", askedIn: ["Microsoft", "Flipkart"] }
    ],
    cheatSheets: ["Dummy Head simplifies coding boundaries immensely", "Slow/fast pointers pinpoints list cycle nodes"],
    relatedTopicIds: ["two-pointers"]
  },
  {
    id: "stack",
    title: "Stack",
    category: "DSA",
    parent: null,
    estimatedTime: "2 hours",
    interviewFrequency: "High",
    packageLevel: "20 LPA",
    companies: ["Atlassian", "Microsoft", "Uber"],
    tags: ["LIFO", "Monotonic Stack", "Balanced Parentheses"],
    theory: `Stacks are Last-In, First-Out (LIFO) buffers.
1. **Core Operations**: Push, Pop, Peek, isEmpty (all O(1)).
2. **Monotonic Stack**: Elements strictly ascend/descend. Extremely useful to calculate immediate greater/less elements in O(N).`,
    complexity: { time: "Push/Pop: O(1) | Space: O(N)", space: "O(N)" },
    visualExplanation: [
      "1. Push value on stack heap.",
      "2. Pop returns top-of-stack element index.",
      "3. Monotonic stacks pop intermediate lower values to sustain decreasing arrays."
    ],
    commonPatterns: ["Matching balanced symbols", "Monotonic stack arrays", "Simulating program call stacks"],
    interviewInsights: "Whenever you require evaluating closest greater/smaller constraints, Monotonic Stack should immediately enter discussion.",
    codeSnippet: `// Balanced parentheses check implementation
export function isValidParentheses(s: string): boolean {
  const stack: string[] = [];
  const map: Record<string, string> = { ")": "(", "}": "{", "]": "[" };
  for (const char of s) {
    if (["(", "{", "["].includes(char)) {
      stack.push(char);
    } else {
      if (stack.pop() !== map[char]) return false;
    }
  }
  return stack.length === 0;
}`,
    problems: [
      { id: "p-stk-1", title: "Valid Parentheses", difficulty: "Easy", acceptance: "41%", askedIn: ["Google", "Atlassian"] },
      { id: "p-stk-2", title: "Daily Temperatures (Monotonic)", difficulty: "Medium", acceptance: "66%", askedIn: ["Meta", "Uber"] }
    ],
    cheatSheets: ["Monotonic stack extracts elements' immediate bounds in single sweeps"],
    relatedTopicIds: ["arrays", "queue"]
  },
  {
    id: "queue",
    title: "Queue",
    category: "DSA",
    parent: null,
    estimatedTime: "2 hours",
    interviewFrequency: "High",
    packageLevel: "10 LPA",
    companies: ["Amazon", "Google", "Goldman Sachs"],
    tags: ["FIFO", "Circular Queue", "Dequee"],
    theory: `Queues are First-In, First-Out (FIFO) buffers.
1. **Core Operations**: Enqueue, Dequeue (O(1)).
2. **Double Ended Queue (Deque)**: Insertion/Deletion both at front and rear. Perfect for sliding window max algorithms.`,
    complexity: { time: "Enqueue/Dequeue: O(1) | Space: O(N)", space: "O(N)" },
    visualExplanation: [
      "1. Elem introduced at back (Rear enqueue).",
      "2. Elem extracted at front (Front dequeue).",
      "3. Circular pointers prevent buffer wastage."
    ],
    commonPatterns: ["Breadth first level traversal", "Dynamic window maximum tracking", "Task queue buffers"],
    interviewInsights: "Using sliding-window-max bounds becomes trivial if you maintain indices inside double-ended queues (Deques). Check this in detail.",
    codeSnippet: `// Queue-based BFS Node Level mapping
export interface BFSNode {
  val: number;
  neighbors: BFSNode[];
}
export function trackBFS(start: BFSNode): number[] {
  const queue: BFSNode[] = [start];
  const visited = new Set<BFSNode>();
  const res: number[] = [];
  visited.add(start);
  while (queue.length > 0) {
    const curr = queue.shift()!;
    res.push(curr.val);
    for (const neighbor of curr.neighbors) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }
  return res;
}`,
    problems: [
      { id: "p-q-1", title: "Implement Queue using Stacks", difficulty: "Easy", acceptance: "62%", askedIn: ["Amazon"] },
      { id: "p-q-2", title: "Sliding Window Maximum", difficulty: "Hard", acceptance: "46%", askedIn: ["Google", "Goldman Sachs"] }
    ],
    cheatSheets: ["Queues are ideal for layered BFS explorations", "Double-ended deques facilitate sub-window prunes"],
    relatedTopicIds: ["stack", "graphs"]
  },
  {
    id: "binary-search",
    title: "Binary Search",
    category: "DSA",
    parent: null,
    estimatedTime: "3 hours",
    interviewFrequency: "High",
    packageLevel: "30 LPA",
    companies: ["Meta", "Amazon", "Microsoft", "Google"],
    tags: ["Logarithmic scaling", "Search Space Answer", "Pruning bounds"],
    theory: `Binary Search halves search spaces iteratively.
1. **Pre-condition**: Domain must be strictly sorted.
2. **Standard Equation**: $mid = left + \\lfloor(right - left)/2\\rfloor$ (prevents integer overflow).
3. **Optimization Boundaries**: Binary search on answer space (e.g. allocating memory bounds, target velocities).`,
    complexity: { time: "Search: O(log N) | Space: O(1) iterative", space: "O(1)" },
    visualExplanation: [
      "1. Track left, right bounds.",
      "2. Evaluate mid variable value.",
      "3. Eliminate half the lookup workspace depending on comparison constraints."
    ],
    commonPatterns: ["Search space division", "Closest value tracking bounds", "Rotated array transitions"],
    interviewInsights: "Pruning search space (binary search on answers) is a top-tier candidate skill. Explain validation functions explicitly.",
    codeSnippet: `// Binary search on Rotated Sorted Array
export function searchRotatedArray(nums: number[], target: number): number {
  let l = 0, r = nums.length - 1;
  while (l <= r) {
    const mid = l + Math.floor((r - l) / 2);
    if (nums[mid] === target) return mid;
    // Left sorted path check
    if (nums[l] <= nums[mid]) {
      if (nums[l] <= target && target < nums[mid]) r = mid - 1;
      else l = mid + 1;
    } else {
      if (nums[mid] < target && target <= nums[r]) l = mid + 1;
      else r = mid - 1;
    }
  }
  return -1;
}`,
    problems: [
      { id: "p-bs-1", title: "Binary Search Base", difficulty: "Easy", acceptance: "56%", askedIn: ["Amazon"] },
      { id: "p-bs-2", title: "Search in Rotated Sorted Array", difficulty: "Medium", acceptance: "39%", askedIn: ["Google", "Meta"] },
      { id: "p-bs-3", title: "Median of Two Sorted Arrays", difficulty: "Hard", acceptance: "36%", askedIn: ["Apple", "Netflix"] }
    ],
    cheatSheets: ["Calculate mid = l + (r - l)/2 to prevent integer leaks", "Applies to monotonic validation functions"],
    relatedTopicIds: ["arrays", "comp-analysis"]
  },
  {
    id: "sliding-window",
    title: "Sliding Window",
    category: "DSA",
    parent: null,
    estimatedTime: "3 hours",
    interviewFrequency: "High",
    packageLevel: "30 LPA",
    companies: ["Meta", "Google", "Atlassian", "Swiggy"],
    tags: ["Subarrays", "Continuous Substring", "Left/Right Indices"],
    theory: `Sliding Window processes continuous chunks of array/string nodes.
1. **Fixed Window**: Tracks subsegment of size K.
2. **Variable Window**: Explands right edge, contracts left edge depending on validation predicates (e.g. at most K distinct).
Eliminates nested loop passes from O(N²) down to O(N).`,
    complexity: { time: "O(N) - each index visited twice | Space: O(K) frequency maps", space: "O(K)" },
    visualExplanation: [
      "1. Accumulate elements expanding right pointer.",
      "2. Trigger left pointer contraction immediately when boundary indicators validate out.",
      "3. Record intermediate lengths or extreme criteria answers."
    ],
    commonPatterns: ["Longest substring unique tracker", "Fixed slice max sum calculations", "Variable expansion conditions"],
    interviewInsights: "Clearly state that left and right pointers can advance at most N times each. Average traversal index footprint is O(N).",
    codeSnippet: `// Variable sliding window: Longest Substring Without Repeating Characters
export function lengthOfLongestSubstring(s: string): number {
  const set = new Set<string>();
  let l = 0, maxLength = 0;
  for (let r = 0; r < s.length; r++) {
    while (set.has(s[r])) {
      set.delete(s[l++]);
    }
    set.add(s[r]);
    maxLength = Math.max(maxLength, r - l + 1);
  }
  return maxLength;
}`,
    problems: [
      { id: "p-sw-1", title: "Longest Substring Without Repeating Characters", difficulty: "Medium", acceptance: "34%", askedIn: ["FAANG", "Atlassian"] },
      { id: "p-sw-2", title: "Minimum Window Substring", difficulty: "Hard", acceptance: "41%", askedIn: ["Google", "Airbnb"] }
    ],
    cheatSheets: ["Reduces nested passes into single sliding pointer bounds", "Keep unique keys count inline using hash metrics"],
    relatedTopicIds: ["arrays", "two-pointers", "hashing"]
  },
  {
    id: "two-pointers",
    title: "Two Pointers",
    category: "DSA",
    parent: null,
    estimatedTime: "2 hours",
    interviewFrequency: "High",
    packageLevel: "20 LPA",
    companies: ["Google", "Meta", "Amazon"],
    tags: ["Dual Indices", "In-place modifications", "Slow-Fast pointer"],
    theory: `Two Pointers optimizes contiguous collections.
Paradigms:
1. **Converging pointers**: Ends of sorted array (e.g., Target Sum, Reverse sequence).
2. **Slow-fast pointers**: Floyd cycle finder.
3. **Partition pointers**: Pivot tracking (Quick Sort classification).`,
    complexity: { time: "O(N) passes | Space: O(1) storage in-place", space: "O(1)" },
    visualExplanation: [
      "1. Initial pointers at base levels (left = 0, right = end).",
      "2. Process elements and increment left or decrement right.",
      "3. Convergence signals end of searchable workspace bounds."
    ],
    commonPatterns: ["Dual pointer boundaries", "Meeting node cycle identifiers", "Partition pivots"],
    interviewInsights: "Check list parity boundaries first before requesting double index mutations.",
    codeSnippet: `// Simple Converging Pointer verification: Two Sum in Sorted Array
export function twoSumSorted(numbers: number[], target: number): number[] {
  let l = 0, r = numbers.length - 1;
  while (l < r) {
    const sum = numbers[l] + numbers[r];
    if (sum === target) return [l + 1, r + 1];
    else if (sum < target) l++;
    else r--;
  }
  return [];
}`,
    problems: [
      { id: "p-tp-1", title: "3Sum", difficulty: "Medium", acceptance: "33%", askedIn: ["FAANG"] },
      { id: "p-tp-2", title: "Trapping Rain Water", difficulty: "Hard", acceptance: "59%", askedIn: ["Google", "Apple", "Uber"] }
    ],
    cheatSheets: ["Sorted setups match perfectly with converging index steps", "Avoid duplicate evaluations by skipping constant repeats"],
    relatedTopicIds: ["arrays", "sliding-window"]
  },
  {
    id: "trees",
    title: "Trees",
    category: "DSA",
    parent: null,
    estimatedTime: "4 hours",
    interviewFrequency: "High",
    packageLevel: "30 LPA",
    companies: ["Meta", "Amazon", "Microsoft"],
    tags: ["Binary Tree", "Traversals", "Height Calculations"],
    theory: `Trees represent hierarchical structures without closed cycles.
Traversals:
1. **DFS**: Preorder (NLR), Inorder (LNR), Postorder (LRN).
2. **BFS**: Level order (Queue based).
Properties: Leaves count, height calculation, diameter boundaries.`,
    complexity: { time: "Time: O(N) visited | Space: O(H) balancing height callstack", space: "O(H)" },
    visualExplanation: [
      "1. Root evaluates branches.",
      "2. Spawn traversal loops left and right recursively.",
      "3. Consolidate depth sizes or path records."
    ],
    commonPatterns: ["DFS sub-tree heights", "Layer queues BFS mapping", "Lowest Common Ancestor node searches"],
    interviewInsights: "Inorder traversal of structured Binary Search Trees always returns items in sorted order! Interviewers check this.",
    codeSnippet: `// Node declaration and recursive Max Depth calculation
export interface TreeNode {
  val: number;
  left: TreeNode | null;
  right: TreeNode | null;
}
export function maxDepth(root: TreeNode | null): number {
  if (root === null) return 0;
  return Math.max(maxDepth(root.left), maxDepth(root.right)) + 1;
}`,
    problems: [
      { id: "p-tr-1", title: "Invert Binary Tree", difficulty: "Easy", acceptance: "74%", askedIn: ["Google", "Meta"] },
      { id: "p-tr-2", title: "Binary Tree Level Order Traversal", difficulty: "Medium", acceptance: "64%", askedIn: ["Amazon", "Uber"] },
      { id: "p-tr-3", title: "Serialize and Deserialize Binary Tree", difficulty: "Hard", acceptance: "54%", askedIn: ["Google", "Netflix"] }
    ],
    cheatSheets: ["Postorder handles bottom-up sub-tree queries", "BFS queues handle layering depth tasks"],
    relatedTopicIds: ["recursion", "queue", "bst"]
  },
  {
    id: "bst",
    title: "BST",
    category: "DSA",
    parent: null,
    estimatedTime: "3 hours",
    interviewFrequency: "High",
    packageLevel: "30 LPA",
    companies: ["Microsoft", "Goldman Sachs", "Meta"],
    tags: ["Binary Search Tree", "Inorder Invariant", "Successors"],
    theory: `Binary Search Tree invariants guarantee:
$LeftSubtree < Node < RightSubtree$.
Supports logarithmic searching, insertions, deletions when balanced.
Balanced trees like AVL or Red-Black utilize rotations to keep tree height bounded to: $O(\\log N)$.`,
    complexity: { time: "Search/Insert: O(log N) average, O(N) worst | Space: O(H)", space: "O(H)" },
    visualExplanation: [
      "1. Compare value to root element.",
      "2. Branch strictly left if value is smaller, branch right if larger.",
      "3. Balance nodes with rotational adjustments upon deletion metrics."
    ],
    commonPatterns: ["Inorder sorted walks", "Predecessor successor searches", "Validity boundary limits"],
    interviewInsights: "Validate BST properties by keeping min/max bounds inside parameters to avoid common ancestor violations.",
    codeSnippet: `// BST Validator check
export function isValidBST(root: TreeNode | null, min: number | null = null, max: number | null = null): boolean {
  if (!root) return true;
  if (min !== null && root.val <= min) return false;
  if (max !== null && root.val >= max) return false;
  return isValidBST(root.left, min, root.val) && isValidBST(root.right, root.val, max);
}`,
    problems: [
      { id: "p-bst-1", title: "Validate Binary Search Tree", difficulty: "Medium", acceptance: "32%", askedIn: ["FAANG"] }
    ],
    cheatSheets: ["Inorder sorted list transitions", "Boundary range validations prevent depth violations"],
    relatedTopicIds: ["trees", "binary-search"]
  },
  {
    id: "heap",
    title: "Heap",
    category: "DSA",
    parent: null,
    estimatedTime: "2 hours",
    interviewFrequency: "High",
    packageLevel: "30 LPA",
    companies: ["Apple", "Uber", "Microsoft"],
    tags: ["Priority Queue", "Min-Heap", "Max-Heap"],
    theory: `Heaps are complete binary trees mapped directly inside contiguous array buffers.
1. **Properties**: Parent is smaller than children (Min-Heap) or larger (Max-Heap).
2. **Formula positions**:
   - $Parent(i) = \\lfloor(i-1)/2\\rfloor$
   - $LeftCode(i) = 2i + 1$, $RightCode(i) = 2i + 2$.`,
    complexity: { time: "Peak: O(1) | Insertion/Deletion: O(log N)", space: "O(N) data allocations" },
    visualExplanation: [
      "1. Append new values to end index.",
      "2. Bubble-up (heapifyUp) to restore invariant limits.",
      "3. Extraction shifts root down (heapifyDown) to root spaces."
    ],
    commonPatterns: ["Top K frequent elements", "Two heaps tracker (Median of Streams)", "Merge sorted arrays"],
    interviewInsights: "Discuss PriorityQueues whenever you need continuous access to the smallest/largest elements within streaming input states.",
    codeSnippet: `// Simple Min-Heap representation mock using binary prunes
export class MinHeap {
  private heap: number[] = [];
  public insert(val: number) {
    this.heap.push(val);
    this.bubbleUp(this.heap.length - 1);
  }
  public extractMin(): number | null {
    if (this.heap.length === 0) return null;
    const min = this.heap[0];
    const last = this.heap.pop()!;
    if (this.heap.length > 0) {
      this.heap[0] = last;
      this.sinkDown(0);
    }
    return min;
  }
  private bubbleUp(i: number) {
    while (i > 0) {
      const p = Math.floor((i - 1) / 2);
      if (this.heap[p] <= this.heap[i]) break;
      [this.heap[p], this.heap[i]] = [this.heap[i], this.heap[p]];
      i = p;
    }
  }
  private sinkDown(i: number) {
    const len = this.heap.length;
    while (2 * i + 1 < len) {
      let child = 2 * i + 1;
      if (child + 1 < len && this.heap[child + 1] < this.heap[child]) child++;
      if (this.heap[i] <= this.heap[child]) break;
      [this.heap[i], this.heap[child]] = [this.heap[child], this.heap[i]];
      i = child;
    }
  }
}`,
    problems: [
      { id: "p-hp-1", title: "Kth Largest Element in an Array", difficulty: "Medium", acceptance: "66%", askedIn: ["Microsoft", "Uber"] },
      { id: "p-hp-2", title: "Find Median from Data Stream", difficulty: "Hard", acceptance: "51%", askedIn: ["Google", "Atlassian"] }
    ],
    cheatSheets: ["Maintains sorted bounds elements dynamically in log time", "Array map indices skip manual child tree node structures"],
    relatedTopicIds: ["trees", "arrays"]
  },
  {
    id: "graphs",
    title: "Graphs",
    category: "DSA",
    parent: null,
    estimatedTime: "4 hours",
    interviewFrequency: "High",
    packageLevel: "50 LPA",
    companies: ["Google", "Meta", "Amazon", "Uber"],
    tags: ["Adjacency List", "DFS/BFS", "Dijkstra"],
    theory: `Graphs are collections of nodes (vertices) linked by edges.
1. **Representations**: Adjacency list (O(V+E)) vs Adjacency matrix (O(V²)).
2. **Algorithms**:
   - DFS / BFS: Traversal paradigms.
   - Dijkstra: Single source shortest paths on non-negative weights: $O((V+E)\\log V)$.
   - Bellman-Ford: Handles negative weights.
   - Topological Sort: Orders dependencies.`,
    complexity: { time: "DFS/BFS: O(V + E) | Dijkstra: O((V + E) log V)", space: "O(V + E) list sizes" },
    visualExplanation: [
      "1. Track parent node relations inside AdjLists.",
      "2. Dequeue elements to walk BFS breadth level steps.",
      "3. Record visited states inside persistent structures to avoid infinitely loops."
    ],
    commonPatterns: ["Connected component calculations", "Cycle tracks inside nodes", "Dependencies Topological loops"],
    interviewInsights: "Dijkstra uses a Greedy logic layout. Topological sort works ONLY on Directed Acyclic Graphs (DAGs). Make sure to specify this.",
    codeSnippet: `// BFS implementation over standard Adjacency list
export function shortestPathBFS(adjList: Map<number, number[]>, start: number, target: number): number {
  const queue: [number, number][] = [[start, 0]];
  const visited = new Set<number>([start]);
  while (queue.length > 0) {
    const [curr, dist] = queue.shift()!;
    if (curr === target) return dist;
    for (const neighbor of adjList.get(curr) || []) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push([neighbor, dist + 1]);
      }
    }
  }
  return -1;
}`,
    problems: [
      { id: "p-gr-1", title: "Clone Graph", difficulty: "Medium", acceptance: "51%", askedIn: ["Amazon", "Meta"] },
      { id: "p-gr-2", title: "Course Schedule", difficulty: "Medium", acceptance: "45%", askedIn: ["Microsoft", "Google"] },
      { id: "p-gr-3", title: "Word Ladder", difficulty: "Hard", acceptance: "37%", askedIn: ["Google", "Uber"] }
    ],
    cheatSheets: ["Topological list sort solves task sequencing bounds", "Adjacency lists are highly spatial memory storage efficient"],
    relatedTopicIds: ["queue", "stack", "recursion"]
  },

  // --- ADVANCED DSA NODES ---
  {
    id: "segment-tree",
    title: "Segment Tree",
    category: "Advanced DSA",
    parent: "advanced-dsa",
    estimatedTime: "4 hours",
    interviewFrequency: "Medium",
    packageLevel: "75 LPA",
    companies: ["Google", "Atlassian", "Adobe"],
    tags: ["Range Queries", "Point Updates", "Divide and conquer"],
    theory: `Segment Trees evaluate range query operations (Sum, Min, Max) of array slices in $O(\\log N)$ time, allowing dynamic element value updates.
1. Built bottom-up using binary subdivisions.
2. Binary splits representation ensures ranges map perfectly.`,
    complexity: { time: "Build: O(N) | Query/Update: O(log N)", space: "O(N) storage array sizes" },
    visualExplanation: [
      "1. Base array mapped to leaf layers.",
      "2. Intermediary nodes store unified values (sum or min) of their left and right children.",
      "3. Range walks traverse active overlap nodes recursively."
    ],
    commonPatterns: ["Dynamic Range Sum Queries", "Point value renewals in log states", "2D Segment ranges"],
    interviewInsights: "Talk through dynamic updates when analyzing constant queries. Segment trees are much better than static prefix sums here.",
    codeSnippet: `// Segment Tree representation
export class SegmentTree {
  private tree: number[];
  private n: number;
  constructor(arr: number[]) {
    this.n = arr.length;
    this.tree = new Array(4 * this.n).fill(0);
    this.build(arr, 0, 0, this.n - 1);
  }
  private build(arr: number[], node: number, start: number, end: number) {
    if (start === end) {
      this.tree[node] = arr[start];
      return;
    }
    const mid = Math.floor((start + end) / 2);
    this.build(arr, 2 * node + 1, start, mid);
    this.build(arr, 2 * node + 2, mid + 1, end);
    this.tree[node] = this.tree[2 * node + 1] + this.tree[2 * node + 2];
  }
  public query(node: number, start: number, end: number, l: number, r: number): number {
    if (r < start || end < l) return 0;
    if (l <= start && end <= r) return this.tree[node];
    const mid = Math.floor((start + end) / 2);
    return this.query(2 * node + 1, start, mid, l, r) +
           this.query(2 * node + 2, mid + 1, end, l, r);
  }
}`,
    problems: [
      { id: "p-sg-1", title: "Range Sum Query - Mutable", difficulty: "Medium", acceptance: "42%", askedIn: ["Google"] }
    ],
    cheatSheets: ["Segment Tree updates are logarithmic vs prefix sum linear updates"],
    relatedTopicIds: ["arrays", "comp-analysis"]
  },
  {
    id: "disjoint-set",
    title: "Disjoint Set Union",
    category: "Advanced DSA",
    parent: "advanced-dsa",
    estimatedTime: "3 hours",
    interviewFrequency: "High",
    packageLevel: "50 LPA",
    companies: ["Google", "Meta", "Amazon", "Microsoft"],
    tags: ["Union Find", "Cycle Tracking", "Kruskal Node MST"],
    theory: `Disjoint Set Union (DSU) tracks partitions. Operations are:
1. **Find**: Locate parent set leader (Path Compression reduces height).
2. **Union**: Consolidate sets (Union by Rank avoids skew heights).
Amortized complexity scales as nearly O(1) via Inverse Ackermann $\\alpha(N)$.`,
    complexity: { time: "Find/Union: O(alpha(V)) amortized | Space: O(V)", space: "O(V)" },
    visualExplanation: [
      "1. Independent items set as their own root leaders.",
      "2. Find walks parent refs recursively up to target leaders.",
      "3. Union maps small ranking components to branch under heavier set nodes."
    ],
    commonPatterns: ["Redundant connections loops", "Kruskal Minimum Spanning Tree", "Social circles counts"],
    interviewInsights: "Verify to mention path compression explicitly. It turns O(N) chains into O(alpha(N)) flat sets.",
    codeSnippet: `// Disjoint Set with Path Compression & Rank balancing
export class DSU {
  private parent: number[];
  private rank: number[];
  constructor(size: number) {
    this.parent = Array.from({ length: size }, (_, i) => i);
    this.rank = new Array(size).fill(0);
  }
  public find(i: number): number {
    if (this.parent[i] === i) return i;
    return this.parent[i] = this.find(this.parent[i]); // Path compression
  }
  public union(i: number, j: number): boolean {
    const rootI = this.find(i);
    const rootJ = this.find(j);
    if (rootI === rootJ) return false;
    if (this.rank[rootI] < this.rank[rootJ]) {
      this.parent[rootI] = rootJ;
    } else if (this.rank[rootI] > this.rank[rootJ]) {
      this.parent[rootJ] = rootI;
    } else {
      this.parent[rootI] = rootJ;
      this.rank[rootJ]++;
    }
    return true;
  }
}`,
    problems: [
      { id: "p-dsu-1", title: "Number of Connected Components in an Undirected Graph", difficulty: "Medium", acceptance: "64%", askedIn: ["Google", "Meta"] },
      { id: "p-dsu-2", title: "Redundant Connection", difficulty: "Medium", acceptance: "62%", askedIn: ["Amazon", "Uber"] }
    ],
    cheatSheets: ["Combining compression and rank yields O(alpha(N)) bounds"],
    relatedTopicIds: ["graphs"]
  },

  // --- OPERATING SYSTEMS ---
  {
    id: "os-concurrency",
    title: "OS Concurrency & Threads",
    category: "Operating Systems",
    parent: null,
    estimatedTime: "3 hours",
    interviewFrequency: "High",
    packageLevel: "30 LPA",
    companies: ["Apple", "Netflix", "Google", "Amazon"],
    tags: ["Threads", "Locks", "Deadlocks", "Deadlock Avoidance"],
    theory: `A thread is the smallest schedulable unit of CPU execution inside processes.
1. **Parallel Execution Risks**: Race conditions arise when multiple threads access shared memory concurrently without synchronization.
2. **Deadlocks**: Strict cyclical blocking wait states.
   - **4 Conditions are required (Coffman)**: Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait.
3. **Synchronization**: Mutexes (mutual exclusions), binary/counting Semaphores, and condition signals.`,
    complexity: { time: "Thread Context Switch: O(1) registers swap | Space: O(Thread Stack footprint)", space: "O(Stack frames allocation)" },
    visualExplanation: [
      "1. Thread A acquires Mutex Lock 1.",
      "2. Thread B acquires Mutex Lock 2.",
      "3. Thread A requests Lock 2 while Thread B requests Lock 1, initiating absolute deadlocks."
    ],
    commonPatterns: ["Dining Philosophers solutions", "Producer-Consumer buffer pools", "Reader-Writer exclusion priority"],
    interviewInsights: "Always mention Coffman conditions when deadlocks are brought up. Proactively explaining avoidance (Banker's Algorithm) secures top evaluation marks.",
    codeSnippet: `// Concept: JavaScript is single-threaded but manages tasks via event loops:
export async function simulateAsyncTasks(tasks: string[]): Promise<string[]> {
  const executions = tasks.map(async (task, idx) => {
    return new Promise<string>((resolve) => {
      setTimeout(() => resolve(\`Completed \${task} inside task slot \${idx}\`), 100);
    });
  });
  return Promise.all(executions);
}`,
    problems: [
      { id: "p-os-1", title: "Design Bounded Broker Queue", difficulty: "Medium", acceptance: "55%", askedIn: ["Microsoft", "Netflix"] }
    ],
    cheatSheets: ["Coffman Conditions: Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait", "Eliminate any cycles of lock ordering to prevent deadlocks"],
    relatedTopicIds: ["cpu-scheduling"]
  },

  // --- DBMS ---
  {
    id: "dbms-indexing",
    title: "Database Indexing & Locks",
    category: "DBMS",
    parent: null,
    estimatedTime: "3 hours",
    interviewFrequency: "High",
    packageLevel: "30 LPA",
    companies: ["Atlassian", "Uber", "Microsoft"],
    tags: ["B+ Tree", "Index lookups", "Transactions ACID"],
    theory: `Indexes speed up data queries at the cost of slower writes.
1. **B+ Trees**: Dense indices with values strictly maintained in leaf sequences linked horizontally. This allows efficient range searches.
2. **ACID Properties**: Atomicity, Consistency, Isolation, Durability.
3. **Transaction Isolation Levels**: Read Uncommitted (dirty reads risk), Read Committed (non-repeatable read issues), Repeatable Read (phantom read risks), Serializable (strict locks).`,
    complexity: { time: "Lookup: O(log_B(N)) range | Space: Storage overhead index files", space: "O(N)" },
    visualExplanation: [
      "1. Root ranges direct query pointers to secondary levels.",
      "2. Leaf sequence chains maintain contiguous keys for rapid range walk scanning.",
      "3. Dynamic nodes split and re-structure during updates."
    ],
    commonPatterns: ["Clustered vs Non-clustered index maps", "Transaction lock models", "Multi-version concurrency scans"],
    interviewInsights: "Know why B+ Trees are preferred over B-Trees for database disk lookups: they have higher fan-out and linked leaf ranges for rapid scans in minimal disk I/O.",
    codeSnippet: `// Conceptual transaction validation
export interface SQLTransaction {
  id: string;
  queryStatements: string[];
  status: "committed" | "rolled_back" | "pending";
}
export function evaluateTransactionState(trx: SQLTransaction): boolean {
  // If any query fails, rollback ensures Atomicity
  const success = trx.queryStatements.every(q => q.length > 0);
  return success;
}`,
    problems: [
      { id: "p-db-1", title: "Analyze Transaction Isolation constraints", difficulty: "Hard", acceptance: "44%", askedIn: ["Atlassian"] }
    ],
    cheatSheets: ["B+ Trees maximize fan-out to minimize disk page fetches", "ACID guarantees predictable consistency bounds"],
    relatedTopicIds: ["os-concurrency"]
  }
];

export const KNOWLEDGE_EDGES: KnowledgeEdge[] = [
  { id: "e1", source: "comp-analysis", target: "arrays", label: "Analysis bounds" },
  { id: "e2", source: "arrays", target: "two-pointers", label: "Optimized index scans" },
  { id: "e3", source: "arrays", target: "sliding-window", label: "Continuous segments" },
  { id: "e4", source: "two-pointers", target: "linked-lists", label: "Floyd cycle node search" },
  { id: "e5", source: "recursion", target: "trees", label: "Left / Right walks" },
  { id: "e6", source: "trees", target: "bst", label: "Strict ordering bounds" },
  { id: "e7", source: "graphs", target: "disjoint-set", label: "Cycle detections" },
  { id: "e8", source: "stack", target: "queue", label: "Dual stacks buffers" }
];

export const ROADMAPS: Roadmap[] = [
  {
    id: "google-sde",
    title: "Google SDE Roadmap",
    targetRole: "Software Development Engineer (L4+)",
    company: "Google",
    packageLevel: "50 LPA+",
    description: "Rigorous focus on advanced graph algorithms, dynamic programming, and custom index design strategies.",
    steps: [
      { id: 1, title: "Algorithmic Efficiency", topic: "Complexity Analysis", description: "Learn to spot nested scaling bottlenecks under recursive loops.", suggestedProblems: ["Recurrence Tree evaluation", "Amortized continuous stack complexity"] },
      { id: 2, title: "Multi-pointer Bounds", topic: "Two Pointers", description: "Solve sliding boundary checks to avoid O(N²) scanning bottlenecks.", suggestedProblems: ["3Sum", "Trapping Rain Water"] },
      { id: 3, title: "Topological Traversals", topic: "Graphs", description: "Syllabus includes topological sort steps, shortest path BFS, and cycle checks.", suggestedProblems: ["Course Schedule", "Word Ladder"] },
      { id: 4, title: "Space Compression Map", topic: "Disjoint Set Union", description: "Perfect Kruskal's MST algorithm and Union-Find partition logic.", suggestedProblems: ["Redundant Connection", "Connected Components"] }
    ]
  },
  {
    id: "amazon-sde",
    title: "Amazon SDE Roadmap",
    targetRole: "SDE II",
    company: "Amazon",
    packageLevel: "32 LPA",
    description: "High priority focus on System Architecture, sliding variable arrays, concurrency traps, and trees.",
    steps: [
      { id: 1, title: "Buffer Operations", topic: "Arrays & Strings", description: "Process subsegments and range partitions.", suggestedProblems: ["Two Sum", "Valid Anagram"] },
      { id: 2, title: "Heaps Optimization", topic: "Heaps", description: "Master PriorityQueues to track stream medians.", suggestedProblems: ["Kth Largest Element in an Array", "Find Median from Data Stream"] },
      { id: 3, title: "OS Threads & Parallelism", topic: "Operating Systems", description: "Study Coffman's deadlock specifications and locks.", suggestedProblems: ["Design Bounded Broker Queue"] }
    ]
  },
  {
    id: "meta-sde",
    title: "Meta SDE Roadmap",
    targetRole: "Production Software Engineer (E5)",
    company: "Meta",
    packageLevel: "75 LPA+",
    description: "Speed and depth. Perfect array partitioning, quick-sort partitions, custom sets lookups, and graph edges.",
    steps: [
      { id: 1, title: "Fast Hash Map Pruning", topic: "Hashing", description: "Optimize character mapping searches.", suggestedProblems: ["Group Anagrams"] },
      { id: 2, title: "Continuous Sub-bounds", topic: "Sliding Window", description: "Avoid duplicate scanning passes.", suggestedProblems: ["Longest Substring Without Repeating", "Minimum Window Substring"] }
    ]
  },
  {
    id: "ai-engineer",
    title: "AI Engineer Roadmap",
    targetRole: "Research / Systems AI Engineer",
    company: "Google / OpenAI / Anthropic",
    packageLevel: "1 Cr+",
    description: "Advanced numerical linear layouts, custom database search nodes, vector cosine partitions, and optimization algorithms.",
    steps: [
      { id: 1, title: "Vector Contiguous Blocks", topic: "Arrays", description: "Optimizing matrix operations flat memory buffers.", suggestedProblems: ["First Missing Positive"] },
      { id: 2, title: "Non-linear Traversals", topic: "Graphs", description: "Traversing nodes representing neural state weights.", suggestedProblems: ["Clone Graph"] }
    ]
  }
];
