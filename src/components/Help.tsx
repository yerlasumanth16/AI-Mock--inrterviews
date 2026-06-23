import React, { useState, useRef, useEffect } from "react";
import { 
  HelpCircle, Book, MessageCircle, FileText, Video, 
  ExternalLink, Search, Bot, Send, Sparkles, Loader2, 
  RefreshCw, User, ArrowLeft, ShieldQuestion, HelpCircle as HelpIcon,
  Cpu, Zap, Info, Bug, CheckSquare, MessageSquare, Flame
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import Markdown from "react-markdown";

interface HelpProps {
  onBack: () => void;
  user?: any;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export const Help: React.FC<HelpProps> = ({ onBack, user }) => {
  const [activeTab, setActiveTab] = useState<"ai_chat" | "support_ticket">("ai_chat");
  const [ticketName, setTicketName] = useState(user?.name || "");
  const [ticketEmail, setTicketEmail] = useState(user?.email || "");
  const [ticketCategory, setTicketCategory] = useState("Payment Issue");
  const [ticketSubject, setTicketSubject] = useState("");
  const [ticketMessage, setTicketMessage] = useState("");
  const [submittingTicket, setSubmittingTicket] = useState(false);
  const [ticketSuccess, setTicketSuccess] = useState<string | null>(null);
  const [ticketError, setTicketError] = useState<string | null>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content: `Hello! I am your **InterviewIQ AI Assistant**, powered by Gemini 3.5. 

I am specifically designed to help you with:
- **Platform Troubleshooting**: Mic/Audio failures, sandbox compilation timeouts, or browser permissions.
- **Subscription & Refunds**: Understanding Pro (₹499) and Premium (₹999) limits, or clarifying the 7-day refund policy.
- **FAANG Preparation**: Reviewing adaptive scores, resume optimizer tips, or behavioral interview metrics.

How can I help you accelerate your prep today?`,
      timestamp: new Date()
    }
  ]);

  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessenger, setErrorMessenger] = useState<string | null>(null);
  
  const chatEndRef = useRef<HTMLDivElement>(null);

  const faqs = [
    {
      question: "How does the AI evaluation work?",
      answer: "Our AI uses advanced natural language processing to analyze your responses against industry standards for the specific role and company you selected. It evaluates technical accuracy, communication clarity, problem-solving approach, and confidence."
    },
    {
      question: "Can I review my past interviews?",
      answer: "Yes, all your past interviews are saved in the History tab. You can review the full transcript, your scores, and detailed feedback to track your progress over time."
    },
    {
      question: "How should I prepare for a technical interview?",
      answer: "We recommend starting with the 'Medium' difficulty setting and focusing on clear communication. Use the built-in code editor to practice explaining your thought process while writing code."
    },
    {
      question: "Is my data private?",
      answer: "Yes, your interview recordings and transcripts are private and securely stored. We do not share your personal data with third parties."
    },
    {
      question: "How do sandbox compiliations work?",
      answer: "Our coding compilers run standard logic directly on server-side sandboxes. To prevent exploits, infinite loops, socket connections, or shell scripts are monitored and terminated."
    },
    {
      question: "What is your refund timeframe?",
      answer: "We offer a 7-day standard refund window for transactions with zero AI mock minutes consumed. Please write to yerlasumanth16@gmail.com with your Order ID for direct processing."
    }
  ];

  const suggestedPrompts = [
    {
      label: "Mic audio troubleshooting",
      prompt: "My browser microphone is not picking up speech during interviews. How do I fix this?"
    },
    {
      label: "Pro vs Premium features",
      prompt: "Can you list the exact differences in capabilities between the ₹499 Pro Plan and ₹999 Premium Plan?"
    },
    {
      label: "Refund policy rules",
      prompt: "How can I request an INR refund through yerlasumanth16@gmail.com and what are the eligible criteria?"
    },
    {
      label: "Explaining AI evaluation",
      prompt: "How does the platform evaluate technical communication, speaking pace, and code efficiency parameters?"
    }
  ];

  const resources = [
    {
      title: "Interview Guide",
      description: "Comprehensive guide to acing technical and behavioral interviews.",
      icon: Book,
      color: "text-indigo-600",
      bg: "bg-indigo-50"
    },
    {
      title: "Video Tutorials",
      description: "Watch expert breakdowns of common interview questions.",
      icon: Video,
      color: "text-purple-600",
      bg: "bg-purple-50"
    },
    {
      title: "System Design",
      description: "Learn the fundamentals of designing scalable systems.",
      icon: FileText,
      color: "text-emerald-600",
      bg: "bg-emerald-50"
    }
  ];

  // Auto-scroll logic
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSendMessage = async (customText?: string) => {
    const textToSend = (customText || inputValue).trim();
    if (!textToSend) return;

    if (!customText) {
      setInputValue("");
    }
    setErrorMessenger(null);

    // Add user message
    const userMsg: ChatMessage = {
      role: "user",
      content: textToSend,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMsg]);
    setLoading(true);

    try {
      // Map history down for backend
      const historyContext = messages.map(m => ({
        role: m.role,
        content: m.content
      }));

      const response = await fetch("/api/help/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: textToSend,
          history: historyContext
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to receive support guidance.");
      }

      // Add assistant response
      setMessages(prev => [
        ...prev,
        {
          role: "assistant",
          content: data.answer,
          timestamp: new Date()
        }
      ]);
    } catch (err: any) {
      console.error(err);
      setErrorMessenger(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        role: "assistant",
        content: "Chat history cleared. How can I help you troubleshoot or explore the platform now?",
        timestamp: new Date()
      }
    ]);
    setErrorMessenger(null);
  };

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-10">
      
      {/* Top Header Row */}
      <div className="flex items-center justify-between border-b border-gray-100 pb-4">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-indigo-600 transition-colors bg-white px-4 py-2 rounded-xl border border-gray-100 shadow-sm"
        >
          <ArrowLeft size={16} />
          Back to Dashboard
        </button>
        <span className="text-[10px] uppercase font-black tracking-widest text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
          AI Copilot Support
        </span>
      </div>

      {/* Hero Welcome banner */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-950 tracking-tight flex items-center justify-center gap-2">
          <Sparkles className="text-indigo-600 animate-pulse" size={32} />
          <span>Advanced AI Help Centre</span>
        </h2>
        <p className="text-sm md:text-base text-gray-500 max-w-xl mx-auto font-medium">
          Get real-time answers, troubleshoot system permissions, and verify billing guides instantly with our dedicated support assistant.
        </p>
      </div>

      {/* Dual Panel Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT PANEL: Advanced AI Gemini Chatbot (Col Span 7) */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex flex-col h-[700px]">
          
          {/* Chatbot Header */}
          <div className="p-4 md:p-5 bg-gradient-to-r from-gray-950 via-slate-900 to-indigo-950 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-indigo-500/20 p-2 rounded-2xl border border-indigo-400/30">
                <Bot className="text-indigo-400" size={22} />
              </div>
              <div>
                <h3 className="text-sm font-extrabold tracking-wide leading-tight">InterviewIQ Assistant</h3>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-[10px] text-gray-300 font-bold uppercase tracking-wider leading-none">Gemini 3.5 Active</span>
                </div>
              </div>
            </div>
            
            <button
              onClick={clearChat}
              className="text-xs font-semibold px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/5 transition-all flex items-center gap-1"
            >
              <RefreshCw size={12} />
              Clear Chat
            </button>
          </div>

          {/* Tab Selection */}
          <div className="flex border-b border-gray-150 bg-slate-100">
            <button
              onClick={() => setActiveTab("ai_chat")}
              className={`flex-1 py-3 text-[11px] font-black uppercase tracking-wider transition-all border-b-2 flex items-center justify-center gap-2 cursor-pointer ${
                activeTab === "ai_chat"
                  ? "border-indigo-600 text-indigo-700 bg-white"
                  : "border-transparent text-gray-500 hover:text-gray-900"
              }`}
            >
              <Bot size={13} className="text-indigo-500" />
              AI Support Co-Pilot
            </button>
            <button
              onClick={() => {
                setActiveTab("support_ticket");
                setTicketSuccess(null);
                setTicketError(null);
              }}
              className={`flex-1 py-3 text-[11px] font-black uppercase tracking-wider transition-all border-b-2 flex items-center justify-center gap-2 cursor-pointer ${
                activeTab === "support_ticket"
                  ? "border-indigo-600 text-indigo-700 bg-white"
                  : "border-transparent text-gray-500 hover:text-gray-900"
              }`}
            >
              <MessageSquare size={13} className="text-indigo-500" />
              Email Support Ticket
            </button>
          </div>

          {activeTab === "support_ticket" ? (
            <div className="flex-1 p-6 overflow-y-auto space-y-5 bg-slate-50/50">
              <div className="bg-indigo-50/40 text-indigo-950 p-4 rounded-2xl text-[11px] font-semibold border border-indigo-100 flex gap-2.5">
                <Info size={16} className="text-indigo-650 shrink-0 mt-0.5" />
                <div>
                  <p className="font-extrabold text-[12px] mb-1 text-indigo-950">Direct Routing Ticket Inbox</p>
                  <p className="text-indigo-900/85 leading-normal">Your submission routes directly to the platform's engineers and product owner's primary email. Secure diagnostic signatures are auto-appended.</p>
                </div>
              </div>

              {ticketSuccess && (
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-3xl text-center space-y-3">
                  <p className="text-xs font-black text-emerald-800">🎉 {ticketSuccess}</p>
                  <p className="text-[10px] text-emerald-650 font-bold leading-normal">An automatic verification was fired. Please inspect your inbox for Ticket confirmations shortly.</p>
                </div>
              )}

              {ticketError && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-3xl text-xs font-black text-red-700 text-center">
                  ⚠️ {ticketError}
                </div>
              )}

              {!ticketSuccess && (
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    
                    if (ticketMessage.trim().length < 20) {
                      setTicketError("Please describe your issue in more detail (min 20 characters).");
                      return;
                    }

                    setSubmittingTicket(true);
                    setTicketSuccess(null);
                    setTicketError(null);

                    try {
                      const res = await fetch("/api/support/complaint", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                          name: ticketName,
                          email: ticketEmail,
                          category: ticketCategory,
                          subject: ticketSubject,
                          message: ticketMessage,
                          userId: user?.id || null
                        })
                      });

                      const data = await res.json();
                      if (!res.ok) {
                        throw new Error(data.message || "Failed to submit ticket request.");
                      }

                      setTicketSuccess(data.message || "Support ticket submitted successfully.");
                      setTicketSubject("");
                      setTicketMessage("");
                    } catch (err: any) {
                      setTicketError(err.message || "An unexpected error occurred. Please try again.");
                    } finally {
                      setSubmittingTicket(false);
                    }
                  }}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1">Your Full Name</label>
                      <input
                        type="text"
                        required
                        value={ticketName}
                        onChange={(e) => setTicketName(e.target.value)}
                        placeholder="Your Name"
                        className="w-full px-3.5 py-3 border border-gray-200 rounded-xl text-xs font-bold focus:outline-none focus:ring-2 focus:ring-indigo-550/20 bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1">Auth Email address</label>
                      <input
                        type="email"
                        required
                        value={ticketEmail}
                        onChange={(e) => setTicketEmail(e.target.value)}
                        placeholder="email@example.com"
                        className="w-full px-3.5 py-3 border border-gray-200 rounded-xl text-xs font-bold focus:outline-none focus:ring-2 focus:ring-indigo-550/20 bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1">Topic Category</label>
                      <select
                        value={ticketCategory}
                        onChange={(e) => setTicketCategory(e.target.value)}
                        className="w-full px-3.5 py-3 border border-gray-200 bg-white rounded-xl text-xs font-bold focus:outline-none focus:ring-2 focus:ring-indigo-550/20 cursor-pointer"
                      >
                        <option value="Payment Issue">Payment Issue (Premium Stuck)</option>
                        <option value="Billing">Billing & Refunds</option>
                        <option value="Technical Bug">Technical Compiler Bug</option>
                        <option value="Account Problem">Account & Profile Problems</option>
                        <option value="Feature Request">Platform Request</option>
                        <option value="Other">Other Query</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1">Subject Title</label>
                      <input
                        type="text"
                        required
                        value={ticketSubject}
                        onChange={(e) => setTicketSubject(e.target.value)}
                        placeholder="e.g. Account stayed free after complete payment"
                        className="w-full px-3.5 py-3 border border-gray-200 rounded-xl text-xs font-bold focus:outline-none focus:ring-2 focus:ring-indigo-550/20 bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1">Detailed Message (Describe your issue or include Cashfree Order ID)</label>
                    <textarea
                      required
                      value={ticketMessage}
                      onChange={(e) => setTicketMessage(e.target.value)}
                      placeholder="Please clarify details (e.g., Cashfree Order ID or transaction reference) so our engineers can recover it instantly..."
                      rows={5}
                      className="w-full px-3.5 py-3 border border-gray-200 rounded-xl text-xs font-bold focus:outline-none focus:ring-2 focus:ring-indigo-550/20 bg-white leading-normal resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submittingTicket}
                    className="w-full py-3.5 bg-indigo-650 hover:bg-indigo-750 font-black text-[10px] uppercase tracking-widest text-white rounded-xl transition-all shadow-md shadow-indigo-100 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {submittingTicket ? (
                      <>
                        <Loader2 className="animate-spin" size={14} />
                        Filing Support complaint...
                      </>
                    ) : (
                      <>
                        <Send size={13} />
                        Submit Secure Ticket
                      </>
                    )}
                  </button>
                </form>
              )}

              {ticketSuccess && (
                <div className="text-center pt-4">
                  <button
                    onClick={() => {
                      setTicketSuccess(null);
                      setTicketError(null);
                    }}
                    className="text-[10px] uppercase tracking-wider bg-slate-200 hover:bg-slate-300 text-slate-700 px-5 py-3 rounded-xl font-bold transition-all cursor-pointer"
                  >
                    File Another Support Ticket
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              {/* Quick-Start suggestions container */}
              <div className="px-4 py-3 bg-gray-50 border-b border-gray-100 flex flex-wrap gap-2">
                <span className="text-[10px] font-black uppercase text-gray-400 tracking-wider flex items-center gap-1">
                  <Zap size={10} className="text-amber-500" /> Suggested:
                </span>
                {suggestedPrompts.map((suggestion, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(suggestion.prompt)}
                    disabled={loading}
                    className="text-[10px] bg-white border border-gray-200 text-gray-600 hover:text-indigo-650 hover:border-indigo-300 font-bold px-2.5 py-1.5 rounded-full transition-all hover:shadow-xs cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {suggestion.label}
                  </button>
                ))}
              </div>

              {/* Chat Body Scroll stream */}
              <div className="flex-1 p-4 md:p-6 overflow-y-auto space-y-6 bg-slate-50/50">
                <AnimatePresence>
                  {messages.map((msg, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                      className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      {msg.role === "assistant" && (
                        <div className="w-8 h-8 rounded-xl bg-indigo-500/10 border border-indigo-100 flex items-center justify-center shrink-0">
                          <Bot size={16} className="text-indigo-600" />
                        </div>
                      )}

                      <div className={`max-w-[85%] rounded-3xl p-4 text-xs leading-relaxed shadow-xs border ${
                        msg.role === "user"
                          ? "bg-indigo-600 text-white border-indigo-700 rounded-tr-none"
                          : "bg-white text-gray-700 border-gray-100 rounded-tl-none font-medium"
                      }`}>
                        {msg.role === "assistant" ? (
                          <div className="markdown-body">
                            <Markdown>{msg.content}</Markdown>
                          </div>
                        ) : (
                          <p className="whitespace-pre-wrap">{msg.content}</p>
                        )}
                        <span className={`block text-[9px] mt-1 text-right ${msg.role === "user" ? "text-indigo-200" : "text-gray-400"} font-bold tracking-tight`}>
                          {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>

                      {msg.role === "user" && (
                        <div className="w-8 h-8 rounded-xl bg-gray-100 border border-gray-200 flex items-center justify-center shrink-0">
                          <User size={16} className="text-gray-500" />
                        </div>
                      )}
                    </motion.div>
                  ))}

                  {loading && (
                    <div className="flex gap-3 justify-start">
                      <div className="w-8 h-8 rounded-xl bg-indigo-500/10 border border-indigo-100 flex items-center justify-center shrink-0">
                        <Bot size={16} className="text-indigo-600" />
                      </div>
                      <div className="bg-white border border-gray-150 rounded-3xl rounded-tl-none p-4 max-w-[85%] shadow-xs flex items-center gap-2">
                        <Loader2 className="animate-spin text-indigo-600" size={14} />
                        <span className="text-[11px] text-gray-500 font-bold uppercase tracking-wider">AI Support is drafting...</span>
                      </div>
                    </div>
                  )}

                  {errorMessenger && (
                    <div className="p-3 bg-red-50 border border-red-100 text-red-600 text-xs rounded-2xl text-center max-w-md mx-auto font-semibold">
                      {errorMessenger}
                    </div>
                  )}
                </AnimatePresence>
                <div ref={chatEndRef} />
              </div>

              {/* Chat Footer Input interface */}
              <div className="p-4 border-t border-gray-150 bg-white">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendMessage();
                  }}
                  className="flex items-center gap-3 relative"
                >
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Describe your issue or ask details about sandbox compilers..."
                    disabled={loading}
                    className="flex-1 pl-4 pr-12 py-3.5 border border-gray-200 rounded-2xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 shadow-inner bg-slate-50/20 disabled:opacity-70 disabled:cursor-not-allowed"
                  />
                  <button
                    type="submit"
                    disabled={loading || !inputValue.trim()}
                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-indigo-600 text-white p-2 rounded-xl hover:bg-indigo-700 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed shadow-md"
                  >
                    <Send size={15} />
                  </button>
                </form>
              </div>
            </>
          )}

        </div>

        {/* RIGHT PANEL: Resources & FAQs Index (Col Span 5) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Quick learning blocks */}
          <div className="grid grid-cols-1 gap-4">
            {resources.map((res) => {
              const Icon = res.icon;
              return (
                <div 
                  key={res.title}
                  className="bg-white p-4 rounded-2xl border border-gray-100 flex items-start gap-4 hover:shadow-xs transition-shadow"
                >
                  <div className={`w-10 h-10 rounded-xl ${res.bg} ${res.color} flex items-center justify-center shrink-0`}>
                    <Icon size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs font-extrabold text-gray-950 mb-0.5">{res.title}</h4>
                    <p className="text-[10.5px] text-gray-500 font-medium leading-relaxed">{res.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Dynamic Interactive FAQs Index */}
          <div className="bg-white rounded-3xl border border-gray-100 p-5 shadow-sm space-y-4">
            <h3 className="text-xs font-black uppercase text-gray-400 tracking-wider flex items-center gap-1.5 border-b border-gray-100 pb-3">
              <HelpIcon size={14} className="text-indigo-600" />
              Frequently Asked Topics
            </h3>
            
            <p className="text-[11px] text-gray-500 font-semibold leading-normal pb-1">
              Select any topic below to ask our advanced Gemini support assistant instantly for elaborate steps:
            </p>

            <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
              {faqs.map((faq, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(`Regarding: "${faq.question}". Can you explain this thoroughly with details?`)}
                  disabled={loading}
                  className="w-full text-left p-3 rounded-xl bg-gray-50 hover:bg-indigo-50/30 border border-gray-150 hover:border-indigo-150 transition-all text-xs font-bold text-gray-900 flex items-start gap-2 group disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <MessageSquare size={13} className="text-indigo-500 shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                  <span className="leading-tight group-hover:text-indigo-700">{faq.question}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Secure Guarantee Box */}
          <div className="bg-indigo-50/20 border border-indigo-100 p-4 rounded-2xl gap-2 text-[11px] leading-relaxed text-indigo-950">
            <h4 className="font-extrabold mb-1 uppercase tracking-wider text-[10px] text-indigo-700 flex items-center gap-1">
              <Cpu size={12} /> Real-time System Telemetry Safe
            </h4>
            <p className="font-medium text-indigo-900/80">
              No private code scripts, sensitive resumes, or billing identifiers are cached or saved during help interactions. Feel free to debug compiler errors, sandbox limits, or verify transactions.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};
