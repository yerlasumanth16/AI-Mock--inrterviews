import { useState, useEffect, useMemo } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { KNOWLEDGE_NODES } from "../components/prepare/knowledgeData";
import { CURATED_PROBLEMS } from "../components/prepare/curatedData";
import { KnowledgeNode } from "../components/prepare/knowledgeTypes";
import { CuratedProblemInfo } from "../components/prepare/curatedData";

// Structure of an indexed document for search
export interface IndexedDocument {
  id: string;
  type: "topic" | "problem" | "cheatsheet";
  title: string;
  subtitle: string;
  tags: string[];
  // Fields grouped by search weight
  titleText: string;       // weight: 5.0
  tagsText: string;        // weight: 3.0
  bodyText: string;        // weight: 1.0
  // Original metadata
  metadata: any;
}

// Result structure returned by search
export interface SearchResultItem {
  id: string;
  type: "topic" | "problem" | "cheatsheet";
  title: string;
  subtitle: string;
  excerpt: string;
  score: number;
  tags: string[];
  metadata: any;
}

// Autocomplete suggestion structure
export interface AutocompleteSuggestion {
  text: string;
  type: "topic" | "problem" | "cheatsheet" | "keyword";
  targetId?: string;
  category?: string;
}

// Synonyms map for client-side semantic expansion
const SEMANTIC_SYNONYMS: Record<string, string[]> = {
  "space": ["memory", "space complexity", "allocation", "auxiliary", "footprint", "cache", "heap", "stack"],
  "speed": ["complexity", "time complexity", "latency", "execution", "performance", "speed", "amortized", "runtime"],
  "runtime": ["time complexity", "latency", "execution", "performance", "asymptotic", "runtime"],
  "threads": ["concurrency", "deadlocks", "multithreading", "parallel", "processes", "locks", "mutex", "semaphore"],
  "concurrency": ["threads", "deadlocks", "locks", "transaction", "semaphore", "concurrency", "mutex", "starvation"],
  "tree": ["bst", "binary search tree", "segment tree", "trie", "treap", "heap", "fenwick", "decomposition", "binary tree", "avl"],
  "hash": ["hashing", "map", "dictionary", "collision", "set", "hashmap", "unordered_map"],
  "cache": ["caching", "memory management", "virtual memory", "buffer", "lru", "lfu", "eviction"],
  "graph": ["dfs", "bfs", "dijkstra", "shortest path", "topological", "mst", "kruskal", "prim", "adjacency"],
  "list": ["linked list", "singly linked", "doubly linked", "nodes", "pointers", "sentinel"],
  "search": ["binary search", "binary pruning", "bfs", "dfs", "linear search", "lookups"],
  "sorting": ["quicksort", "mergesort", "heapsort", "bubble", "insertion", "sorting", "radix", "tim"]
};

// Help helper for Levenshtein Distance (Typo Tolerance)
function getLevenshteinDistance(s1: string, s2: string): number {
  const len1 = s1.length;
  const len2 = s2.length;
  if (len1 === 0) return len2;
  if (len2 === 0) return len1;

  const matrix: number[][] = [];
  for (let i = 0; i <= len1; i++) {
    matrix[i] = [i];
  }
  for (let j = 0; j <= len2; j++) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= len1; i++) {
    for (let j = 1; j <= len2; j++) {
      if (s1[i - 1] === s2[j - 1]) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j] + 1,    // Deletion
          matrix[i][j - 1] + 1,    // Insertion
          matrix[i - 1][j - 1] + 1 // Substitution
        );
      }
    }
  }
  return matrix[len1][len2];
}

