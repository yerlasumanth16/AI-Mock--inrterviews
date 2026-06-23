import React, { useState } from "react";
import { ArrowLeft, BookOpen, Scale, Shield, Landmark } from "lucide-react";

interface TermsAndConditionsProps {
  onBack: () => void;
}

export const TermsAndConditions: React.FC<TermsAndConditionsProps> = ({ onBack }) => {
  const [activeSection, setActiveSection] = useState("sec-1");

  const sections = [
    { id: "sec-1", title: "1. Acceptance of Terms" },
    { id: "sec-2", title: "2. User Eligibility" },
    { id: "sec-3", title: "3. Account Responsibilities" },
    { id: "sec-4", title: "4. Acceptable Use Policy" },
    { id: "sec-5", title: "5. AI Interview Usage Rules" },
    { id: "sec-6", title: "6. Coding Compiler Usage Rules" },
    { id: "sec-7", title: "7. Subscription & Payments" },
    { id: "sec-8", title: "8. Refund Rules" },
    { id: "sec-9", title: "9. User Conduct" },
    { id: "sec-10", title: "10. Prohibited Activities" },
    { id: "sec-11", title: "11. Data Usage" },
    { id: "sec-12", title: "12. Privacy Protection" },
    { id: "sec-13", title: "13. Intellectual Property" },
    { id: "sec-14", title: "14. Platform Rights" },
    { id: "sec-15", title: "15. Admin Rights" },
    { id: "sec-16", title: "16. Suspension & Termination" },
    { id: "sec-17", title: "17. Limitation of Liability" },
    { id: "sec-18", title: "18. Third-Party Services" },
    { id: "sec-19", title: "19. Security Measures" },
    { id: "sec-20", title: "20. Modification of Terms" },
    { id: "sec-21", title: "21. Governing Policy" },
    { id: "sec-22", title: "22. Contact Information" }
  ];

  const handleScrollTo = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-10">
      {/* Header element */}
      <div className="flex items-center justify-between border-b border-gray-100 pb-4">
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

      {/* Hero Head */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-indigo-600">
          <Scale size={24} />
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Terms & Conditions</h2>
        </div>
        <p className="text-sm text-gray-500 max-w-xl font-medium leading-relaxed">
          Please read these Terms & Conditions of platform operations carefully before utilizing any features of our AI Technical Coding & Voice Interview Simulator.
        </p>
      </div>

      {/* Main split view */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Sticky side list selector index */}
        <div className="hidden lg:block lg:col-span-1">
          <div className="sticky top-24 border border-gray-100 bg-white p-4 rounded-3xl space-y-1 max-h-[75vh] overflow-y-auto shadow-sm">
            <p className="text-[10px] font-black uppercase text-gray-400 px-3 pb-2 border-b border-gray-100 tracking-widest mb-2">Legal Index</p>
            {sections.map((sec) => (
              <button
                key={sec.id}
                onClick={() => handleScrollTo(sec.id)}
                className={`w-full text-left px-3 py-2 text-xs rounded-xl font-bold transition-all ${activeSection === sec.id ? "bg-indigo-50 text-indigo-700 font-black border-l-4 border-indigo-600" : "text-gray-500 hover:bg-gray-50 hover:text-gray-950"}`}
              >
                {sec.title}
              </button>
            ))}
          </div>
        </div>

        {/* Legal Text Segment */}
        <div className="lg:col-span-3 bg-white p-8 md:p-10 border border-gray-100 rounded-3xl shadow-sm space-y-8 max-h-[80vh] overflow-y-auto text-xs text-gray-600 font-medium leading-relaxed">
          
          <div id="sec-1" className="space-y-2 pt-2 scroll-mt-6">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-wider">1. Acceptance of Terms</h3>
            <p>
              By signing up, logging into, or using the AI Voice Interview platform ("Platform"), you represent that you have read, understood, and agree to be bound by these legal Terms of Service ("Terms") in full. If you do not accept these Terms, your access to the platform services is immediately restricted and you must cease using the application tools.
            </p>
          </div>

          <div id="sec-2" className="space-y-2 pt-4 scroll-mt-6 border-t border-gray-50">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-wider">2. User Eligibility</h3>
            <p>
              To use our Technical, HR, and Voice adaptive interviews, you must be at least 18 years of age or have legal-parent/guardian guidance to complete online commercial transactions in your region of residency. The platform retains full authority to request proof of criteria checks at any time.
            </p>
          </div>

          <div id="sec-3" className="space-y-2 pt-4 scroll-mt-6 border-t border-gray-50">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-wider">3. Account Responsibilities</h3>
            <p>
              Users must provide fully accurate, transparent, and correct personal information (including Google authentications linked to real names and active emails). Shared accounts, credentials, or premium sessions run on multiple remote servers are strictly prohibited. You represent complete liabilities for all analytical results, records, activity, or transaction processes handled inside your unique authenticated workspace.
            </p>
          </div>

          <div id="sec-4" className="space-y-2 pt-4 scroll-mt-6 border-t border-gray-50">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-wider">4. Acceptable Use Policy</h3>
            <p>
              You agree to use this Platform purely for constructive candidate skill-prep, diagnostic assessments, and professional progression analysis. You are strictly forbidden from executing structural scans, penetration testing, reverse engineering, or scraping the speech synthesizers manually.
            </p>
          </div>

          <div id="sec-5" className="space-y-2 pt-4 scroll-mt-6 border-t border-gray-50">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-wider">5. AI Interview Usage Rules</h3>
            <p>
              Our adaptive text-to-speech, recording capture, and evaluation algorithms are constructed to simulate real-world interviews. You represent that you grant the platform consent to process real-time microphones to translate responses into detailed textual diagnostic scorecards.
            </p>
          </div>

          <div id="sec-6" className="space-y-2 pt-4 scroll-mt-6 border-t border-gray-50">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-wider">6. Coding Compiler Usage Rules</h3>
            <p>
              The runtime coding editor evaluates standard logic directly on server sandboxes. Users must not attempt memory overflow attacks, nested loops designed to lock system processing, socket creations, or any actions aimed at exploiting the execution container's kernel resources. Suspicious code submissions are logged and flagged automatically.
            </p>
          </div>

          <div id="sec-7" className="space-y-2 pt-4 scroll-mt-6 border-t border-gray-50 text-gray-700 font-semibold bg-indigo-50/20 p-4 rounded-2xl border border-indigo-100/30">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-wider flex items-center gap-1.5">
              <Landmark size={14} className="text-indigo-600" /> 7. Subscription & Payments (INR Standard)
            </h3>
            <p className="mt-1">
              All listed pricing tiers (Pro, Premium) and commercial invoices are displayed and transacted exclusively in **Indian Rupees (INR)**. Payments are processed through standard certified channels (Cashfree Payment Gateway). Subscriptions are governed by billing parameters clearly specified upon premium selection. If billing discrepancies arise, notify yerlasumanth16@gmail.com instantly.
            </p>
          </div>

          <div id="sec-8" className="space-y-2 pt-4 scroll-mt-6 border-t border-gray-50 bg-rose-50/10 p-4 rounded-2xl border border-rose-100/30 text-rose-950">
            <h3 className="text-sm font-black text-rose-900 uppercase tracking-wider">8. Refund Rules</h3>
            <p className="mt-1">
              Paid services, subscriptions, and single purchase upgrade tokens are eligible for detailed claim evaluation under restricted criteria (Standard refund submissions must be logged withyerlasumanth16@gmail.com within 7 calendar days from transaction time). Please read our structural **Refund & Cancellation Policy** for the step-by-step documentation of timelines and qualifying support tickets.
            </p>
          </div>

          <div id="sec-9" className="space-y-2 pt-4 scroll-mt-6 border-t border-gray-50">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-wider">9. User Conduct</h3>
            <p>
              Candidates must interact with other members of the community, submit feedback, or load resume files respectfully, and strictly avoid placing sensitive national identifiers or abusive language within documents.
            </p>
          </div>

          <div id="sec-10" className="space-y-2 pt-4 scroll-mt-6 border-t border-gray-50">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-wider">10. Prohibited Activities</h3>
            <p>
              You must not deploy automated bots, crawl-scripts, spiders, or headless browser clients designed to systematically extract questions from the platform repository, simulate synthetic user interaction, or bypass standard limits of the free tier.
            </p>
          </div>

          <div id="sec-11" className="space-y-2 pt-4 scroll-mt-6 border-t border-gray-50">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-wider">11. Data Usage</h3>
            <p>
              We process text feedback, rating parameters, compiler solutions, and acoustic metadata to generate performance graphs and custom recommended lists. Voice waveforms are compressed securely and mapped transiently to ensure speech transcription accuracy, avoiding long-term unencrypted exposure.
            </p>
          </div>

          <div id="sec-12" className="space-y-2 pt-4 scroll-mt-6 border-t border-gray-50">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-wider">12. Privacy Protection</h3>
            <p>
              Your personal identity, email records, and diagnostic outputs are shielded strictly under the parameters of our global **Privacy Policy**. We never trade or distribute your personal documents to unauthorized non-recruiting companies.
            </p>
          </div>

          <div id="sec-13" className="space-y-2 pt-4 scroll-mt-6 border-t border-gray-50">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-wider">13. Intellectual Property</h3>
            <p>
              All proprietary code templates, simulated leader dialogue strings, speech analysis micro-rubrics, scoring indicators, graphics, and underlying source systems are the exclusive intellectual property of the Platform. No section may be duplicated or distributed without prior written licensing approvals.
            </p>
          </div>

          <div id="sec-14" className="space-y-2 pt-4 scroll-mt-6 border-t border-gray-50">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-wider">14. Platform Rights</h3>
            <p>
              The platform retains full corporate authority to adjust features, limits, and server compile allocations, modify subscription bounds, alter default mock timers, and update overall voice speeds to guarantee system health.
            </p>
          </div>

          <div id="sec-15" className="space-y-2 pt-4 scroll-mt-6 border-t border-gray-50">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-wider text-indigo-700">15. Admin Rights</h3>
            <p>
              Platform Administrators (Admins) maintain ultimate system-wide enforcement authority. Admins can suspend abusive accounts, remove malicious content, block toxic activities, investigate suspect or corrupted compiling routines, audit transactions, and lock specific client devices caught in premium sharing cycles.
            </p>
          </div>

          <div id="sec-16" className="space-y-2 pt-4 scroll-mt-6 border-t border-gray-50">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-wider">16. Suspension & Termination</h3>
            <p>
              We reserve immediate rights to terminate, freeze, or delete any user registration without prior written warning if a breach of policy occurs, including credential sharing, malicious compiler usage, or chargeback fraud.
            </p>
          </div>

          <div id="sec-17" className="space-y-2 pt-4 scroll-mt-6 border-t border-gray-50">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-wider">17. Limitation of Liability</h3>
            <p>
              THE PLATFORM IS DEVELOPED AND MAILED "AS IS" WITHOUT EXPLICIT CONTRACTUAL GUARANTEES. EVALUATIONS AND SCORES CONSTITUTE TRAINING DIAGNOSTICS AND PREPARATION ADVICE ONLY — WE BEAR ZERO LEGAL OR FINANCIAL LIABILITIES REGARDING HIRING OUTCOMES, STARTUP INTERVIEW FAILURES, SECTOR LAYOFFS, OR DEVICE INCOMPATIBILITY WITH VOICE RECORDERS in standard brower spaces.
            </p>
          </div>

          <div id="sec-18" className="space-y-2 pt-4 scroll-mt-6 border-t border-gray-50">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-wider">18. Third-Party Services</h3>
            <p>
              We utilize certified third-party APIs (Google Speech Engines, Firebase Cloud Database, Cashfree Merchant PG) to run core solutions. All interactions are subject to downstream privacy statements of respective providers.
            </p>
          </div>

          <div id="sec-19" className="space-y-2 pt-4 scroll-mt-6 border-t border-gray-50">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-wider">19. Security Measures</h3>
            <p>
              The platform deploys modern AES key encryption vectors, HTTPS transport locks, Firebase Auth controls, and rate limiters to shield raw customer payloads. Users must report cyber security vulnerabilities or auth leakages immediately.
            </p>
          </div>

          <div id="sec-20" className="space-y-2 pt-4 scroll-mt-6 border-t border-gray-50">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-wider">20. Modification of Terms</h3>
            <p>
              We reserve complete active authority to update, shift, or rewrite these Terms of Service. Changes will be posted to this legal page with updated header timestamps. Continued interaction with the platform represents approval.
            </p>
          </div>

          <div id="sec-21" className="space-y-2 pt-4 scroll-mt-6 border-t border-gray-50">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-wider">21. Governing Policy</h3>
            <p>
              Terms, legal relations, or transaction disputes are governed and construed under the applicable state laws of Telangana and laws of the Republic of India. Standard claims are processed strictly under the domestic jurisdiction of courts located in Hyderabad, Telangana.
            </p>
          </div>

          <div id="sec-22" className="space-y-2 pt-4 scroll-mt-6 border-t border-gray-50">
            <h3 className="text-sm font-black text-indigo-600 uppercase tracking-wider">22. Contact Information</h3>
            <p>
              For legal representation requests, detailed whitelisting audits, or payment-related feedback, feel free to contact us immediately at:
            </p>
            <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-200/50 text-[11px] font-bold text-gray-950 mt-1">
              Platform Support Desk: yerlasumanth16@gmail.com
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
