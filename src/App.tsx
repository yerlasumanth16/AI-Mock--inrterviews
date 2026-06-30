import React, { useState, useEffect } from "react";
import { auth, db, getInterviews } from "./firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { User } from "./types";
import { Login } from "./components/Login";
import { Header } from "./components/Header";
import { Sidebar } from "./components/Sidebar";
import { Dashboard } from "./components/Dashboard";
import { InterviewRoom } from "./components/InterviewRoom";
import { Evaluation } from "./components/Evaluation";
import { Settings } from "./components/Settings";
import { Analytics } from "./components/Analytics";
import { History } from "./components/History";
import { Community } from "./components/Community";
import { Help } from "./components/Help";
import { Upgrade } from "./components/Upgrade";
import { AdvancedFeatures } from "./components/AdvancedFeatures";
import { AboutUs } from "./components/AboutUs";
import { ContactUs } from "./components/ContactUs";
import { TermsAndConditions } from "./components/TermsAndConditions";
import { RefundPolicy } from "./components/RefundPolicy";
import { PrivacyPolicy } from "./components/PrivacyPolicy";
import { Footer } from "./components/Footer";
import { Loader2 } from "lucide-react";
<<<<<<< HEAD
import { InterviewCodingWorkspace } from "./components/prepare/InterviewCodingWorkspace";
=======
>>>>>>> ad1a6b105fc8557af6566f43acf87d03c20211d4

type View = 
  | "dashboard" 
  | "interview" 
  | "evaluation" 
  | "settings" 
  | "analytics" 
  | "history" 
  | "community" 
  | "help" 
  | "upgrade" 
  | "contact" 
  | "terms" 
  | "refunds" 
  | "privacy" 
  | "about"
  | "concept-library"
  | "problems"
  | "practice"
  | "daily-challenge"
  | "notes"
  | "ai-coach"
  | "roadmap"
  | "company-intel"
  | "voice-lab"
<<<<<<< HEAD
  | "leaderboard"
  | "coding-workspace";
=======
  | "leaderboard";
>>>>>>> ad1a6b105fc8557af6566f43acf87d03c20211d4

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [verifyingPayment, setVerifyingPayment] = useState(false);
  const [verificationMessage, setVerificationMessage] = useState("Awaiting secure order validation from Cashfree payment gateway servers.");
  const [view, setView] = useState<View>("dashboard");

  // Router for separate admin system state
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigateTo = (path: string) => {
    window.history.pushState({}, "", path);
    setCurrentPath(path);
  };
  const [activeInterview, setActiveInterview] = useState<{ company: string; role: string; interviewerId: string; difficulty: string; resumeText: string } | null>(null);
<<<<<<< HEAD
  const [activeCodingProblemId, setActiveCodingProblemId] = useState<string>("LC-76");
