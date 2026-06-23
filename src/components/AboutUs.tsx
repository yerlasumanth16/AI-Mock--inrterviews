import React from "react";
import { ArrowLeft, Target, Rocket, Users, ShieldCheck, Cpu, Trophy, Sparkles } from "lucide-react";
import { motion } from "motion/react";

interface AboutUsProps {
  onBack: () => void;
}

export const AboutUs: React.FC<AboutUsProps> = ({ onBack }) => {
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
        <span className="text-xs uppercase tracking-widest font-black text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">Who We Are</span>
      </div>

      {/* Hero Section */}
      <div className="text-center space-y-6 max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-4"
        >
          <div className="w-16 h-16 bg-indigo-600 rounded-3xl mx-auto flex items-center justify-center shadow-xl shadow-indigo-100/50">
            <span className="text-white text-3xl font-black">AI</span>
          </div>
          <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl">
            Pioneering the Future of <br />
            <span className="text-indigo-600 bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">AI-Driven Mock Interviews</span>
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed">
            AI Voice Interviewer Pro (InterviewIQ) is a world-class adaptive preparation platform built for professionals and students seeking to excel in FAANG, MNCs, and fast-growing Indian startups.
          </p>
        </motion.div>
      </div>

      {/* Grid Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
        {[
          {
            icon: Target,
            title: "Our Mission",
            desc: "To democratize interview training. We bring human-like, high-pressure interview loops directly to candidates' browsers, anytime, anywhere.",
            color: "text-indigo-600 bg-indigo-50"
          },
          {
            icon: Rocket,
            title: "Advanced Technology",
            desc: "Integrating state-of-the-art LLMs, automated acoustic pace analysis, live compiler feedback, and custom recruitment-aligned telemetry.",
            color: "text-violet-600 bg-violet-50"
          },
          {
            icon: Users,
            title: "Recruiter-Validated",
            desc: "Designed in alignment with standard hiring rubric procedures used by top engineering managers across PhonePe, Google, Swiggy, and Microsoft.",
            color: "text-emerald-600 bg-emerald-50"
          }
        ].map((item, idx) => (
          <div key={idx} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4 transition-all hover:shadow-md">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${item.color}`}>
              <item.icon size={24} />
            </div>
            <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
            <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Core Technology Pillar Section */}
      <div className="bg-gradient-to-tr from-indigo-950 to-indigo-900 text-white p-8 md:p-12 rounded-3xl shadow-xl space-y-8 relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-500/10 rounded-full blur-2xl" />
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-indigo-500/10 rounded-full blur-2xl" />

        <div className="max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-800/60 rounded-full text-indigo-200 text-xs font-black uppercase tracking-wider">
            <Cpu size={14} /> Technology Ecosystem
          </div>
          <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight">How our platform evaluates your response</h3>
          <p className="text-indigo-100 text-sm leading-relaxed">
            When you conduct a voice session, we analyze vocal response metrics from multiple professional vectors over real-time parameters:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          {[
            {
              title: "Acoustics & Fluency Analyzer",
              desc: "Monitors response pacing (Words Per Minute), detects micro-silences, tracks verbal filler words (e.g. 'umm', 'like', 'basically'), and measures tone clarity."
            },
            {
              title: "NLU Cognitive Matching",
              desc: "Evaluates standard developer patterns (O(n) logic, Space invariants), scores problem decomposition skills, and reviews step-by-step memory tables."
            },
            {
              title: "Live Runtime Compiler",
              desc: "Validates visual execution, compiles logic in secure containers, runs custom standard test cases, and registers runtime failures instantly."
            },
            {
              title: "Recruiter Rubric Evaluator",
              desc: "Formats results to trace exact weaknesses, designs personalized repair steps with actionable LeetCode targets, and calculates progress trends."
            }
          ].map((feat, index) => (
            <div key={index} className="bg-indigo-900/40 border border-indigo-800 p-6 rounded-2xl space-y-2">
              <h4 className="font-extrabold text-sm text-indigo-200 uppercase tracking-wider flex items-center gap-2">
                <span>0{index + 1}.</span> {feat.title}
              </h4>
              <p className="text-indigo-100/80 text-xs leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Leadership & Values & Contact Segment */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
          <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <Trophy size={20} className="text-indigo-600" />
            Our Quality Commitments
          </h3>
          <div className="space-y-4 text-sm text-gray-500 leading-relaxed">
            <div className="flex gap-4">
              <span className="text-indigo-600 font-extrabold text-lg">✓</span>
              <div>
                <p className="font-bold text-gray-800">Realistic Context Rules</p>
                <p className="text-xs text-gray-500">All questions generated perfectly match actual tech-rounds without simplifying constraints.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="text-indigo-600 font-extrabold text-lg">✓</span>
              <div>
                <p className="font-bold text-gray-800">Bank-Grade Integration Secures</p>
                <p className="text-xs text-gray-500">We work alongside leading verified providers such as Cashfree for premium payment checkout safety.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="text-indigo-600 font-extrabold text-lg">✓</span>
              <div>
                <p className="font-bold text-gray-800">Structured Concept Roadmap</p>
                <p className="text-xs text-gray-500">We deliver targeted micro-gap resolutions, never vague or generic feedback sentences.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-indigo-50 to-indigo-100/50 p-8 rounded-3xl border border-indigo-100/50 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center">
              <Sparkles size={20} />
            </div>
            <h4 className="text-lg font-bold text-indigo-950">Preparing for Whitelisting & Secure Auditing</h4>
            <p className="text-xs text-indigo-900/80 leading-relaxed">
              We strictly maintain public transparent policies, fully audited payment gateways (Cashfree PG Integration), secure webhook confirmation servers, and clean terms to protect user digital identity entirely.
            </p>
          </div>
          <div className="pt-6 border-t border-indigo-200/50 text-[11px] text-indigo-900 font-bold">
            Headquarters: Hyderabad, Telangana, India.
          </div>
        </div>
      </div>
    </div>
  );
};
