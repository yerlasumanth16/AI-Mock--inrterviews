import React, { useState } from "react";
import { 
  Mic, 
  Code, 
  Shield, 
  Award, 
  ArrowRight, 
  Loader2, 
  AlertCircle,
  Share2,
  Mail,
  Zap,
  Cpu,
  User,
  Github,
  LogIn,
  FileCheck
} from "lucide-react";
import { signInWithGoogle, db } from "../firebase";
import { motion, AnimatePresence } from "motion/react";
import { signInWithEmailAndPassword, signInAnonymously, updateProfile } from "firebase/auth";
import { auth } from "../firebase";

interface LoginProps {
  navigateTo?: (path: string) => void;
}

export const Login: React.FC<LoginProps> = ({ navigateTo }) => {
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Candidate Guest sandbox states
  const [showGuestForm, setShowGuestForm] = useState(false);
  const [guestName, setGuestName] = useState("");
  const [guestRole, setGuestRole] = useState("SDE Mark I");
  
  // Email credential custom states
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [emailInput, setEmailInput] = useState("");
  const [passInput, setPassInput] = useState("");

  const handleGoogleLogin = async () => {
    if (isLoggingIn) return;
    setIsLoggingIn(true);
    setErrorMsg(null);
    try {
      const user = await signInWithGoogle();
      if (!user) {
        setIsLoggingIn(false);
      }
    } catch (err: any) {
      setIsLoggingIn(false);
      if (err?.code === 'auth/cancelled-popup-request') {
        setErrorMsg("Sign-in popup is already open. Look for the Google window or refresh.");
      } else if (err?.code === 'auth/popup-closed-by-user') {
        setErrorMsg("Sign-in window closed. Please try again when ready.");
      } else {
        setErrorMsg(err?.message || "Google Authentication mismatch. Retrying recommended.");
      }
    }
  };

  const handleGuestLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) {
      setErrorMsg("Please type a Candidate Name for guest registration.");
      return;
    }
    setIsLoggingIn(true);
    setErrorMsg(null);
    try {
      // Authenticate with Firebase Anonymously for robust candidate sessions
      const userCredential = await signInAnonymously(auth);
      await updateProfile(userCredential.user, {
        displayName: `${guestName.trim()} (Guest)`,
        photoURL: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&h=256&fit=crop"
      });
      // Component unmounts automatically when user state registers in App.tsx
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to initialize guest sandbox candidate session.");
      setIsLoggingIn(false);
    }
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput || !passInput) {
      setErrorMsg("Please enter both email and security credentials.");
      return;
    }
    setIsLoggingIn(true);
    setErrorMsg(null);
    try {
      await signInWithEmailAndPassword(auth, emailInput, passInput);
    } catch (err: any) {
      setErrorMsg(err.message || "Credential authentication failed. Please check or use guest entry.");
      setIsLoggingIn(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Visual background accents */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-950/20 blur-[130px] opacity-70" />
        <div className="absolute bottom-[-15%] left-[-15%] w-[60%] h-[60%] rounded-full bg-emerald-950/10 blur-[150px] opacity-60" />
        {/* Subtle grid lines background pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-25" />
      </div>

      <div className="max-w-6xl w-full text-center space-y-12 z-10">
        
        {/* App Title Header */}
        <div className="flex flex-col items-center justify-center gap-3">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-11 h-11 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <span className="text-white font-black text-2xl tracking-tighter">V</span>
            </div>
            <h1 className="text-3xl font-black text-white tracking-tight uppercase">
              AI Interview <span className="text-indigo-400">Pro</span>
            </h1>
          </div>
          <p className="text-slate-400 text-sm max-w-lg mx-auto font-medium">
            Master voice-based technical execution. Practice live DSA layouts, receive dynamic rubrics coaching, and review performance telemetry.
          </p>
        </div>

        {/* FEEDBACK WARNINGS */}
        <AnimatePresence>
          {errorMsg && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex items-center gap-2 text-rose-300 bg-rose-950/20 px-4 py-3 border border-rose-900/30 rounded-2xl text-xs font-mono max-w-lg mx-auto shadow-md"
            >
              <AlertCircle size={15} className="shrink-0 text-rose-400" />
              <span>{errorMsg}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ========================================================== */}
        {/* SINGLE CENTERED CANDIDATE LOGIN CARD */}
        {/* ========================================================== */}
        <div className="max-w-xl w-full mx-auto text-left">
          
          {/* 1. CANDIDATE LOGIN (Clean layout focus) */}
          <div className="bg-[#0b0e14]/90 backdrop-blur border border-slate-800 rounded-3xl p-8 relative flex flex-col justify-between shadow-xl">
            <div className="space-y-6">
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#00D09E]">ENTRANCE SYSTEM</span>
                <h2 className="text-2xl font-black text-white">Candidate Platform</h2>
                <p className="text-xs text-slate-400">
                  Practice voice examinations, live compiler boards, AI study coaches, personal logs, and analytical trackers.
                </p>
              </div>

              {/* Login option paths */}
              <div className="space-y-3 pt-2">
                
                {/* A. Google auth */}
                <button
                  onClick={handleGoogleLogin}
                  disabled={isLoggingIn}
                  className="w-full flex items-center justify-between px-5 py-3.5 bg-slate-900/50 border border-slate-800 hover:border-slate-700/60 rounded-2xl font-bold text-sm text-white transition hover:bg-slate-900/80 disabled:opacity-50"
                >
                  <div className="flex items-center gap-3">
                    <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-5 h-5 bg-white rounded-full p-0.5" />
                    <span>Authenticate via Google</span>
                  </div>
                  <ArrowRight size={14} className="text-slate-500" />
                </button>

                {/* B. Email credentials modal expander */}
                <button
                  onClick={() => {
                    setShowEmailForm(!showEmailForm);
                    setShowGuestForm(false);
                    setErrorMsg(null);
                  }}
                  disabled={isLoggingIn}
                  className={`w-full flex items-center justify-between px-5 py-3.5 border rounded-2xl font-bold text-sm text-white transition disabled:opacity-50 ${
                    showEmailForm 
                      ? "bg-indigo-950/20 border-indigo-700/60 text-indigo-200" 
                      : "bg-slate-900/50 border-slate-800 hover:border-slate-700/60 hover:bg-slate-900/85"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Mail size={16} className="text-indigo-400" />
                    <span>Sign in with Email Credentials</span>
                  </div>
                  <ArrowRight size={14} className="text-slate-500" />
                </button>

                {/* C. Email inline form expanding drawer */}
                <AnimatePresence>
                  {showEmailForm && (
                    <motion.form 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden bg-slate-950/40 p-5 rounded-2xl border border-slate-800/80 space-y-3.5 mt-2 text-xs"
                      onSubmit={handleEmailSubmit}
                    >
                      <div className="space-y-1 block">
                        <label className="text-slate-400 font-bold block">User Email Address</label>
                        <input 
                          type="email" 
                          required
                          value={emailInput} 
                          onChange={(e) => setEmailInput(e.target.value)}
                          placeholder="candidate@interviewpro.com" 
                          className="w-full bg-[#05070a] border border-slate-850 rounded-xl px-3 py-2 text-xs text-white" 
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-slate-400 font-bold block">Security Password</label>
                        <input 
                          type="password" 
                          required
                          value={passInput} 
                          onChange={(e) => setPassInput(e.target.value)}
                          placeholder="••••••••" 
                          className="w-full bg-[#05070a] border border-slate-850 rounded-xl px-3 py-2 text-xs text-white" 
                        />
                      </div>
                      <button 
                        type="submit"
                        className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl flex items-center justify-center gap-2"
                      >
                        {isLoggingIn ? <Loader2 size={13} className="animate-spin text-white" /> : <LogIn size={13} />}
                        <span>Verify Credentials</span>
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>

                {/* D. Sandbox direct guest credential form */}
                <button
                  onClick={() => {
                    setShowGuestForm(!showGuestForm);
                    setShowEmailForm(false);
                    setErrorMsg(null);
                  }}
                  disabled={isLoggingIn}
                  className={`w-full flex items-center justify-between px-5 py-3.5 border rounded-2xl font-bold text-sm text-white transition disabled:opacity-50 ${
                    showGuestForm 
                      ? "bg-slate-800 border-slate-700 text-slate-200" 
                      : "bg-slate-900/50 border-slate-800 hover:border-slate-700/60 hover:bg-slate-900/85"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <User size={16} className="text-slate-400" />
                    <span>Instant Candidate Sandbox (Guest Entry)</span>
                  </div>
                  <ArrowRight size={14} className="text-slate-500" />
                </button>

                {/* Guest sandbox form */}
                <AnimatePresence>
                  {showGuestForm && (
                    <motion.form 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden bg-slate-950/40 p-5 rounded-2xl border border-slate-800/80 space-y-3.5 mt-2 text-xs"
                      onSubmit={handleGuestLogin}
                    >
                      <div className="space-y-1 block">
                        <label className="text-slate-400 font-bold block font-mono">Your Candidate Name</label>
                        <input 
                          type="text" 
                          required
                          value={guestName} 
                          onChange={(e) => setGuestName(e.target.value)}
                          placeholder="e.g. Sumanth Yerla" 
                          className="w-full bg-[#05070a] border border-slate-850 rounded-xl px-3 py-2 text-xs text-white" 
                        />
                      </div>
                      <div className="space-y-1 block">
                        <label className="text-slate-400 font-bold block font-mono">Target Career Track</label>
                        <select 
                          value={guestRole} 
                          onChange={(e) => setGuestRole(e.target.value)}
                          className="w-full bg-[#05070a] border border-slate-850 rounded-xl px-3 py-2 text-xs text-slate-300"
                        >
                          <option>SDE (FAANG Tier)</option>
                          <option>Senior Engineering Manager</option>
                          <option>Data Infrastructure Architect</option>
                        </select>
                      </div>
                      <button 
                        type="submit"
                        className="w-full py-2 bg-slate-100 hover:bg-white text-slate-950 font-bold rounded-xl flex items-center justify-center gap-2"
                      >
                        {isLoggingIn ? <Loader2 size={13} className="animate-spin text-slate-950" /> : <ArrowRight size={13} />}
                        <span>Initialize Sandbox Access</span>
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>

              </div>
            </div>

            <div className="pt-6 border-t border-slate-900 text-[10px] text-slate-500 font-mono flex items-center justify-between mt-8">
              <span>SSL ENCRYPT PARSING SECURE</span>
              <span>COMPILER: ACTIVE</span>
            </div>
          </div>

        </div>

        {/* Brand visual feature list (Voice, coding IDE, patterns, performance) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 text-left">
          {[
            { icon: Mic, title: "Voice-Only", desc: "Refined AI conversation flow" },
            { icon: Code, title: "Real IDE", desc: "Sandbox coding environment" },
            { icon: Shield, title: "FAANG Level", desc: "Strict corporate grading" },
            { icon: Award, title: "Deep Analytics", desc: "Pristine metric trackers" },
          ].map((feature, i) => (
            <div
              key={i}
              className="p-4 bg-slate-900/30 border border-slate-900 rounded-2xl flex flex-col justify-between"
            >
              <div className="w-8 h-8 bg-indigo-950/40 text-indigo-400 rounded-xl border border-indigo-900/10 flex items-center justify-center mb-3">
                <feature.icon size={16} />
              </div>
              <div>
                <h4 className="font-bold text-xs text-white mb-1">{feature.title}</h4>
                <p className="text-[10px] text-slate-500 leading-normal">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
