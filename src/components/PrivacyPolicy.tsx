import React, { useState } from "react";
import { ArrowLeft, Shield, Lock, Eye, Database, FileText, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

interface PrivacyPolicyProps {
  onBack: () => void;
}

export const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState("collect");

  const tabs = [
    { id: "collect", title: "Information We Collect", icon: Database },
    { id: "voice", title: "Voice & Audio telemetry", icon: Shield },
    { id: "analytics", title: "Analytical Processing", icon: FileText },
    { id: "security", title: "Security Protocols", icon: Lock },
    { id: "rights", title: "Your Privacy Rights", icon: Eye }
  ];

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-12">
      {/* Header back button */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-indigo-600 transition-colors bg-white px-4 py-2 rounded-xl border border-gray-100 shadow-sm"
        >
          <ArrowLeft size={16} />
          Back to Dashboard
        </button>
        <div className="text-right text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none">
          Last Updated: May 23, 2026
        </div>
      </div>

      {/* Hero Header */}
      <div className="space-y-4 max-w-2xl">
        <div className="flex items-center gap-2 text-indigo-600">
          <Shield size={24} />
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            Privacy Policy
          </h2>
        </div>
        <p className="text-sm text-gray-500 font-medium leading-relaxed">
          At AI Voice Interviewer Pro, we take your private coding data, resumes, and voice waves seriously. Below is our robust, transparent framework for shielding your digital footprint.
        </p>
      </div>

      {/* Compliance highlight card */}
      <div className="p-6 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-3xl shadow-lg shadow-emerald-100 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <p className="text-xs uppercase tracking-widest font-black text-emerald-100">Zero Commercial Data Abuse</p>
          <h4 className="text-lg font-bold">Your personal information is NEVER sold.</h4>
          <p className="text-xs text-emerald-50 leading-relaxed">
            We do not share, sell, distribute, or rent your sensitive identity, resumes, code submissions, or voice recordings to third-party ad brokers or external corporations.
          </p>
        </div>
        <span className="shrink-0 bg-emerald-600/30 border border-emerald-300 text-emerald-100 text-xs font-black uppercase tracking-wider px-3 py-1.5 rounded-full">
          Fully Audited ✓
        </span>
      </div>

      {/* Tabs Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Navigation list */}
        <div className="lg:col-span-1 space-y-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all text-left ${activeTab === tab.id ? "bg-indigo-600 text-white shadow-lg shadow-indigo-100" : "bg-white text-gray-500 border border-gray-100 hover:bg-gray-50"}`}
              >
                <Icon size={16} />
                {tab.title}
              </button>
            );
          })}
        </div>

        {/* Tab content area */}
        <div className="lg:col-span-3 bg-white p-8 md:p-10 border border-gray-100 rounded-3xl shadow-sm text-xs leading-relaxed text-gray-600 space-y-6">
          
          {activeTab === "collect" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
              <h3 className="text-sm font-extrabold text-gray-900 uppercase tracking-wider">1. Information We Collect</h3>
              <p>We collect essential information to authenticate user sessions and run technical interviews:</p>
              <ul className="list-disc pl-5 space-y-2 text-gray-500">
                <li>
                  **User Authentication Accounts**: Full Name, Email details, and Profile Photos uploaded securely through official Google Federated logins via Firebase Authorization nodes.
                </li>
                <li>
                  **Resume Profile Records**: Text arrays inputted within the Resume context parser to enrich interviewer persona questions matching specific developer roles.
                </li>
                <li>
                  **Transactional Checkout Payloads**: Cashfree Order records, verified payments states, plan active times, and corresponding INR billing balances (raw credit card digits are handled entirely within secure Cashfree modules; we never see or store full numbers).
                </li>
                <li>
                  **Diagnostic Logic Codes**: Javascript/TypeScript/Python solutions submitted inside the coding editor window for direct test-case evaluation.
                </li>
              </ul>
            </motion.div>
          )}

          {activeTab === "voice" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
              <h3 className="text-sm font-extrabold text-gray-900 uppercase tracking-wider">2. Voice & Audio Telemetry Disclosures</h3>
              <p>
                To provide our core high-fidelity voice simulator experience, the platform collects microphone recording streams securely. Please review our strict protocols concerning audio telemetry:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-gray-500">
                <li>
                  **Transcription Processing**: Voice recordings are converted to raw text strictly using professional secure speech-to-text algorithms for cognitive evaluation.
                </li>
                <li>
                  **AI Improvements Guidelines**: Voice interview transcripts may be processed recursively to enrich accuracy levels of speech-to-text analyzers and evaluation prompts.
                </li>
                <li>
                  **No Ambient Eavesdropping**: The browser mic is activated **only** when you tap the "Speech Trigger" button and turns off immediately during prompt speech generation or screen transition overlays.
                </li>
              </ul>
            </motion.div>
          )}

          {activeTab === "analytics" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
              <h3 className="text-sm font-extrabold text-gray-900 uppercase tracking-wider">3. Interview Analytical Processing</h3>
              <p>
                Analyzed results, competency ratings (e.g., Arrays, Dynamic Programming), speaking pace stats, filler word trackers (e.g. counts for umm/like/basically), and scorecards are saved inside your encrypted Firestore space. This data is rendered so you can review historic trends, retry failed problems, and study specific roadmap milestones.
              </p>
              <p>
                We do not sell your mock performance metrics to recruiters, universities, or corporations without your direct premium authorization or private resume submission approvals.
              </p>
            </motion.div>
          )}

          {activeTab === "security" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
              <h3 className="text-sm font-extrabold text-gray-900 uppercase tracking-wider">4. Security Protocols</h3>
              <p>
                We protect your records using industry-grade frameworks designed to prevent unauthorized leakage:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-500">
                <div className="p-4 bg-gray-50 border border-gray-150 rounded-2xl space-y-1">
                  <p className="font-extrabold text-gray-900 uppercase text-[10px]">Data Transport Encryption</p>
                  <p className="text-[11px]">All analytical payloads, credentials, and audio transcripts are locked using secure TLS 1.3 transport tunnels.</p>
                </div>
                <div className="p-4 bg-gray-50 border border-gray-150 rounded-2xl space-y-1">
                  <p className="font-extrabold text-gray-900 uppercase text-[10px]">Cloud Auth Separation</p>
                  <p className="text-[11px]">We keep databases secured using custom Firebase security rules where clients can only read/write their own records.</p>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "rights" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
              <h3 className="text-sm font-extrabold text-gray-900 uppercase tracking-wider">5. Your Privacy Rights</h3>
              <p>As our registered customer, you maintain full structural authority over your personal logs:</p>
              <ul className="list-disc pl-5 space-y-2 text-gray-500">
                <li>
                  **Right to Erasure**: You can submit a request to yerlasumanth16@gmail.com to permanently wipe all stored interviews, speech parameters, and resume records from our Firestore systems.
                </li>
                <li>
                  **Right to Rectification**: Modify profile settings, role specifications, target level parameters, or compiler parameters at any time.
                </li>
                <li>
                  **Right to Portability**: Download or review previous performance scorecards straight on your history workspace.
                </li>
              </ul>
            </motion.div>
          )}

        </div>
      </div>
    </div>
  );
};