// Tokenize text into normalized lowercase words (length >= 2, ignoring generic stopwords)
const STOPWORDS = new Set([
  "a", "about", "above", "after", "again", "against", "all", "am", "an", "and", "any", "are", "arent", "as", "at",
  "be", "because", "been", "before", "being", "below", "between", "both", "but", "by", "cant", "cannot", "could",
  "did", "didnt", "do", "does", "doesnt", "doing", "dont", "down", "during", "each", "few", "for", "from", "further",
  "had", "hadnt", "has", "hasnt", "have", "havent", "having", "he", "her", "here", "hers", "herself", "him", "himself",
  "his", "how", "i", "if", "in", "into", "is", "isnt", "it", "its", "itself", "lets", "me", "more", "most", "mustnt",
  "my", "myself", "no", "nor", "not", "of", "off", "on", "once", "only", "or", "other", "ought", "our", "ours",
  "ourselves", "out", "over", "own", "same", "shant", "she", "should", "shouldnt", "so", "some", "such", "than", "that",
  "the", "their", "theirs", "them", "themselves", "then", "there", "theres", "these", "they", "this", "those",
  "through", "to", "too", "under", "until", "up", "very", "was", "wasnt", "we", "were", "werent", "what", "when",
  "where", "which", "while", "who", "whom", "why", "with", "would", "wouldnt", "you", "your", "yours", "yourself",
  "yourselves"
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, " ")
    .split(/\s+/)
    .filter(word => word.length >= 2 && !STOPWORDS.has(word));
}

// Build the BM25 index parameters
interface BM25Index {
  documents: IndexedDocument[];
  docTokens: Map<string, string[]>; // docId -> tokens
  docLengths: Map<string, number>; // docId -> length
  avgDocLength: number;
  df: Map<string, number>; // term -> document frequency
  idf: Map<string, number>; // term -> IDF score
}

function buildBM25Index(documents: IndexedDocument[]): BM25Index {
  const docTokens = new Map<string, string[]>();
  const docLengths = new Map<string, number>();
  const df = new Map<string, number>();
  let totalLength = 0;

  documents.forEach(doc => {
    // Combine fields with weights represented by duplication or just keep full combined text
    // To implement field weights, we can tokenize fields separately, or tokenize them together
    const titleTokens = tokenize(doc.titleText);
    const tagsTokens = tokenize(doc.tagsText);
    const bodyTokens = tokenize(doc.bodyText);

    // Build weighted token representation
    // We can boost terms in title by multiplying their frequency
    const combinedTokens: string[] = [];
    // Multiply title tokens 5x for index relevance
    for (let i = 0; i < 5; i++) combinedTokens.push(...titleTokens);
    // Multiply tags 3x for index relevance
    for (let i = 0; i < 3; i++) combinedTokens.push(...tagsTokens);
    combinedTokens.push(...bodyTokens);

    docTokens.set(doc.id, combinedTokens);
    docLengths.set(doc.id, combinedTokens.length);
    totalLength += combinedTokens.length;

    // Unique terms in this document for Document Frequency
    const uniqueTerms = new Set(combinedTokens);
    uniqueTerms.forEach(term => {
      df.set(term, (df.get(term) || 0) + 1);
    });
  });

  const N = documents.length;
  const avgDocLength = N > 0 ? totalLength / N : 0;
  const idf = new Map<string, number>();

  df.forEach((count, term) => {
    // Standard BM25 IDF with smoothing
    const val = Math.max(0.0001, Math.log((N - count + 0.5) / (count + 0.5) + 1));
    idf.set(term, val);
  });

  return {
    documents,
    docTokens,
    docLengths,
    avgDocLength,
    df,
    idf
  };
}

// Typo correction lookup on the corpus vocabulary
function findTypoCorrectedTerms(queryTerms: string[], vocab: Set<string>): string[] {
  const expandedTerms: string[] = [];

  queryTerms.forEach(term => {
    expandedTerms.push(term);
    if (term.length < 3) return; // Don't do fuzzy checks on tiny terms

    let bestMatch: string | null = null;
    let minDistance = 2; // Maximum edit distance of 1 or 2 depending on length

    vocab.forEach(vWord => {
      if (Math.abs(vWord.length - term.length) > 1) return;
      if (vWord === term) return;

      const dist = getLevenshteinDistance(term, vWord);
      if (dist < minDistance) {
        minDistance = dist;
        bestMatch = vWord;
      }
    });

    if (bestMatch && !expandedTerms.includes(bestMatch)) {
      expandedTerms.push(bestMatch);
    }
  });

  return expandedTerms;
}

