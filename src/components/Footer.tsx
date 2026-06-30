import React, { useState } from "react";
import { ShieldAlert, CreditCard, ExternalLink, Mail, ShieldCheck, ChevronDown, ChevronUp, EyeOff } from "lucide-react";

interface FooterProps {
  onNavigate: (view: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const currentYear = new Date().getFullYear();

  if (isCollapsed) {
    return (
      <div className="flex justify-center mt-8 mb-6 relative z-10 w-full px-8 animate-fade-in" id="footer-collapsed-trigger">
        <button
          onClick={() => setIsCollapsed(false)}
          className="flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-slate-50 text-gray-500 hover:text-indigo-600 text-[10px] font-black uppercase tracking-widest rounded-2xl border border-gray-150 shadow-sm transition-all cursor-pointer transform hover:scale-[1.02] duration-200"
          id="expand-footer-actions"
        >
          <ChevronUp size={14} className="text-indigo-600 animate-pulse" />
          Show Compliance, About & Contact Info
        </button>
      </div>
    );
  }

  return (
    <footer className="bg-white border-t border-gray-200 py-10 px-8 mt-16 relative z-10 w-full animate-fade-in" id="footer-expanded-root">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Top Segment: Brand and Quick navigation links */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-gray-100 pb-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-indigo-600 rounded flex items-center justify-center">
                <span className="text-white font-bold text-xs">V</span>
              </div>
              <h4 className="text-sm font-bold text-gray-900 tracking-tight">
                AI Voice Interviewer <span className="text-indigo-650 font-black">Pro</span>
              </h4>
            </div>
            <p className="text-[11px] text-gray-400 max-w-sm leading-normal">
              A high-performance technical & HR cognitive voice mock interview system. Accelerating candidate preparation with real-time analytics.
            </p>
          </div>

          <div className="flex flex-col items-end gap-3">
            {/* Quick legal compliance links */}
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-bold text-gray-500">
              <button 
                onClick={() => onNavigate("about")} 
                className="hover:text-indigo-650 transition-colors cursor-pointer"
              >
                About Us
              </button>
              <button 
                onClick={() => onNavigate("contact")} 
                className="hover:text-indigo-650 transition-colors cursor-pointer"
              >
                Contact Us
              </button>
              <button 
                onClick={() => onNavigate("terms")} 
                className="hover:text-indigo-650 transition-colors cursor-pointer"
              >
                Terms & Conditions
              </button>
              <button 
                onClick={() => onNavigate("privacy")} 
                className="hover:text-indigo-650 transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <button 
                onClick={() => onNavigate("refunds")} 
                className="hover:text-indigo-650 transition-colors cursor-pointer"
              >
                Refund Policy
              </button>
              <button 
                onClick={() => onNavigate("upgrade")} 
                className="hover:text-indigo-650 transition-colors cursor-pointer text-indigo-600"
              >
                Pricing
              </button>
            </div>
            
            {/* Collapse toggle action button */}
            <button
              onClick={() => setIsCollapsed(true)}
              className="flex items-center gap-1.5 text-[9px] font-black uppercase text-gray-400 hover:text-indigo-600 active:text-indigo-700 tracking-widest transition-colors border border-gray-100 hover:border-indigo-100 bg-gray-50 hover:bg-indigo-50/30 px-3 py-1.5 rounded-xl cursor-copy self-start md:self-auto"
              id="collapse-footer-action-trigger"
            >
              <EyeOff size={11} />
              Hide Footer Info
            </button>
          </div>
        </div>

        {/* Bottom Segment: Trust badges and copyrights */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[10px] text-gray-400 font-bold uppercase tracking-widest">
          
          {/* Trademark & Location */}
          <div className="normal-case font-bold text-gray-500">
            © {currentYear} AI Voice Interviewer Pro. All rights reserved. Hyderabad, India.
          </div>

          {/* Payment Merchant Trust badge */}
          <div className="flex flex-wrap items-center gap-4 bg-gray-50 px-4 py-2 rounded-xl border border-gray-200/50 normal-case text-gray-500 font-bold">
            <div className="flex items-center gap-1">
              <ShieldCheck size={14} className="text-emerald-500 shrink-0" />
              <span>PCI-DSS Secured Layer</span>
            </div>
            <div className="h-3 w-px bg-gray-300" />
            <div className="flex items-center gap-1 text-xs">
              <span className="text-indigo-600 font-black">Cashfree GATEWAY</span>
            </div>
            <div className="h-3 w-px bg-gray-300" />
            <a 
              href="mailto:yerlasumanth16@gmail.com" 
              className="flex items-center gap-1.5 hover:text-indigo-650 font-bold transition-colors"
            >
              <Mail size={12} className="text-gray-400" />
              <span>yerlasumanth16@gmail.com</span>
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
};