=======
>>>>>>> ad1a6b105fc8557af6566f43acf87d03c20211d4
  const [lastResults, setLastResults] = useState<any>(null);
  const [interviewsCount, setInterviewsCount] = useState<number>(0);

  useEffect(() => {
    if (user?.id) {
      getInterviews(user.id).then((list) => {
        setInterviewsCount(list?.length || 0);
      });
    } else {
      setInterviewsCount(0);
    }
  }, [user]);

  const handleNavigate = (targetView: string) => {
    if (targetView === "interview" && !user?.isPremium && interviewsCount >= 5) {
      alert("⚠️ Your free trial limit (5 interviews) has been reached. Please upgrade to Pro or Premium Yearly to continue.");
      setView("upgrade");
    } else {
      setView(targetView as View);
    }
  };

  useEffect(() => {
    const checkPaymentAndAuth = async () => {
      auth.onAuthStateChanged(async (firebaseUser) => {
        if (firebaseUser) {
          const docRef = doc(db, "users", firebaseUser.uid);
          const urlParams = new URLSearchParams(window.location.search);
          const orderId = urlParams.get('order_id');

          if (window.location.pathname === "/payment-success" && orderId) {
            setVerifyingPayment(true);
            setVerificationMessage("Contacting Cashfree payment servers...");
            let verified = false;
            let attempts = 0;
            const maxAttempts = 3;
            let verifyData: any = {};

            const checkVerify = async () => {
              while (attempts < maxAttempts) {
                try {
                  attempts++;
                  if (attempts > 1) {
                    setVerificationMessage(`Payment process finalizing... Awaiting API synchronization (attempt ${attempts} of ${maxAttempts})`);
                  }
                  const res = await fetch("/api/payment/verify", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ order_id: orderId, userId: firebaseUser.uid }),
                  });
                  verifyData = await res.json();
                  if (verifyData.success) {
                    verified = true;
                    break;
                  }
                } catch (err) {
                  console.error("Verification attempt error:", err);
                }
                if (attempts < maxAttempts) {
                  await new Promise((resolve) => setTimeout(resolve, 4000));
                }
              }

              if (verified) {
                const verifiedAmount = verifyData.order_amount;
                const finalPlanId = verifiedAmount > 300 ? "premium_yearly" : "premium_monthly";
                await setDoc(docRef, { isPremium: true, planId: finalPlanId }, { merge: true });
                setUser({
                  id: firebaseUser.uid,
                  email: firebaseUser.email || "",
                  name: firebaseUser.displayName || "User",
                  photoURL: firebaseUser.photoURL || "",
                  createdAt: new Date().toISOString(),
                  isPremium: true,
                  planId: finalPlanId,
                });
                alert(`🎉 Payment successfully verified! Welcome to the ${finalPlanId === "premium_yearly" ? "Premium Yearly" : "Premium Monthly"} subscription.`);
              } else {
                let errorDetails = "";
                if (verifyData?.cashfree_error) {
                  errorDetails = `\nDebug Info: ${JSON.stringify(verifyData.cashfree_error)}`;
                } else if (verifyData?.error) {
                  errorDetails = `\nError: ${verifyData.error}`;
                }
                alert(`⚠️ Payment status could not be verified automatically: ${verifyData.order_status || "PENDING"}.${errorDetails}\n\nPlease refresh or contact support if your account doesn't update shortly.`);
                
                // Fallback check of local database
                const docSnap = await getDoc(docRef);
                const dbData = docSnap.exists() ? docSnap.data() : null;
                const isPremium = dbData?.isPremium === true;
                setUser({
                  id: firebaseUser.uid,
                  email: firebaseUser.email || "",
                  name: firebaseUser.displayName || "User",
                  photoURL: firebaseUser.photoURL || "",
                  createdAt: new Date().toISOString(),
                  isPremium,
                  planId: isPremium ? (dbData?.planId || "premium_monthly") : undefined,
                });
              }
              setVerifyingPayment(false);
              window.history.replaceState({}, document.title, "/");
              setView("dashboard");
            };

            checkVerify();
          } else {
            try {
              const docSnap = await getDoc(docRef);
              const dbData = docSnap.exists() ? docSnap.data() : null;
              const isPremium = dbData?.isPremium === true;
              setUser({
                id: firebaseUser.uid,
                email: firebaseUser.email || "",
                name: firebaseUser.displayName || "User",
                photoURL: firebaseUser.photoURL || "",
                createdAt: new Date().toISOString(),
                isPremium,
                planId: isPremium ? (dbData?.planId || "premium_monthly") : undefined,
              });
            } catch (err) {
              console.error("Error checking subscription:", err);
              setUser({
                id: firebaseUser.uid,
                email: firebaseUser.email || "",
                name: firebaseUser.displayName || "User",
                photoURL: firebaseUser.photoURL || "",
                createdAt: new Date().toISOString(),
                isPremium: false,
              });
            }
          }
        } else {
          setUser(null);
        }
        setLoading(false);
      });
    };

    checkPaymentAndAuth();
  }, []);

  const handleStartInterview = (company: string, role: string, interviewerId: string, difficulty: string, resumeText: string) => {
    setActiveInterview({ company, role, interviewerId, difficulty, resumeText });
    setView("interview");
  };

  const handleEndInterview = (results: any) => {
    setLastResults(results);
    setView("evaluation");
    if (user?.id) {
      getInterviews(user.id).then((list) => {
        setInterviewsCount(list?.length || 0);
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#030712] text-slate-100">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-12 h-12 text-[#06B6D4] animate-spin" />
          <p className="text-[#94A3B8] font-extrabold uppercase tracking-widest text-xs">Initializing AI Interviewer...</p>
        </div>
      </div>
    );
  }

  if (verifyingPayment) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#030712] text-slate-100">
        <div className="flex flex-col items-center gap-4 max-w-sm text-center">
          <Loader2 className="w-12 h-12 text-[#06B6D4] animate-spin" />
          <p className="text-white font-extrabold uppercase tracking-wider text-sm">Verifying Bank Payment...</p>
          <p className="text-slate-400 text-xs">{verificationMessage}</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Login navigateTo={navigateTo} />;
  }

  return (
    <div className="flex h-screen bg-[#030712] text-slate-100 overflow-hidden font-sans">
<<<<<<< HEAD
      {view !== "interview" && view !== "evaluation" && view !== "coding-workspace" && (
=======
      {view !== "interview" && view !== "evaluation" && (
>>>>>>> ad1a6b105fc8557af6566f43acf87d03c20211d4
        <Sidebar activeItem={view} onNavigate={handleNavigate} user={user} />
      )}
      
      <div className="flex-1 flex flex-col overflow-hidden">
<<<<<<< HEAD
        {view !== "interview" && view !== "evaluation" && view !== "coding-workspace" && <Header user={user} />}
=======
        {view !== "interview" && view !== "evaluation" && <Header user={user} />}
>>>>>>> ad1a6b105fc8557af6566f43acf87d03c20211d4
        
        <main className="flex-1 overflow-y-auto">
          {view === "dashboard" && (
            <Dashboard 
              user={user} 
              onStartInterview={handleStartInterview} 
              onNavigate={handleNavigate} 
              onViewDetails={(interview) => {
                setLastResults(interview);
                setView("evaluation");
              }}
            />
          )}
          
          {view === "interview" && activeInterview && (
            <InterviewRoom
              company={activeInterview.company}
              role={activeInterview.role}
              interviewerId={activeInterview.interviewerId}
              difficulty={activeInterview.difficulty}
              resumeText={activeInterview.resumeText}
              onEnd={handleEndInterview}
              onBack={() => setView("dashboard")}
              user={user}
            />
          )}
          
          {view === "evaluation" && (
            <Evaluation
              results={lastResults}
              onBackToDashboard={() => setView("dashboard")}
            />
          )}

<<<<<<< HEAD
          {view === "coding-workspace" && (
            <InterviewCodingWorkspace
              initialProblemId={activeCodingProblemId}
              onBack={() => setView("notes")}
              user={user}
            />
          )}

=======
>>>>>>> ad1a6b105fc8557af6566f43acf87d03c20211d4
          {view === "settings" && (
            <Settings onBack={() => setView("dashboard")} />
          )}

          {view === "analytics" && (
            <Analytics onBack={() => setView("dashboard")} />
          )}

          {view === "history" && (
            <History 
              onBack={() => setView("dashboard")} 
              onViewDetails={(interview) => {
                setLastResults(interview);
                setView("evaluation");
              }} 
            />
          )}

          {view === "community" && (
            <Community onBack={() => setView("dashboard")} />
          )}

          {view === "help" && (
            <Help user={user} onBack={() => setView("dashboard")} />
          )}

          {["concept-library", "problems", "practice", "daily-challenge", "notes", "ai-coach", "roadmap", "company-intel", "voice-lab", "leaderboard"].includes(view) && (
            <AdvancedFeatures
              view={view}
              user={user}
              onNavigate={handleNavigate}
              onStartInterview={handleStartInterview}
<<<<<<< HEAD
              onStartCoding={(problemId) => {
                setActiveCodingProblemId(problemId);
                setView("coding-workspace");
              }}
=======
>>>>>>> ad1a6b105fc8557af6566f43acf87d03c20211d4
            />
          )}

          {view === "upgrade" && (
            <Upgrade user={user} onBack={() => setView("dashboard")} />
          )}

          {view === "about" && (
            <AboutUs onBack={() => setView("dashboard")} />
          )}

          {view === "contact" && (
            <ContactUs onBack={() => setView("dashboard")} />
          )}

          {view === "terms" && (
            <TermsAndConditions onBack={() => setView("dashboard")} />
          )}

          {view === "refunds" && (
            <RefundPolicy onBack={() => setView("dashboard")} />
          )}

          {view === "privacy" && (
            <PrivacyPolicy onBack={() => setView("dashboard")} />
          )}

<<<<<<< HEAD
          {view !== "interview" && view !== "evaluation" && view !== "coding-workspace" && (
=======
          {view !== "interview" && view !== "evaluation" && (
>>>>>>> ad1a6b105fc8557af6566f43acf87d03c20211d4
            <Footer onNavigate={handleNavigate} />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