export function useSearchEngine(
  externalProblems?: CuratedProblemInfo[],
  externalTopics?: KnowledgeNode[]
) {
  const [dbProblems, setDbProblems] = useState<CuratedProblemInfo[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Sync problems from Firestore if not provided externally
  useEffect(() => {
    if (externalProblems && externalProblems.length > 0) {
      return;
    }

    const fetchProblems = async () => {
      setIsLoading(true);
      try {
        const problemsRef = collection(db, "curated_problems");
        const snap = await getDocs(problemsRef);
        if (!snap.empty) {
          const fetched = snap.docs.map(d => d.data() as CuratedProblemInfo);
          setDbProblems(fetched);
        } else {
          setDbProblems(CURATED_PROBLEMS);
        }
      } catch (err) {
        console.warn("SearchEngine hook Firestore sync falling back to local dataset:", err);
        setDbProblems(CURATED_PROBLEMS);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProblems();
  }, [externalProblems]);

  const activeProblems = useMemo(() => {
    return externalProblems && externalProblems.length > 0 ? externalProblems : dbProblems;
  }, [externalProblems, dbProblems]);

  const activeTopics = useMemo(() => {
    return externalTopics && externalTopics.length > 0 ? externalTopics : KNOWLEDGE_NODES;
  }, [externalTopics]);

  // Build the unified searchable document corpus
  const searchCorpus = useMemo<IndexedDocument[]>(() => {
    const corpus: IndexedDocument[] = [];

    // 1. Index Topics
    activeTopics.forEach(topic => {
      corpus.push({
        id: topic.id,
        type: "topic",
        title: topic.title,
        subtitle: topic.category,
        tags: topic.tags,
        titleText: topic.title,
        tagsText: topic.tags.join(" "),
        bodyText: `${topic.theory} ${topic.commonPatterns.join(" ")} ${topic.interviewInsights} ${topic.visualExplanation.join(" ")}`,
        metadata: topic
      });

      // 2. Index Cheat Sheets individually or grouped within the topic
      if (topic.cheatSheets && topic.cheatSheets.length > 0) {
        topic.cheatSheets.forEach((cs, idx) => {
          corpus.push({
            id: `${topic.id}-cheatsheet-${idx}`,
            type: "cheatsheet",
            title: `Cheat Sheet: ${topic.title}`,
            subtitle: topic.category,
            tags: topic.tags,
            titleText: `Cheat Sheet ${topic.title}`,
            tagsText: topic.tags.join(" "),
            bodyText: cs,
            metadata: { topicId: topic.id, bulletIndex: idx, content: cs, category: topic.category }
          });
        });
      }
    });

    // 3. Index Problems
    activeProblems.forEach(prob => {
      corpus.push({
        id: prob.problemId,
        type: "problem",
        title: prob.title,
        subtitle: `${prob.topic} > ${prob.subtopic}`,
        tags: prob.tags,
        titleText: prob.title,
        tagsText: `${prob.tags.join(" ")} ${prob.pattern}`,
        bodyText: `${prob.editorial} ${prob.companies.join(" ")} Difficulty: ${prob.difficulty} Pattern: ${prob.pattern}`,
        metadata: prob
      });
    });

    return corpus;
  }, [activeProblems, activeTopics]);

  // Build BM25 structure
  const bm25Index = useMemo(() => {
    return buildBM25Index(searchCorpus);
  }, [searchCorpus]);

  // Compile corpus vocabulary
  const vocabulary = useMemo(() => {
    const vocab = new Set<string>();
    bm25Index.docTokens.forEach(tokens => {
      tokens.forEach(t => vocab.add(t));
    });
    return vocab;
  }, [bm25Index]);

  // Core Search Function performing client-side semantic BM25 + typo tolerance ranking
  const search = (query: string): SearchResultItem[] => {
    if (!query || !query.trim()) return [];

    const rawTerms = query.toLowerCase().trim().split(/\s+/).filter(t => t.length > 0);
    if (rawTerms.length === 0) return [];

    // 1. Semantic expansion using defined synonyms
    const semanticTerms = new Set<string>();
    rawTerms.forEach(term => {
      semanticTerms.add(term);
      Object.entries(SEMANTIC_SYNONYMS).forEach(([keyword, syns]) => {
        if (term.includes(keyword) || keyword.includes(term)) {
          syns.forEach(s => {
            tokenize(s).forEach(tok => semanticTerms.add(tok));
          });
        }
      });
    });

    const expandedQueryTerms = Array.from(semanticTerms);

    // 2. Typo Tolerance mapping on the vocabulary terms
    const finalSearchTerms = findTypoCorrectedTerms(expandedQueryTerms, vocabulary);

    const scores: Record<string, number> = {};
    const k1 = 1.2;
    const b = 0.75;

    // 3. Compute BM25 scores for each document
    bm25Index.documents.forEach(doc => {
      const docId = doc.id;
      const tokens = bm25Index.docTokens.get(docId) || [];
      const docLen = bm25Index.docLengths.get(docId) || 0;
      
      let docScore = 0;

      // Count term frequencies in this document
      const termFreqs: Record<string, number> = {};
      tokens.forEach(tok => {
        termFreqs[tok] = (termFreqs[tok] || 0) + 1;
      });

      finalSearchTerms.forEach(term => {
        const idfScore = bm25Index.idf.get(term) || 0;
        const tf = termFreqs[term] || 0;

        if (tf > 0) {
          // Standard BM25 term weighting score
          const numerator = tf * (k1 + 1);
          const denominator = tf + k1 * (1 - b + b * (docLen / bm25Index.avgDocLength));
          docScore += idfScore * (numerator / denominator);
        }
      });

      // Boost score slightly for direct substring matches of the raw query in the title
      const lowercaseTitle = doc.title.toLowerCase();
      const normalizedQuery = query.toLowerCase().trim();
      if (lowercaseTitle.includes(normalizedQuery)) {
        docScore += 8.0;
      } else {
        // Boost for partial word prefix matches
        rawTerms.forEach(rt => {
          if (lowercaseTitle.includes(rt)) {
            docScore += 1.5;
          }
        });
      }

      if (docScore > 0) {
        scores[docId] = docScore;
      }
    });

    // 4. Construct search results
    const results: SearchResultItem[] = bm25Index.documents
      .filter(doc => scores[doc.id] !== undefined)
      .map(doc => {
        // Calculate excerpt matching point
        const bodyStr = doc.bodyText;
        const lowercaseBody = bodyStr.toLowerCase();
        let matchIndex = -1;
        
        // Find best matching word starting point
        for (const term of finalSearchTerms) {
          const idx = lowercaseBody.indexOf(term);
          if (idx !== -1) {
            matchIndex = idx;
            break;
          }
        }

        let excerpt = "";
        if (matchIndex !== -1) {
          const start = Math.max(0, matchIndex - 60);
          const end = Math.min(bodyStr.length, matchIndex + 120);
          excerpt = (start > 0 ? "..." : "") + bodyStr.slice(start, end).replace(/\n/g, " ") + (end < bodyStr.length ? "..." : "");
        } else {
          excerpt = bodyStr.slice(0, 150).replace(/\n/g, " ") + (bodyStr.length > 150 ? "..." : "");
        }

        return {
          id: doc.id,
          type: doc.type,
          title: doc.title,
          subtitle: doc.subtitle,
          excerpt,
          score: scores[doc.id],
          tags: doc.tags,
          metadata: doc.metadata
        };
      })
      .sort((a, b) => b.score - a.score);

    return results;
  };

  // Generate real-time autocomplete suggestions as user types
  const getAutocompleteSuggestions = (query: string): AutocompleteSuggestion[] => {
    if (!query || query.trim().length < 2) return [];

    const normalizedQuery = query.toLowerCase().trim();
    const suggestions: AutocompleteSuggestion[] = [];

    // Match directly in topic titles
    activeTopics.forEach(topic => {
      if (topic.title.toLowerCase().startsWith(normalizedQuery)) {
        suggestions.push({
          text: topic.title,
          type: "topic",
          targetId: topic.id,
          category: topic.category
        });
      }
    });

    // Match directly in problem titles
    activeProblems.forEach(prob => {
      if (prob.title.toLowerCase().startsWith(normalizedQuery)) {
        suggestions.push({
          text: prob.title,
          type: "problem",
          targetId: prob.problemId,
          category: prob.topic
        });
      }
    });

    // Match in semantic synonyms keyword triggers
    Object.keys(SEMANTIC_SYNONYMS).forEach(keyword => {
      if (keyword.startsWith(normalizedQuery) && keyword !== normalizedQuery) {
        suggestions.push({
          text: keyword,
          type: "keyword"
        });
      }
    });

    // Deduplicate suggestions and slice to top 6
    const seen = new Set<string>();
    return suggestions
      .filter(s => {
        const key = `${s.type}:${s.text}`;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      })
      .slice(0, 6);
  };

  return {
    search,
    getAutocompleteSuggestions,
    isLoading,
    totalIndexedCount: searchCorpus.length
  };
}
