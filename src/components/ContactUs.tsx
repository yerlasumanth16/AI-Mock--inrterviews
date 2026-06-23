import React, { useState } from "react";
import { ArrowLeft, Mail, Clock, HelpCircle, Phone, MapPin, Send, CheckCircle2, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";

interface ContactUsProps {
  onBack: () => void;
}

export const ContactUs: React.FC<ContactUsProps> = ({ onBack }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Payment Support",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [ticketError, setTicketError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setSubmitting(true);
    setTicketError(null);
    try {
      const res = await fetch("/api/support/complaint", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          category: formData.subject,
          subject: formData.subject,
          message: formData.message,
          userId: null
        })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Failed to submit support ticket");
      }
      setSubmitted(true);
      setFormData({ name: "", email: "", subject: "Payment Support", message: "" });
    } catch (err: any) {
      console.error(err);
      setTicketError(err.message || "We met an error submitting your request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-12 text-left bg-[#0c0d21] rounded-3xl border border-violet-900 shadow-2xl relative overflow-hidden">
      {/* Header back button */}
      <div className="flex items-center justify-between relative z-10">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-sm font-bold text-violet-300 hover:text-white transition-all bg-[#121430] px-4 py-2.5 rounded-xl border border-violet-800 hover:border-violet-400 shadow-md active:scale-95 cursor-pointer"
        >
          <ArrowLeft size={16} className="text-violet-400" />
          Back to Dashboard
        </button>
        <span className="text-xs uppercase tracking-widest font-black text-violet-400 bg-violet-500/10 border border-violet-500/20 px-3.5 py-1.5 rounded-full">
          Support Workspace
        </span>
      </div>

      {/* Hero Header */}
      <div className="space-y-4 max-w-2xl text-left relative z-10">
        <h2 className="text-4xl font-extrabold tracking-tight text-white">
          <span className="bg-gradient-to-r from-violet-200 via-indigo-300 to-violet-100 bg-clip-text text-transparent">
            How can we help you succeed?
          </span>
        </h2>
        <p className="text-sm md:text-base text-violet-300 leading-relaxed font-semibold">
          If you have any questions, technical issues, payment-related concerns, or partnership inquiries, feel free to contact us.
          Our teams are on standby to assist you at every stage.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
        {/* Contact Info Cards */}
        <div className="lg:col-span-1 space-y-6">
          {/* Email Support Card */}
          <div className="bg-[#121430] p-6 rounded-3xl border border-violet-900 shadow-lg space-y-4 text-left hover:border-violet-500/40 transition-all duration-300">
            <div className="w-12 h-12 bg-violet-950 text-violet-300 rounded-2xl flex items-center justify-center border border-violet-850 shadow-inner">
              <Mail size={24} />
            </div>
            <div>
              <h3 className="text-xs font-black text-violet-400 uppercase tracking-wider">Official Email</h3>
              <a 
                href="mailto:yerlasumanth16@gmail.com" 
                className="text-base font-black text-violet-200 hover:text-violet-300 transition-colors block mt-1 underline decoration-violet-500/30 hover:decoration-violet-400"
              >
                yerlasumanth16@gmail.com
              </a>
              <p className="text-xs text-violet-300/80 mt-2 leading-relaxed font-semibold">
                Connect with us directly for billing, corporate subscriptions, account closures, and gateway queries.
              </p>
            </div>
          </div>

          {/* Timings Card */}
          <div className="bg-[#121430] p-6 rounded-3xl border border-violet-900 shadow-lg space-y-4 text-left hover:border-violet-500/40 transition-all duration-300">
            <div className="w-12 h-12 bg-violet-950 text-violet-300 rounded-2xl flex items-center justify-center border border-violet-850 shadow-inner">
              <Clock size={24} />
            </div>
            <div>
              <h3 className="text-xs font-black text-violet-400 uppercase tracking-wider">Response Hours</h3>
              <p className="text-base font-black text-violet-200 mt-1">24–48 Business Hours</p>
              <p className="text-xs text-violet-300/80 mt-2 leading-relaxed font-semibold">
                Standard Support: Mon - Sat, 09:00 to 18:00 (IST). Priority tickets processed faster.
              </p>
            </div>
          </div>

          {/* Compliance Safe Guard */}
          <div className="bg-violet-950/40 p-6 rounded-3xl border border-violet-900 shadow-md space-y-3 text-left">
            <div className="flex items-center gap-2 text-xs text-violet-300 font-extrabold tracking-widest uppercase">
              <ShieldCheck size={16} className="text-violet-400" /> Compliance Guarantee
            </div>
            <p className="text-[11px] leading-relaxed text-violet-200/85 font-semibold">
              Payments are routed using secure 250+ bit bank level TLS links. For chargebacks or duplicate transactions, initiate a refund query using the form or write to our support desk.
            </p>
          </div>
        </div>

        {/* Interactive Form Column */}
        <div className="lg:col-span-2 bg-[#121430] p-8 rounded-3xl border border-violet-900 shadow-xl text-left hover:border-violet-500/20 transition-all duration-300">
          {submitted ? (
            <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               className="h-full flex flex-col items-center justify-center text-center p-8 space-y-4"
            >
              <div className="w-16 h-16 bg-emerald-950/50 text-emerald-400 border border-emerald-900/30 rounded-full flex items-center justify-center">
                <CheckCircle2 size={36} />
              </div>
              <h3 className="text-2xl font-black text-violet-200 tracking-tight">Your request is logged!</h3>
              <p className="text-sm text-violet-300 max-w-sm font-semibold">
                We have registered your ticket safely. A support representative will check your concerns and reach out to you at the earliest.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="px-6 py-2.5 bg-violet-600 text-white text-xs font-black rounded-xl hover:bg-violet-500 transition-all shadow-lg shadow-violet-600/20 cursor-pointer"
              >
                Send another message
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="border-b border-violet-900 pb-4 text-left">
                <h3 className="text-xl font-extrabold text-violet-200 tracking-tight">Enquiry Form</h3>
                <p className="text-xs text-violet-300 mt-1 font-semibold">Submit your transaction details or queries below for quick validation</p>
              </div>

              {ticketError && (
                <div className="p-4 bg-red-950/40 border border-red-500/30 rounded-2xl text-xs font-black text-red-400 text-center tracking-wide">
                  ⚠️ {ticketError}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2 text-left">
                  <label className="text-[10px] font-black text-violet-400 uppercase tracking-widest block">Your Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter full name"
                    className="w-full p-4 bg-[#0c0d21] border border-violet-800 text-violet-100 placeholder-violet-400/30 rounded-xl focus:ring-2 focus:ring-violet-500 focus:text-white outline-none transition-all text-sm font-semibold"
                  />
                </div>

                <div className="space-y-2 text-left">
                  <label className="text-[10px] font-black text-violet-400 uppercase tracking-widest block">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Enter email address"
                    className="w-full p-4 bg-[#0c0d21] border border-violet-800 text-violet-100 placeholder-violet-400/30 rounded-xl focus:ring-2 focus:ring-violet-500 focus:text-white outline-none transition-all text-sm font-semibold"
                  />
                </div>
              </div>

              <div className="space-y-2 text-left">
                <label className="text-[10px] font-black text-violet-400 uppercase tracking-widest block">Department Category</label>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full p-4 bg-[#0c0d21] border border-violet-800 text-violet-100 rounded-xl focus:ring-2 focus:ring-violet-500 focus:text-white outline-none transition-all text-sm font-extrabold cursor-pointer"
                >
                  <option value="Payment Support" className="bg-[#121430] text-violet-100 font-semibold">Payment & Transaction Support</option>
                  <option value="Account Access" className="bg-[#121430] text-violet-100 font-semibold">Account & Subscription Support</option>
                  <option value="Technical Bugs" className="bg-[#121430] text-violet-100 font-semibold">Technical Bug & Platform Report</option>
                  <option value="Business Inquiry" className="bg-[#121430] text-violet-100 font-semibold">Corporate & Business Inquiry</option>
                </select>
              </div>

              <div className="space-y-2 text-left">
                <label className="text-[10px] font-black text-violet-400 uppercase tracking-widest block">Detailed Description</label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Explain your concern with order details, error messages, if any."
                  className="w-full p-4 bg-[#0c0d21] border border-violet-800 text-violet-100 placeholder-violet-400/30 rounded-xl focus:ring-2 focus:ring-violet-500 focus:text-white outline-none transition-all text-sm font-semibold resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 active:scale-[0.98] text-white font-black rounded-2xl flex items-center justify-center gap-2 transition-all shadow-xl shadow-violet-600/10 disabled:opacity-70 cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Clock className="animate-spin" size={18} /> Processing Request...
                  </>
                ) : (
                  <>
                    <Send size={18} /> Submit Concern Message
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Services Supported List Row */}
      <div className="bg-[#121430] border border-violet-900/60 p-6 rounded-3xl text-left relative z-10Data">
        <h4 className="text-[11px] font-black text-violet-400 uppercase tracking-widest mb-4">Supported Services Ticketing</h4>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-y-3 gap-x-6 text-xs font-bold text-violet-200 leading-none">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-500" /> Account verification status
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-500" /> Double transactions rollback
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-500" /> Subscription plan adjustments
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-500" /> Custom TTS voice latency logs
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-500" /> Compiler node access timeouts
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-500" /> API gateway connectivity
          </div>
        </div>
      </div>
    </div>
  );
};
