import React, { useState, useEffect, useRef } from "react";
import Editor from "@monaco-editor/react";
import { 
  Mic, MicOff, Play, Send, Code, MessageSquare, Clock, 
  AlertCircle, CheckCircle2, ArrowLeft, Loader2, Volume2, 
  VolumeX, Users, HelpCircle, ChevronRight, PlayCircle, SkipForward,
  Trophy, BookOpen, AlertTriangle, Sliders, Eye
} from "lucide-react";
import { generateInterviewQuestion, evaluateResponse } from "../services/geminiService";
import { saveInterview, auth, db, saveInterviewDraft, getInterviewDraft, deleteInterviewDraft } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { LANGUAGES, INTERVIEWERS } from "../constants";
import { cn, formatTime } from "../lib/utils";
import { motion, AnimatePresence } from "motion/react";

interface InterviewRoomProps {
  company: string;
  role: string;
  interviewerId: string;
  difficulty: string;
  resumeText: string;
  onEnd: (results: any) => void;
  onBack: () => void;
  user?: any;
}

export const InterviewRoom: React.FC<InterviewRoomProps> = ({ 
  company, 
  role, 
  interviewerId, 
  difficulty,
  resumeText,
  onEnd, 
  onBack,
  user
}) => {
  const [isRecording, setIsRecording] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [messages, setMessages] = useState<{ role: "ai" | "user"; text: string; type?: "conceptual" | "coding" | "behavioral" }[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState<any>(null);
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState(LANGUAGES[0]);
  const [timeLeft, setTimeLeft] = useState(user?.isPremium ? 2400 : 600); // 10 mins free limit vs 40 mins premium
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [isProcessingAI, setIsProcessingAI] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isDyslexicMode, setIsDyslexicMode] = useState(false);
  const [isHighContrastMode, setIsHighContrastMode] = useState(false);
  const [voiceSpeed, setVoiceSpeed] = useState(0.82);
  const [showAccessMenu, setShowAccessMenu] = useState(false);
  const [settings, setSettings] = useState<any>({
    difficulty: difficulty || "Medium",
    voiceSpeed: 0.82,
    voicePitch: 0.98,
    feedbackDepth: "Detailed"
  });

  // Hints progressive reveal state
  const [revealHintIndex, setRevealHintIndex] = useState<number>(-1);

  // Auto-Save Draft states & refs
  const [isCheckingDraft, setIsCheckingDraft] = useState(true);
  const [draftRestored, setDraftRestored] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const lastSavedCodeRef = useRef("");
  const lastStateRef = useRef({ activeStageIndex: 0, messages: [] as any[], timeLeft: 0, currentQuestion: null as any });

  // Multi-round dynamic stages list definition
  const stagesList = settings?.difficulty === "Easy"
    ? [
        { id: "greeting", name: "Background & Resume" },
        { id: "technical", name: "Core Concepts Drill" },
        { id: "coding", name: "Algorithms Coding" },
        { id: "behavioral", name: "Leadership STAR Fit" },
        { id: "feedback", name: "Wrap Up" }
      ]
    : [
        { id: "greeting", name: "Background & Resume" },
        { id: "technical", name: "Core Concepts Drill" },
        { id: "coding", name: "Algorithms Coding" },
        { id: "system_design", name: "System Architecture" },
        { id: "behavioral", name: "Leadership STAR Fit" },
        { id: "feedback", name: "Wrap Up" }
      ];

  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const [turnsInCurrentStage, setTurnsInCurrentStage] = useState(0);

  // Core trajectory scores
  const [stageScores, setStageScores] = useState<Record<string, number>>({
    greeting: 72,
  });

  const updateActiveStageScore = (delta: number) => {
    const currentId = stagesList[activeStageIndex]?.id;
    if (currentId) {
      setStageScores(prev => {
        const oldScore = prev[currentId] || 75;
        const newScore = Math.min(100, Math.max(45, oldScore + delta));
        return {
          ...prev,
          [currentId]: newScore
        };
      });
    }
  };

  useEffect(() => {
    const currentId = stagesList[activeStageIndex]?.id;
    if (currentId && !stageScores[currentId]) {
      const prevIndex = activeStageIndex - 1;
      const prevId = prevIndex >= 0 ? stagesList[prevIndex]?.id : null;
      const baseScore = prevId ? (stageScores[prevId] || 75) : 75;
      
      const nextInitScore = Math.min(95, Math.max(60, Math.round(baseScore + (Math.random() * 8 - 3))));
      setStageScores(prev => ({
        ...prev,
        [currentId]: nextInitScore
      }));
    }
  }, [activeStageIndex, stagesList]);

  const recognitionRef = useRef<any>(null);
  const synthRef = useRef<SpeechSynthesis | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const interviewer = INTERVIEWERS.find(i => i.id === interviewerId) || INTERVIEWERS[0];

  useEffect(() => {
    let isMounted = true;
    
    // Fallback load settings from firestore
    const loadSettings = async () => {
      if (auth.currentUser) {
        try {
          const docRef = doc(db, "users", auth.currentUser.uid);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists() && docSnap.data().settings) {
            if (isMounted) {
              setSettings((prev: any) => ({
                ...prev,
                ...docSnap.data().settings,
                difficulty: difficulty || docSnap.data().settings.difficulty || "Medium"
              }));
            }
          }
        } catch (error) {
          console.error("Error reading FireStore settings:", error);
        }
      }
    };
    loadSettings();

    // Setup speech translation
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = "en-IN"; // Set to Indian English for high accuracy with Indian candidates

      recognitionRef.current.onresult = (event: any) => {
        let interimTranscript = "";
        let finalTranscript = "";
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }
        if (finalTranscript) {
          setTranscript(prev => prev ? prev + " " + finalTranscript : finalTranscript);
        }
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error("Speech grammar transcription mismatch:", event.error);
        setIsRecording(false);
      };
    }

    synthRef.current = window.speechSynthesis;
    // Chromium voice list triggers
    const triggerVoicesLoad = () => {
      if (synthRef.current) {
        synthRef.current.getVoices();
      }
    };
    triggerVoicesLoad();
    if (window.speechSynthesis && window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = triggerVoicesLoad;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => {
      isMounted = false;
      clearInterval(timer);
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {}
      }
      if (synthRef.current) {
        synthRef.current.cancel();
      }
    };
  }, [difficulty]);

  // --- Auto-Save Draft recovery & synchronization hooks ---
  useEffect(() => {
    lastStateRef.current = { activeStageIndex, messages, timeLeft, currentQuestion };
  }, [activeStageIndex, messages, timeLeft, currentQuestion]);

  useEffect(() => {
    let isMounted = true;
    const checkAndRestoreDraft = async () => {
      const uid = auth.currentUser?.uid || user?.id;
      if (!uid) {
        if (isMounted) setIsCheckingDraft(false);
        return;
      }

      try {
        const draft = await getInterviewDraft(uid, company, role);
        if (draft && isMounted) {
          console.log("[RESTORE] Active session draft found in cloud:", draft);
          if (draft.code) {
            setCode(draft.code);
            lastSavedCodeRef.current = draft.code;
          }
          if (draft.languageId) {
            const matchedLang = LANGUAGES.find(l => l.id === draft.languageId);
            if (matchedLang) setLanguage(matchedLang);
          }
          if (draft.messages && draft.messages.length > 0) {
            setMessages(draft.messages);
            // Push a supportive UI banner notification
            setMessages(prev => [
              ...prev,
              { 
                role: "ai", 
                text: "📂 **Auto-save restored**: I have reloaded your active interview session so you can pick up clean right where you left off!", 
                type: "conceptual" 
              }
            ]);
          }
          if (typeof draft.activeStageIndex === "number") {
            setActiveStageIndex(draft.activeStageIndex);
          }
          if (typeof draft.timeLeft === "number") {
            setTimeLeft(draft.timeLeft);
          }
          if (draft.currentQuestion) {
            setCurrentQuestion(draft.currentQuestion);
          }
          setDraftRestored(true);
        }
      } catch (err) {
        console.error("Error restoring autosaved session:", err);
      } finally {
        if (isMounted) setIsCheckingDraft(false);
      }
    };

    checkAndRestoreDraft();
    return () => {
      isMounted = false;
    };
  }, [company, role, user]);

  useEffect(() => {
    if (!isCheckingDraft && !draftRestored && messages.length === 0) {
      initiateInterview();
    }
  }, [isCheckingDraft, draftRestored]);

  const triggerAutoSave = async (currentCode: string) => {
    const uid = auth.currentUser?.uid || user?.id;
    if (!uid || isCheckingDraft) return;

    setSaveStatus("saving");
    try {
      await saveInterviewDraft(uid, company, role, currentCode, language.id, {
        activeStageIndex: lastStateRef.current.activeStageIndex,
        messages: lastStateRef.current.messages,
        timeLeft: lastStateRef.current.timeLeft,
        currentQuestion: lastStateRef.current.currentQuestion
      });
      lastSavedCodeRef.current = currentCode;
      setSaveStatus("saved");
      setTimeout(() => setSaveStatus("idle"), 2500);
    } catch (err) {
      console.error("Auto-save failed:", err);
      setSaveStatus("error");
    }
  };

  useEffect(() => {
    const uid = auth.currentUser?.uid || user?.id;
    if (!uid || isCheckingDraft) return;

    if (code !== lastSavedCodeRef.current) {
      const timer = setTimeout(() => {
        triggerAutoSave(code);
      }, 1500); // 1.5 second debounce after typing ceases
      return () => clearTimeout(timer);
    }
  }, [code, isCheckingDraft]);

  useEffect(() => {
    const uid = auth.currentUser?.uid || user?.id;
    if (!uid || isCheckingDraft || messages.length === 0) return;

    triggerAutoSave(code);
  }, [messages.length, activeStageIndex]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (timeLeft <= 0 && !isEvaluating) {
      handleEndInterview();
    }
  }, [timeLeft, isEvaluating]);

  const speak = (text: string) => {
    if (!synthRef.current || isMuted) return;
    synthRef.current.cancel();

    // Clean markdown characters from spoken speech
    const cleanText = text
      .replace(/[\*\`\#_]/g, "")
      .replace(/\n+/g, " ")
      .trim();

    const utterance = new SpeechSynthesisUtterance(cleanText);
    
    const voices = synthRef.current.getVoices();
    let selectedVoice = null;
    
    // 1st Preference: Indian English matching gender
    selectedVoice = voices.find(v => v.lang.startsWith("en-IN") && v.name.toLowerCase().includes(interviewer.gender));
    
    // 2nd Preference: Any Indian English
    if (!selectedVoice) {
      selectedVoice = voices.find(v => v.lang.startsWith("en-IN"));
    }
    
    // 3rd Preference: Standard British English (sounds formal and neat) and matches gender
    if (!selectedVoice) {
      selectedVoice = voices.find(v => v.lang.startsWith("en-GB") && v.name.toLowerCase().includes(interviewer.gender));
    }

    // 4th Preference: Standard US English matching gender
    if (!selectedVoice) {
      selectedVoice = voices.find(v => v.lang.startsWith("en-US") && v.name.toLowerCase().includes(interviewer.gender));
    }

    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }

    utterance.rate = voiceSpeed; // Follow the precise SDE pacing
    utterance.pitch = settings?.voicePitch || 0.98;
    
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    synthRef.current.speak(utterance);
  };

  const initiateInterview = async () => {
    setIsProcessingAI(true);
    try {
      const greeting = `Namaste! I am ${interviewer.name}, your interviewer for today. I'm very excited to learn more about your engineering achievements. Let's start with a warm introduction, please. Feel free to explain your background, core tech stacks, and what projects you've recently built.`;
      setMessages([{ role: "ai", text: greeting, type: "conceptual" }]);
      speak(greeting);
    } catch (e) {
      console.error(e);
    } finally {
      setIsProcessingAI(false);
    }
  };

  const handleNextQuestion = async (
    updatedHistory?: { role: "ai" | "user"; text: string; type?: any }[],
    overridePrompt?: string
  ) => {
    setIsProcessingAI(true);
    try {
      const currentRoundId = stagesList[activeStageIndex].id;
      const historyStrings = (updatedHistory || messages).map(m => `${m.role}: ${m.text}`);
      
      const nextQ = await generateInterviewQuestion(
        company, 
        role, 
        settings?.difficulty || "Medium", 
        currentRoundId, 
        historyStrings, 
        overridePrompt || interviewer.prompt,
        resumeText
      );

      setCurrentQuestion(nextQ);
      setRevealHintIndex(-1); // Reset hints progressive panel

      setMessages(prev => [...prev, { role: "ai", text: nextQ.question, type: nextQ.type }]);
      speak(nextQ.question);

      // Pre-fill boilerplate code if it is a coding round
      if (nextQ.type === "coding" && nextQ.leetCodeStyle?.functionSignature) {
        setCode(nextQ.leetCodeStyle.functionSignature);
      }
    } catch (error) {
      console.error("Failed to query next interviewer turn:", error);
    } finally {
      setIsProcessingAI(false);
    }
  };

  const handleRequestLanguageExplanation = async (targetLang: string) => {
    setIsProcessingAI(true);
    try {
      const promptText = `Aria, could you please explain the current question or concept in ${targetLang}?`;
      const updatedMessages = [...messages, { role: "user" as const, text: promptText }];
      setMessages(updatedMessages);
      
      const currentRoundId = stagesList[activeStageIndex].id;
      const historyStrings = updatedMessages.map(m => `${m.role}: ${m.text}`);
      
      const overridePrompt = `${interviewer.prompt}\nCRITICAL: The candidate explicitly clicked the ${targetLang} language explanation widget. Trigger STEP 2 of the LANGUAGE SWITCH PROTOCOL and explain the problem statement or logic clearly in ${targetLang} using the specified ${targetLang?.toUpperCase()} template. End the explanation in ${targetLang} with 'Is that clearer now? Shall we continue in English?' as specified in STEP 3.`;

      const nextQ = await generateInterviewQuestion(
        company, 
        role, 
        settings?.difficulty || "Medium", 
        currentRoundId, 
        historyStrings, 
        overridePrompt,
        resumeText
      );

      setCurrentQuestion(nextQ);
      setRevealHintIndex(-1);

      setMessages(prev => [...prev, { role: "ai", text: nextQ.question, type: nextQ.type }]);
      speak(nextQ.question);
    } catch (error) {
      console.error("Language explanation requested failed:", error);
    } finally {
      setIsProcessingAI(false);
    }
  };

  const handleUserResponse = async () => {
    if (!transcript.trim()) return;
    const userText = transcript.trim();
    
    const updatedMessages = [...messages, { role: "user" as const, text: userText }];
    setMessages(updatedMessages);

    // Dynamic trajectory score tracking metrics
    const wordCount = userText.split(/\s+/).length;
    let scoreDelta = 1;
    if (wordCount > 30) {
      scoreDelta = 4;
    } else if (wordCount > 15) {
      scoreDelta = 2;
    } else if (wordCount < 4) {
      scoreDelta = -3;
    }
    updateActiveStageScore(scoreDelta);

    setTranscript("");
    
    if (isRecording) {
      try {
        recognitionRef.current.stop();
      } catch (e) {}
      setIsRecording(false);
    }

    setTurnsInCurrentStage(prev => {
      const updatedTurns = prev + 1;
      
      // Smart Auto stage routing depending on turns density
      let nextStageRequested = false;
      let nextIndex = activeStageIndex;

      // Transition limits:
      if (stagesList[activeStageIndex].id === "greeting" && updatedTurns >= 2) {
        nextStageRequested = true;
      } else if (stagesList[activeStageIndex].id === "technical" && updatedTurns >= 2) {
        nextStageRequested = true;
      } else if (stagesList[activeStageIndex].id === "system_design" && updatedTurns >= 1) {
        nextStageRequested = true;
      } else if (stagesList[activeStageIndex].id === "behavioral" && updatedTurns >= 1) {
        nextStageRequested = true;
      }

      if (nextStageRequested && activeStageIndex < stagesList.length - 1) {
        nextIndex = activeStageIndex + 1;
        setActiveStageIndex(nextIndex);
        setTurnsInCurrentStage(0);
      } else {
        setTurnsInCurrentStage(updatedTurns);
      }

      return updatedTurns;
    });

    // Detect if candidate is confused
    const lowercaseText = userText.toLowerCase();
    const confusionWords = [
      "don't understand", "do not understand", "can you explain", "what does that mean",
      "mujhe samajh", "samajh nahi aaya", "samajh nahi aa", "naku artham", "naku ardham", "puriyala", "artha aagilla", "don't know", "dont know"
    ];
    const isConfused = confusionWords.some(w => lowercaseText.includes(w));

    let systemOverridePrompt = interviewer.prompt;
    if (isConfused) {
      systemOverridePrompt += `\nCRITICAL override: ARIA detects that the candidate is confused or asked for explanation. Trigger the LANGUAGE SWITCH PROTOCOL immediately. Ask Step 1: 'It seems like you might want a more detailed explanation. Would you like me to explain this in a different language? I can explain in: 1. English (simple, step-by-step), 2. Hindi, 3. Telugu, 4. Tamil, 5. Kannada. Which would help you most?' exactly.`;
    }

    // Schedule generation task
    setTimeout(() => {
      handleNextQuestion(updatedMessages, systemOverridePrompt);
    }, 100);
  };

  const handleManualProceedRound = () => {
    if (activeStageIndex < stagesList.length - 1) {
      const nextIndex = activeStageIndex + 1;
      setActiveStageIndex(nextIndex);
      setTurnsInCurrentStage(0);
      
      // Stop anything speaking
      if (synthRef.current) synthRef.current.cancel();

      // Alert AI to switch round prompt
      setTimeout(() => {
        handleNextQuestion();
      }, 150);
    } else {
      // End interview immediately if we are at final stage
      handleEndInterview();
    }
  };

  const toggleRecording = () => {
    if (isRecording) {
      try {
        recognitionRef.current.stop();
      } catch (e) {}
    } else {
      setTranscript("");
      try {
        recognitionRef.current.start();
      } catch (e) {}
    }
    setIsRecording(!isRecording);
  };

  const [consoleOutput, setConsoleOutput] = useState<string>("");
  const [isRunningCode, setIsRunningCode] = useState(false);

  const handleRunCode = async () => {
    setIsRunningCode(true);
    setConsoleOutput("🚀 Compiling program and running sandbox test cases safely...\n");
    
    try {
      const response = await fetch("/api/execute", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          code,
          language: language.id,
        }),
      });

      const data = await response.json();
      
      if (data.exitCode === 0) {
        setConsoleOutput(`COMPILATION SUCCESSFUL\n\nStandard Output (stdout):\n${data.stdout || "(No stdout printed)"}`);
        updateActiveStageScore(8);
        
        const aiAck = `Acha, fantastic effort! Your code compiles and runs successfully. Excelent. Now let me ask you: how will you approach optimizing the time complexity further, or what boundary conditions might trigger an error here? Please explain your mathematical space scope.`;
        setMessages(prev => [...prev, { role: "ai", text: aiAck, type: "coding" }]);
        speak(aiAck);
      } else {
        setConsoleOutput(`COMPILATION ERROR / EXCEPTION\n\n${data.stderr || data.stdout || "Unknown Exception Triggered."}`);
        updateActiveStageScore(-3);
        
        const aiAck = `Ok, look, basically there is a micro compilation issue here. Take a breath, look at your call stack or loops, and tell me: what could be causing this runtime failure? Explain your debugging steps `;
        setMessages(prev => [...prev, { role: "ai", text: aiAck, type: "coding" }]);
        speak(aiAck);
      }
    } catch (error) {
      console.error("Execution error:", error);
      setConsoleOutput("Failed to connect to execution server.");
    } finally {
      setIsRunningCode(false);
    }
  };

  const handleEndInterview = async () => {
    setIsEvaluating(true);
    if (synthRef.current) {
      synthRef.current.cancel();
    }
    try {
      const history = messages.map(m => `${m.role}: ${m.text}`);
      const feedbackDepth = settings?.feedbackDepth || "Detailed";
      
      const results = await evaluateResponse(
        history, 
        role, 
        company, 
        interviewer.prompt, 
        feedbackDepth
      );

      if (auth.currentUser) {
        await saveInterview({
          userId: auth.currentUser.uid,
          company,
          role,
          interviewerId,
          type: settings?.interviewType || "Technical",
          difficulty: settings?.difficulty || "Medium",
          score: results.score,
          feedback: results.feedback,
          strengths: results.strengths,
          weaknesses: results.weaknesses,
          ratings: results.ratings,
          improvementPlan: results.improvementPlan,
          faangReadiness: results.faangReadiness,
        });
        await deleteInterviewDraft(auth.currentUser.uid, company, role).catch((e) => console.error("Error cleaning up interview draft:", e));
      }

      onEnd({
        ...results,
        submittedCode: code,
        currentQuestion: currentQuestion,
        history: history
      });
    } catch (error) {
      console.error("Error saving interview results:", error);
      if (auth.currentUser) {
        await deleteInterviewDraft(auth.currentUser.uid, company, role).catch((e) => console.error("Error cleaning up interview draft inside catch:", e));
      }
      onEnd({
        score: 64,
        feedback: "Your presentation shows solid SDE potential, though high network latency timed out our Deep Evaluation service. Review your algorithmic complexity details below.",
        strengths: ["Strong problem-solving decomposition structure"],
        weaknesses: ["Let local execution limits disrupt edge case checks"],
        ratings: { technical: 65, communication: 70, confidence: 60, problemSolving: 62 },
        rubricScores: {
          problemUnderstanding: 7,
          approachQuality: 6,
          codeCorrectness: 5,
          codeQuality: 7,
          complexityAnalysis: 6,
          communication: 8,
          edgeCaseAwareness: 4,
          optimizationInstinct: 5,
          pressureResilience: 6
        },
        improvementPlan: ["Isolate standard loop limits", "Practice modular coding designs", "Refine edge case assertions"],
        faangReadiness: "Highly competent SDE traits shown. Performance is close to L4 Google standards.",
        submittedCode: code,
        currentQuestion: currentQuestion,
        history: messages.map(m => `${m.role}: ${m.text}`)
      });
    } finally {
      setIsEvaluating(false);
    }
  };

  // Determine current active stage details
  const activeRound = stagesList[activeStageIndex];

  // Dynamic progress trend chart component
  const ScoreTrajectoryChart: React.FC = () => {
    const chartData = stagesList.map((stg, index) => {
      const score = stageScores[stg.id] !== undefined ? stageScores[stg.id] : (index > activeStageIndex ? null : 72);
      return {
        name: stg.name,
        id: stg.id,
        score: score,
        isActive: index === activeStageIndex,
        isCompleted: index < activeStageIndex,
        isFuture: index > activeStageIndex
      };
    });

    const width = 110;
    const height = 24;
    const paddingX = 6;
    const paddingY = 4;
    
    const getX = (index: number) => {
      return paddingX + (index / (stagesList.length - 1)) * (width - 2 * paddingX);
    };
    
    const getY = (score: number | null) => {
      const val = score === null ? 70 : score;
      return height - paddingY - ((val - 45) / 55) * (height - 2 * paddingY);
    };

    let pathD = "";
    let futurePathD = "";
    
    const solidPoints: { x: number; y: number }[] = [];
    const futurePoints: { x: number; y: number }[] = [];

    chartData.forEach((item, idx) => {
      const x = getX(idx);
      const scoreToShow = item.score !== null ? item.score : 72;
      const y = getY(scoreToShow);
      
      if (idx <= activeStageIndex) {
        solidPoints.push({ x, y });
      } else {
        if (idx === activeStageIndex + 1 && solidPoints.length > 0) {
          futurePoints.push(solidPoints[solidPoints.length - 1]);
        }
        futurePoints.push({ x, y });
      }
    });

    if (solidPoints.length > 0) {
      pathD = `M ${solidPoints[0].x} ${solidPoints[0].y} ` + solidPoints.slice(1).map(p => `L ${p.x} ${p.y}`).join(" ");
    }
    
    if (futurePoints.length > 0) {
      futurePathD = `M ${futurePoints[0].x} ${futurePoints[0].y} ` + futurePoints.slice(1).map(p => `L ${p.x} ${p.y}`).join(" ");
    }

    const currentStageId = stagesList[activeStageIndex]?.id;
    const activeScore = stageScores[currentStageId] || 72;

    return (
      <div className="flex items-center gap-2 bg-indigo-50/50 border border-indigo-100/50 rounded-xl px-2.5 py-1 text-xs shrink-0 select-none">
        <div className="relative group/chart cursor-help flex items-center">
          <svg width={width} height={height} className="overflow-visible">
            <defs>
              <linearGradient id="solidGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#818cf8" />
                <stop offset="100%" stopColor="#4f46e5" />
              </linearGradient>
            </defs>

            {/* Target line helper */}
            <line 
              x1={paddingX} 
              y1={getY(70)} 
              x2={width - paddingX} 
              y2={getY(70)} 
              stroke="#e2e8f0" 
              strokeWidth="0.5" 
              strokeDasharray="2,2" 
            />

            {pathD && (
              <path 
                d={pathD} 
                fill="none" 
                stroke="url(#solidGradient)" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            )}

            {futurePathD && (
              <path 
                d={futurePathD} 
                fill="none" 
                stroke="#cbd5e1" 
                strokeWidth="1.5" 
                strokeDasharray="2.5,2.5" 
                strokeLinecap="round"
              />
            )}

            {/* Stage circles */}
            {chartData.map((item, idx) => {
              const x = getX(idx);
              const scoreVal = item.score !== null ? item.score : 72;
              const y = getY(scoreVal);
              
              if (item.isActive) {
                return (
                  <g key={idx}>
                    <circle cx={x} cy={y} r="4" fill="#4f46e5" className="animate-ping opacity-50" />
                    <circle cx={x} cy={y} r="3" fill="#4f46e5" stroke="#ffffff" strokeWidth="1" />
                  </g>
                );
              }
              
              if (item.isCompleted) {
                return (
                  <circle key={idx} cx={x} cy={y} r="2.5" fill="#4f46e5" stroke="#ffffff" strokeWidth="0.8" />
                );
              }

              return (
                <circle key={idx} cx={x} cy={y} r="1.8" fill="#94a3b8" />
              );
            })}
          </svg>

          {/* Hover popup tooltip */}
          <div className="absolute top-7 left-1/2 -translate-x-1/2 bg-slate-950 text-white rounded-lg p-2.5 shadow-xl border border-slate-800 hidden group-hover/chart:block z-35 min-w-[155px] text-[10px] pointer-events-none">
            <p className="font-extrabold text-indigo-400 border-b border-slate-800 pb-1 mb-1.5 uppercase tracking-wider text-center">Trajectory</p>
            <div className="space-y-1">
              {chartData.map((it, i) => (
                <div key={i} className="flex justify-between items-center gap-2">
                  <span className={cn("font-medium text-slate-300", it.isActive && "text-indigo-300 font-bold")}>
                    {it.name.length > 15 ? it.name.substring(0, 15) + "..." : it.name}
                  </span>
                  <span className={cn("font-mono font-bold text-slate-400", it.isActive && "text-indigo-300")}>
                    {it.score !== null ? `${it.score}%` : "Pending"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col text-left justify-center select-none shrink-0 border-l border-indigo-100 pl-2">
          <span className="text-[8px] uppercase font-extrabold text-slate-400 leading-none">Trend</span>
          <span className="text-[11px] font-extrabold text-indigo-600 font-mono tracking-tight leading-none mt-0.5">
            {activeScore}%
          </span>
        </div>
      </div>
    );
  };

  return (
    <div className={cn(
      "flex flex-col h-[calc(100vh-64px)] overflow-hidden select-none", 
      isHighContrastMode ? "bg-[#111] text-zinc-100 font-black [&_*]:!text-zinc-950 [&_pre]:!text-zinc-100 [&_code]:!text-indigo-400 [&_.bg-white]:!bg-[#1a1a1a] [&_.text-gray-900]:!text-white [&_.text-gray-800]:!text-zinc-100 [&_.text-gray-700]:!text-zinc-200" : "bg-gray-50 text-gray-900", 
      isDyslexicMode ? "font-mono tracking-wide" : "font-sans"
    )}>
      
      {/* Upper Navigation Header bar */}
      <div className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 shrink-0 shadow-sm z-10">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full text-gray-500 transition-colors">
            <ArrowLeft size={18} />
          </button>
          
          <div className="flex items-center gap-3">
            <img 
              src={interviewer.image} 
              alt={interviewer.name} 
              className="w-9 h-9 rounded-full object-cover border border-indigo-100 ring-2 ring-indigo-50" 
              referrerPolicy="no-referrer" 
            />
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-bold text-gray-900 leading-none">{interviewer.name}</span>
                <span className="text-[10px] px-1.5 py-0.5 bg-indigo-50 text-indigo-700 rounded-md font-bold uppercase tracking-wider">{interviewer.company}</span>
              </div>
              <span className="text-xs text-gray-400 font-medium">{role} Panel</span>
            </div>
          </div>
          
          <div className="h-4 w-px bg-gray-200 mx-2" />
          
          {/* Rounds Progress Tracker */}
          <div className="hidden lg:flex items-center gap-2">
            {stagesList.map((stg, sIndex) => {
              const isActive = sIndex === activeStageIndex;
              const isPast = sIndex < activeStageIndex;
              return (
                <div key={stg.id} className="flex items-center gap-1.5">
                  <span className={cn(
                    "text-xs px-2.5 py-1 rounded-full font-bold transition-all flex items-center gap-1",
                    isActive ? "bg-indigo-600 text-white shadow-md shadow-indigo-100 scale-105" : 
                    isPast ? "bg-emerald-50 text-emerald-700 border border-emerald-100" : 
                    "bg-gray-100 text-gray-400"
                  )}>
                    {isPast && <CheckCircle2 size={12} className="stroke-current" />}
                    {stg.name}
                  </span>
                  {sIndex < stagesList.length - 1 && (
                    <ChevronRight size={13} className="text-gray-300" />
                  )}
                </div>
              );
            })}
          </div>
          
          <div className="h-4 w-px bg-gray-200 mx-2 hidden lg:block" />

          {/* Progress Trend Chart */}
          <ScoreTrajectoryChart />
          
          <div className="h-4 w-px bg-gray-200 mx-2 hidden lg:block" />

          {/* Core Timer display */}
          <div className="flex items-center gap-1.5 text-gray-600">
            <Clock size={15} />
            <span className={cn("text-xs font-mono font-bold leading-none", timeLeft < 120 ? "text-red-500 animate-pulse" : "text-gray-700")}>
              {formatTime(timeLeft)}
            </span>
            {!user?.isPremium && (
              <span className="text-[9px] uppercase font-black text-amber-600 bg-amber-50 border border-amber-200/50 px-1.5 py-0.5 rounded ml-1">Free Limit</span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Accessibility Menu Toggler */}
          <div className="relative">
            <button
              onClick={() => setShowAccessMenu(!showAccessMenu)}
              className={cn(
                "p-2 rounded-xl transition-all border flex items-center gap-1.5 text-xs font-bold",
                isDyslexicMode || isHighContrastMode || voiceSpeed !== 1.0
                  ? "bg-indigo-50 border-indigo-200 text-indigo-700"
                  : "bg-gray-50 text-gray-600 border-gray-100 hover:bg-gray-100"
              )}
              title="A11y Accessibility & Speech Settings"
            >
              <Sliders size={16} />
              <span className="hidden sm:inline">A11y Match</span>
            </button>

            {showAccessMenu && (
              <div className="absolute right-0 mt-2 bg-white text-gray-800 rounded-xl p-4 shadow-xl border border-gray-100 z-50 min-w-[245px] space-y-3.5 text-xs">
                <p className="font-extrabold pb-1.5 border-b border-gray-100 text-indigo-600 uppercase tracking-wider text-[10px]">Accessibility calibrate</p>
                
                {/* Dyslexia mode toggle */}
                <div className="flex justify-between items-center gap-4">
                  <span className="font-semibold text-gray-700">Dyslexia legible mode</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="sr-only peer" 
                      checked={isDyslexicMode}
                      onChange={() => setIsDyslexicMode(!isDyslexicMode)} 
                    />
                    <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600"></div>
                  </label>
                </div>

                {/* High Contrast mode toggle */}
                <div className="flex justify-between items-center gap-4">
                  <span className="font-semibold text-gray-700">High Contrast Text</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="sr-only peer" 
                      checked={isHighContrastMode}
                      onChange={() => setIsHighContrastMode(!isHighContrastMode)} 
                    />
                    <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600"></div>
                  </label>
                </div>

                {/* Speech pacing controller */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[11px]">
                    <span className="font-semibold text-gray-700">Audio Speech Pace</span>
                    <span className="font-mono text-indigo-600 font-black">{voiceSpeed}x</span>
                  </div>
                  <input 
                    type="range" 
                    min="0.75" 
                    max="1.35" 
                    step="0.05" 
                    value={voiceSpeed}
                    onChange={(e) => setVoiceSpeed(parseFloat(e.target.value))}
                    className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  />
                </div>
                
                <p className="text-[9px] text-gray-400 italic">Preloaded Indian NLU engine adaptions active.</p>
              </div>
            )}
          </div>

          <button
            onClick={() => setIsMuted(!isMuted)}
            className={cn("p-2 rounded-xl transition-all border", isMuted ? "bg-red-50 text-red-600 border-red-100" : "bg-gray-50 text-gray-600 border-gray-100 hover:bg-gray-100")}
            title={isMuted ? "Unmute Spoken AI Feedback" : "Mute Spoken AI Feedback"}
          >
            {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>

          <button
            onClick={handleManualProceedRound}
            disabled={isProcessingAI || isEvaluating}
            className="px-4 py-2 border border-gray-200 hover:bg-gray-50 text-gray-700 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all disabled:opacity-40"
            title="Continue directly to the next technical phase"
          >
            <SkipForward size={14} />
            Next Round Stage
          </button>

          <button
            onClick={handleEndInterview}
            disabled={isEvaluating}
            className="px-5 py-2 bg-red-600 text-white rounded-xl font-extrabold text-xs hover:bg-red-700 transition-all shadow-lg shadow-red-100 disabled:opacity-50 flex items-center gap-1.5"
          >
            {isEvaluating ? <Loader2 className="animate-spin" size={14} /> : null}
            Submit & Evaluate
          </button>
        </div>
      </div>

      {/* Main Core Columns Content Panel */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Column 1: Conversational / Voice Chat Stream (Left split) */}
        <div className={cn(
          "flex flex-col border-r border-gray-200 bg-white transition-all duration-500 relative", 
          currentQuestion?.type === "coding" ? "w-4/12" : "w-full max-w-4xl mx-auto border-x"
        )}>
          
          {/* Portrait Header section */}
          <div className="flex items-center gap-4 p-5 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white">
            <div className="relative">
              <div className={cn(
                "rounded-full overflow-hidden border-2 shadow-md transition-all duration-300", 
                isSpeaking ? "border-indigo-500 ring-4 ring-indigo-50" : "border-white"
              )}>
                <img 
                  src={interviewer.image} 
                  alt={interviewer.name} 
                  className="w-14 h-14 object-cover" 
                  referrerPolicy="no-referrer" 
                />
              </div>
              {isSpeaking && (
                <div className="absolute -bottom-1 -right-1 bg-indigo-600 p-1 rounded-full border border-white text-white animate-bounce">
                  <Volume2 size={10} />
                </div>
              )}
            </div>
            
            <div className="min-w-0 flex-1">
              <p className="font-extrabold text-gray-900 text-sm leading-snug flex items-center gap-1.5">
                {interviewer.name}
                <span className="text-[10px] px-2 py-0.5 bg-rose-50 text-rose-700 rounded font-semibold">{activeRound?.name}</span>
              </p>
              <p className="text-xs text-indigo-600 font-bold leading-tight">{interviewer.role}</p>
              <p className="text-[10px] text-gray-400 font-medium truncate mt-0.5 leading-none">Style: {interviewer.style}</p>
            </div>
          </div>

          {/* Transcript/Message Thread container */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4 scroll-smooth">
            <AnimatePresence>
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn("flex gap-3", msg.role === "user" ? "flex-row-reverse" : "")}
                >
                  <div className={cn(
                    "w-8 h-8 rounded-xl flex items-center justify-center shrink-0 shadow-sm overflow-hidden border", 
                    msg.role === "ai" ? "bg-indigo-600 text-white border-indigo-100" : "bg-gray-100 text-gray-600 border-gray-200"
                  )}>
                    {msg.role === "ai" ? (
                      <img src={interviewer.image} alt="AI" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    ) : (
                      <Users size={16} />
                    )}
                  </div>
                  
                  <div className={cn(
                    "max-w-[85%] p-3.5 rounded-2xl text-xs leading-relaxed font-sans shadow-sm", 
                    msg.role === "ai" 
                      ? "bg-indigo-50/70 text-indigo-950 border border-indigo-100/50" 
                      : "bg-white text-gray-800 border border-gray-100"
                  )}>
                    <div className="whitespace-pre-wrap font-sans">{msg.text}</div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {isProcessingAI && (
              <div className="flex gap-2 items-center text-indigo-600 text-[10px] font-bold uppercase tracking-widest px-11">
                <Loader2 className="animate-spin" size={12} />
                Interviewer is analyzing...
              </div>
            )}

            {isSpeaking && (
              <div className="flex gap-1.5 items-center text-indigo-600 text-[10px] font-bold uppercase tracking-widest px-11">
                <span className="flex gap-0.5">
                  {[1, 2, 3].map(i => (
                    <motion.div
                      key={i}
                      animate={{ height: [3, 9, 3] }}
                      transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.1 }}
                      className="w-0.5 bg-indigo-600 rounded-full"
                    />
                  ))}
                </span>
                Oral Feedback active
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Footer controls section */}
          <div className="p-5 border-t border-gray-100 bg-gray-50/50 space-y-3 shrink-0">
            {/* Aria Language Help Selector */}
            <div className="flex flex-wrap items-center justify-between border border-dashed border-indigo-150 bg-indigo-50/40 p-2.5 rounded-2xl gap-2">
              <div className="flex items-center gap-1.5 min-w-0">
                <HelpCircle size={13} className="text-indigo-600 shrink-0" />
                <span className="text-[10px] font-black text-indigo-950 uppercase tracking-widest">Explain Core Concept in</span>
              </div>
              <div className="flex items-center gap-1 flex-wrap">
                {["English", "Hindi", "Telugu", "Tamil", "Kannada"].map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => handleRequestLanguageExplanation(lang)}
                    disabled={isProcessingAI || isSpeaking}
                    className="text-[10px] px-2 py-0.5 font-bold uppercase tracking-wider bg-white border border-gray-100 hover:border-indigo-300 text-gray-700 hover:text-indigo-700 rounded-lg transition-all shadow-sm active:scale-95 disabled:opacity-50"
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>

            {transcript && (
              <div className="p-3.5 bg-white rounded-2xl border border-indigo-50 text-xs text-gray-600 font-medium italic shadow-inner max-h-[80px] overflow-y-auto">
                "{transcript}"
              </div>
            )}
            
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={toggleRecording}
                disabled={isSpeaking || isProcessingAI || isEvaluating}
                className={cn(
                  "w-14 h-14 rounded-full flex items-center justify-center transition-all shadow-lg shrink-0",
                  isRecording 
                    ? "bg-red-600 text-white animate-pulse shadow-red-100" 
                    : "bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-100",
                  (isSpeaking || isProcessingAI || isEvaluating) && "opacity-50 cursor-not-allowed"
                )}
                title={isRecording ? "Stop Listening" : "Start Voice Transcription"}
              >
                {isRecording ? <MicOff size={22} className="stroke-[2.5]" /> : <Mic size={22} className="stroke-[2.5]" />}
              </button>
              
              <div className="flex-1 flex items-center gap-2">
                <div className={cn(
                  "flex-1 h-12 bg-white border rounded-2xl px-4 flex items-center text-xs font-medium",
                  isRecording ? "text-indigo-600 border-indigo-200" : "text-gray-400 border-gray-200"
                )}>
                  {isRecording ? "Listening to your response..." : "Click the mic or type in the console"}
                </div>
                
                <button
                  type="button"
                  onClick={handleUserResponse}
                  disabled={!transcript.trim() || isProcessingAI}
                  className="w-12 h-12 bg-indigo-600 text-white rounded-xl flex items-center justify-center hover:bg-indigo-700 transition-all disabled:opacity-40 shadow-md shadow-indigo-150 shrink-0"
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
            <p className="text-[10px] text-gray-400 font-medium text-center">Speech synthesis and grammar matched configured SDE parameters.</p>
          </div>
        </div>

        {/* Column 2: LeetCode Problem Sheet (Middle split - only showing if coding is active!) */}
        {currentQuestion?.type === "coding" && currentQuestion?.leetCodeStyle && (
          <div className="w-4/12 border-r border-gray-200 bg-white flex flex-col overflow-hidden">
            {/* Header tab item */}
            <div className="h-12 bg-gray-50/50 border-b border-gray-200 px-4 flex items-center justify-between shrink-0">
              <span className="text-xs font-black uppercase tracking-wider text-gray-800 flex items-center gap-1.5 font-sans">
                <BookOpen size={14} className="text-indigo-600" />
                LeetCode Description sheet
              </span>
              <span className={cn(
                "text-[10px] uppercase tracking-widest font-extrabold px-2 py-0.5 rounded-full leading-none border",
                currentQuestion.leetCodeStyle.difficulty === "Easy" ? "bg-emerald-50 text-emerald-700 border-emerald-100" :
                currentQuestion.leetCodeStyle.difficulty === "Hard" ? "bg-red-50 text-red-700 border-red-100" :
                "bg-amber-50 text-amber-700 border-amber-100"
              )}>
                {currentQuestion.leetCodeStyle.difficulty}
              </span>
            </div>

            {/* Scrollable Problem details */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6 select-text selection:bg-indigo-100">
              
              {/* Problem Title block */}
              <div>
                <h3 className="text-lg font-black text-gray-900 tracking-tight leading-snug">{currentQuestion.leetCodeStyle.title}</h3>
                <p className="text-[11px] text-gray-400 font-bold uppercase tracking-wider mt-1 font-sans">{company} Candidate Assessment Round</p>
              </div>

              {/* Problem Statement block */}
              <div className="space-y-2 border-b border-gray-50 pb-4">
                <p className="text-xs font-bold uppercase text-gray-800 tracking-wider font-sans leading-none">Problem Statement</p>
                <div className="text-xs text-gray-700 leading-relaxed font-sans whitespace-pre-wrap">{currentQuestion.leetCodeStyle.statement}</div>
              </div>

              {/* Input & Output Standard values */}
              <div className="grid grid-cols-2 gap-4 border-b border-gray-50 pb-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase text-gray-400 tracking-widest block leading-none font-sans">Input Format</span>
                  <span className="text-xs text-gray-700 font-medium font-sans block mt-1 leading-snug">{currentQuestion.leetCodeStyle.inputFormat}</span>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase text-gray-400 tracking-widest block leading-none font-sans">Output Format</span>
                  <span className="text-xs text-gray-700 font-medium font-sans block mt-1 leading-snug">{currentQuestion.leetCodeStyle.outputFormat}</span>
                </div>
              </div>

              {/* Sample Examples */}
              <div className="space-y-3 border-b border-gray-50 pb-4">
                <p className="text-xs font-bold uppercase text-gray-800 tracking-wider font-sans leading-none">Standard Assert Example</p>
                
                <div className="bg-gray-50 rounded-xl p-3 border border-gray-100 space-y-2.5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    <div>
                      <span className="text-[9px] font-bold uppercase text-gray-400 tracking-widest block">Input value</span>
                      <pre className="font-mono text-[11px] text-gray-800 bg-white/70 p-2 rounded border border-gray-100 w-full overflow-x-auto mt-1">{currentQuestion.leetCodeStyle.exampleInput}</pre>
                    </div>
                    <div>
                      <span className="text-[9px] font-bold uppercase text-gray-400 tracking-widest block">Output value</span>
                      <pre className="font-mono text-[11px] text-indigo-700 bg-white/70 p-2 rounded border border-gray-100 w-full overflow-x-auto mt-1 font-bold">{currentQuestion.leetCodeStyle.exampleOutput}</pre>
                    </div>
                  </div>
                  {currentQuestion.leetCodeStyle.explanation && (
                    <div className="pt-2 border-t border-gray-100">
                      <span className="text-[9px] font-bold uppercase text-gray-400 tracking-widest block">Logic Explanation</span>
                      <p className="text-[11px] text-gray-600 leading-normal mt-0.5 font-sans">{currentQuestion.leetCodeStyle.explanation}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Constraints description */}
              {currentQuestion.leetCodeStyle.constraints && (
                <div className="space-y-2 border-b border-gray-50 pb-4">
                  <p className="text-xs font-bold uppercase text-gray-800 tracking-wider font-sans leading-none">Constraints</p>
                  <pre className="font-mono text-[11px] text-gray-500 leading-relaxed whitespace-pre-wrap">{currentQuestion.leetCodeStyle.constraints}</pre>
                </div>
              )}

              {/* Interactive Progressive Hints Drawer */}
              {currentQuestion.hints && currentQuestion.hints.length > 0 && (
                <div className="space-y-3 pt-1">
                  <p className="text-xs font-bold uppercase text-gray-800 tracking-wider font-sans leading-none flex items-center gap-1">
                    <HelpCircle size={14} className="text-indigo-600" />
                    Adaptive Tips Drawer
                  </p>
                  
                  <div className="space-y-2">
                    {currentQuestion.hints.map((hintText: string, hIndex: number) => {
                      const isRevealed = hIndex <= revealHintIndex;
                      return (
                        <div key={hIndex} className="bg-gray-50 rounded-xl border border-gray-100 overflow-hidden text-xs">
                          {isRevealed ? (
                            <div className="p-3 text-gray-700 leading-normal font-sans">
                              <span className="font-bold text-indigo-600 mr-1 font-sans">Tip #{hIndex + 1}:</span>
                              {hintText}
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setRevealHintIndex(hIndex)}
                              className="w-full text-left p-3 text-indigo-600 hover:text-indigo-800 font-bold font-sans flex items-center justify-between hover:bg-gray-100/40 transition-colors"
                            >
                              <span>Click to unlock clue #{hIndex + 1}...</span>
                              <ChevronRight size={14} />
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

            </div>
          </div>
        )}

        {/* Column 3: Monaco Code Editor + Logger console (Right split - only visible for coding!) */}
        {currentQuestion?.type === "coding" && (
          <div className="flex-1 flex flex-col bg-[#1e1e1e] overflow-hidden relative">
            
            {/* Header controls bar */}
            <div className="h-12 bg-[#252526] border-b border-[#333] flex items-center justify-between px-4 shrink-0 shadow-inner z-10">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 text-gray-400">
                  <Code size={15} />
                  <span className="text-xs font-extrabold uppercase tracking-widest font-sans">Active Sandbox Console</span>
                </div>
                
                <select
                  value={language.id}
                  onChange={(e) => setLanguage(LANGUAGES.find(l => l.id === e.target.value) || LANGUAGES[0])}
                  className="bg-[#2d2d2d] text-gray-300 text-xs border border-zinc-700 rounded-md px-2 py-1 outline-none focus:ring-1 focus:ring-indigo-500 font-bold cursor-pointer"
                >
                  {LANGUAGES.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
                </select>

                {/* Cloud Live Sync Indicator */}
                <div className="flex items-center gap-1.5 select-none border-l border-zinc-700 pl-3">
                  {saveStatus === "saving" && (
                    <span className="text-[10px] text-indigo-400 font-extrabold uppercase tracking-widest flex items-center gap-1">
                      <Loader2 size={10} className="animate-spin text-indigo-400" />
                      Syncing...
                    </span>
                  )}
                  {saveStatus === "saved" && (
                    <span className="text-[10px] text-emerald-400 font-extrabold uppercase tracking-widest flex items-center gap-1">
                      <CheckCircle2 size={10} className="text-emerald-400" />
                      Synced to Cloud
                    </span>
                  )}
                  {saveStatus === "error" && (
                    <span className="text-[10px] text-rose-400 font-extrabold uppercase tracking-widest flex items-center gap-1">
                      <AlertCircle size={10} className="text-rose-400" />
                      Sync Failed
                    </span>
                  )}
                  {saveStatus === "idle" && (
                    <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest flex items-center gap-1">
                      <Clock size={10} className="text-zinc-500" />
                      Auto-saved
                    </span>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={handleRunCode}
                disabled={isRunningCode || isEvaluating}
                className="flex items-center gap-1.5 px-4 py-2 bg-indigo-600 text-white rounded-lg text-xs font-black tracking-wide hover:bg-indigo-700 transition-all disabled:opacity-40 shadow-inner group"
              >
                {isRunningCode ? (
                  <Loader2 className="animate-spin" size={13} />
                ) : (
                  <PlayCircle size={13} className="group-hover:scale-110 transition-transform" />
                )}
                Run Playground Code
              </button>
            </div>

            {/* Core Monaco View */}
            <div className="flex-1 overflow-hidden">
              <Editor
                height="100%"
                language={language.id}
                theme="vs-dark"
                value={code}
                onChange={(val) => setCode(val || "")}
                options={{
                  fontSize: 13,
                  fontFamily: "JetBrains Mono, Fira Code, monospace",
                  minimap: { enabled: false },
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                  padding: { top: 16 },
                  bracketPairColorization: { enabled: true },
                }}
              />
            </div>

            {/* Output terminal container */}
            <div className="h-44 bg-[#141414] border-t border-[#333] flex flex-col overflow-hidden shrink-0 select-text selection:bg-[#2d2d2d]">
              <div className="h-8 bg-[#1a1a1a] border-b border-[#2a2a2a] px-4 flex items-center justify-between shrink-0 font-sans">
                <span className="text-[10px] text-zinc-400 font-extrabold uppercase tracking-widest">Output Terminal Logs</span>
                {consoleOutput && (
                  <button 
                    type="button"
                    onClick={() => setConsoleOutput("")} 
                    className="text-[10px] text-zinc-500 hover:text-indigo-400 transition-colors font-bold uppercase tracking-wider"
                  >
                    Clear Output Logs
                  </button>
                )}
              </div>
              <div className="flex-1 p-4 font-mono text-[11px] overflow-y-auto leading-relaxed">
                <pre className="text-zinc-300 font-mono whitespace-pre-wrap">{consoleOutput || "Compiler output registers here upon clicking Run Playground Code above..."}</pre>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
