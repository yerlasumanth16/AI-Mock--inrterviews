import React, { useState } from "react";
import { Check, Shield, Zap, Star, Loader2, ArrowRight, ArrowLeft, HelpCircle } from "lucide-react";
import { motion } from "motion/react";
import { load } from "@cashfreepayments/cashfree-js";

interface UpgradeProps {
  user: any;
  onBack: () => void;
}

export const Upgrade: React.FC<UpgradeProps> = ({ user, onBack }) => {
  const [loadingPlan, setLoadingPlan] = useState<"premium_monthly" | "premium_yearly" | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubscribe = async (selectedPlanId: "premium_monthly" | "premium_yearly") => {
    setLoadingPlan(selectedPlanId);
    setError(null);

    try {
      // Create order session in INR with planId parameter to compute prices securely
      const response = await fetch("/api/payment/create-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customer_id: user.id,
          customer_name: user.name,
          customer_email: user.email,
          customer_phone: "9999999999", // Sandbox placeholder
          planId: selectedPlanId,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to initiate payment gateway");
      }

      // Initialize Cashfree SDK using production or sandbox mode
      const cashfree = await load({
        mode: data.environment === "PRODUCTION" ? "production" : "sandbox",
      });

      if (!cashfree) {
        throw new Error("Failed to load Cashfree payment module");
      }

      // Open Cashfree checkout iframe securely
      const checkoutOptions = {
        paymentSessionId: data.payment_session_id,
        redirectTarget: "_self",
      };

      cashfree.checkout(checkoutOptions);
    } catch (err: any) {
      console.error("Subscription gateway error:", err);
      setError(err.message || "An unexpected transaction error occurred. Please try again.");
      setLoadingPlan(null);
    }
  };

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-12">
      {/* Header element */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-indigo-600 transition-colors bg-white px-4 py-2 rounded-xl border border-gray-100 shadow-sm"
        >
          <ArrowLeft size={16} />
          Back to Dashboard
        </button>
        <div className="text-xs uppercase tracking-widest font-black text-indigo-650 bg-indigo-50 px-3 py-1 rounded-full">Pricing Plans</div>
      </div>

      {/* Head */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <h2 className="text-4xl font-black text-gray-950 tracking-tight sm:text-5xl">Select Your Prep Catalyst</h2>
        <p className="text-base text-gray-500">
          Land your dream recruitment call with advanced voice simulators, real-time code compilers, and fully comprehensive FAANG dashboard evaluations.
        </p>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-2xl text-center border border-red-100 max-w-md mx-auto text-sm font-semibold">
          {error}
        </div>
      )}

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Tier 1: Free */}
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col justify-between" id="upgrade-plan-free">
          <div>
            <div className="mb-6">
              <span className="text-[10px] font-black uppercase text-gray-400 bg-gray-100 px-2.5 py-1 rounded">Novice Level</span>
              <h3 className="text-xl font-extrabold text-gray-900 mt-3">Free Tier</h3>
              <p className="text-xs text-gray-400 mt-1 leading-normal">Perfect for exploring our voice AI diagnostics.</p>
            </div>

            <div className="flex items-baseline gap-1 mb-8">
              <span className="text-4xl font-black text-gray-900">₹0</span>
              <span className="text-gray-550 text-xs font-bold uppercase">/ lifetime</span>
            </div>

            <ul className="space-y-4 mb-8">
              {[
                "1 Free Interview Lifetime Limit",
                "Maximum 10 Minutes Duration",
                "Basic AI Analysis & Scores",
                "Limited Features & Single Device Only"
              ].map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-xs text-gray-655 font-medium">
                  <Check className="text-emerald-500 shrink-0" size={16} />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <button 
            disabled
            className="w-full py-3.5 bg-gray-50 text-gray-400 rounded-2xl font-bold text-sm cursor-not-allowed text-center border border-gray-100"
          >
            {user?.isPremium ? "Standard Candidate" : "Current Plan"}
          </button>
        </div>

        {/* Tier 2: Premium Monthly */}
        <motion.div 
          initial={{ y: 8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-indigo-600 text-white p-8 rounded-3xl shadow-2xl shadow-indigo-100 flex flex-col justify-between relative overflow-hidden"
          id="upgrade-plan-pro"
        >
          <div className="absolute top-0 right-0 bg-indigo-500 text-white px-4 py-1.5 rounded-bl-3xl font-black text-[10px] uppercase tracking-wider">
            Most Popular
          </div>

          <div>
            <div className="mb-6">
              <span className="text-[10px] font-black uppercase text-indigo-200 bg-indigo-500/40 px-2.5 py-1 rounded">Fully Unlocked</span>
              <h3 className="text-xl font-extrabold mt-3 flex items-center gap-1.5 text-white">
                Monthly Premium <Star className="fill-yellow-400 text-yellow-400" size={18} />
              </h3>
              <p className="text-xs text-indigo-100 mt-1 leading-normal">Full Premium Access on a flexible monthly subscription.</p>
            </div>

            <div className="flex items-baseline gap-1 mb-8">
              <span className="text-4xl font-black text-white">₹59</span>
              <span className="text-indigo-200 text-xs font-bold uppercase">/ month</span>
            </div>

            <ul className="space-y-3.5 mb-8">
              {[
                "Unlimited technical mock interviews",
                "Unlimited voice & system design rounds",
                "Full live interactive compiler sandbox",
                "Advanced AI recruiter granular evaluation",
                "Detailed resume score & profile reviews",
                "Continuous telemetry analytics charts",
                "Priority email support"
              ].map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-xs text-white">
                  <Check className="text-indigo-200 shrink-0" size={16} />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {user?.isPremium && (user?.planId === "premium_monthly" || user?.planId === "pro") ? (
            <button 
              disabled
              className="w-full py-3.5 bg-gradient-to-r from-amber-400 to-amber-500 text-white rounded-2xl font-bold text-sm cursor-not-allowed border border-amber-300 shadow-inner text-center"
            >
              Active Subscription ✨
            </button>
          ) : (
            <button 
              onClick={() => handleSubscribe("premium_monthly")}
              disabled={loadingPlan !== null}
              className="w-full py-3.5 bg-white text-indigo-600 rounded-2xl font-extrabold text-sm hover:bg-gray-50 transition-all shadow-lg flex items-center justify-center gap-2 disabled:opacity-75 cursor-pointer"
            >
              {loadingPlan === "premium_monthly" ? (
                <Loader2 className="animate-spin text-indigo-650" size={18} />
              ) : (
                <>
                  Upgrade to Monthly Premium <ArrowRight size={16} />
                </>
              )}
            </button>
          )}
        </motion.div>

        {/* Tier 3: Premium Yearly */}
        <div className="bg-gray-950 text-white p-8 rounded-3xl border border-gray-800 shadow-sm flex flex-col justify-between relative overflow-hidden" id="upgrade-plan-premium">
          <div className="absolute top-0 right-0 bg-emerald-650 text-white px-4 py-1.5 rounded-bl-3xl font-black text-[10px] uppercase tracking-wider">
            Best Value
          </div>

          <div>
            <div className="mb-6">
              <span className="text-[10px] font-black uppercase text-amber-300 bg-amber-950/40 px-2.5 py-1 rounded border border-amber-900/30">Save ~15%</span>
              <h3 className="text-xl font-extrabold mt-3 text-white">Yearly Premium</h3>
              <p className="text-xs text-gray-400 mt-1 leading-normal">Same exact Pro features, billed yearly for massive savings.</p>
            </div>

            <div className="flex items-baseline gap-1 mb-8">
              <span className="text-4xl font-black text-white">₹659</span>
              <span className="text-gray-400 text-xs font-bold uppercase">/ year</span>
            </div>

            <ul className="space-y-3.5 mb-8">
              {[
                "Unlimited technical mock interviews",
                "Unlimited voice & system design rounds",
                "Full live interactive compiler sandbox",
                "Advanced AI recruiter granular evaluation",
                "Detailed resume score & profile reviews",
                "Continuous telemetry analytics charts",
                "Priority email support"
              ].map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-xs text-gray-300">
                  <Check className="text-amber-400 shrink-0" size={16} />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {user?.isPremium && (user?.planId === "premium_yearly" || user?.planId === "premium") ? (
            <button 
              disabled
              className="w-full py-3.5 bg-gradient-to-r from-amber-400 to-amber-500 text-white rounded-2xl font-bold text-sm cursor-not-allowed border border-amber-300 shadow-inner text-center"
            >
              Active Premium Agent ✨
            </button>
          ) : (
            <button 
              onClick={() => handleSubscribe("premium_yearly")}
              disabled={loadingPlan !== null}
              className="w-full py-3.5 bg-gray-900 text-amber-400 rounded-2xl font-extrabold text-sm hover:bg-gray-800 border border-gray-800 hover:border-amber-400/50 transition-all flex items-center justify-center gap-2 disabled:opacity-75 cursor-pointer"
            >
              {loadingPlan === "premium_yearly" ? (
                <Loader2 className="animate-spin text-amber-400" size={18} />
              ) : (
                <>
                  Go Yearly & Save <ArrowRight size={16} />
                </>
              )}
            </button>
          )}
        </div>

      </div>

      {/* Feature Compare Matrix */}
      <div className="bg-gray-50 border border-gray-150 rounded-3xl p-6 overflow-x-auto text-[11px] font-bold text-gray-600">
        <h4 className="text-xs font-black text-gray-950 uppercase tracking-widest mb-4">Detailed Plan Comparison</h4>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-200 text-gray-400 uppercase tracking-wide">
              <th className="pb-3 text-left w-1/3">Capabilities & Limits</th>
              <th className="pb-3 px-4">Free Plan</th>
              <th className="pb-3 px-4">Monthly Premium (₹59/mo)</th>
              <th className="pb-3 px-4">Yearly Premium (₹659/yr)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-150">
            <tr>
              <td className="py-2.5 text-gray-900 leading-none">Interviews Limit</td>
              <td className="py-2.5 px-4 text-gray-500">1 free interview lifetime</td>
              <td className="py-2.5 px-4 text-indigo-650">Unlimited</td>
              <td className="py-2.5 px-4 text-amber-600">Unlimited</td>
            </tr>
            <tr>
              <td className="py-2.5 text-gray-900 leading-none">Audio Session Limit</td>
              <td className="py-2.5 px-4 text-gray-550">Max 10 minutes</td>
              <td className="py-2.5 px-4 text-indigo-650">No limits (Full length)</td>
              <td className="py-2.5 px-4 text-amber-600">No limits (Full length)</td>
            </tr>
            <tr>
              <td className="py-2.5 text-gray-900 leading-none">Voices Quality & Models</td>
              <td className="py-2.5 px-4 text-gray-500">Standard Voice</td>
              <td className="py-2.5 px-4 text-indigo-650">Neural HD Voice</td>
              <td className="py-2.5 px-4 text-amber-600">Neural HD Voice</td>
            </tr>
            <tr>
              <td className="py-2.5 text-gray-900 leading-none">Interactive Coding Sandbox</td>
              <td className="py-2.5 px-4 text-gray-400">Not-Included</td>
              <td className="py-2.5 px-4 text-indigo-650">Standard Sandbox</td>
              <td className="py-2.5 px-4 text-amber-600">Standard Sandbox</td>
            </tr>
            <tr>
              <td className="py-2.5 text-gray-900 leading-none">Recruiter Analysis Diagnostics</td>
              <td className="py-2.5 px-4 text-gray-550">Basic Scores</td>
              <td className="py-2.5 px-4 text-indigo-650">Detailed Reports</td>
              <td className="py-2.5 px-4 text-amber-600">Detailed Reports</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="text-center text-xs text-slate-400 flex items-center justify-center gap-2 font-semibold">
        <Shield size={16} className="text-emerald-500" />
        Fully verified secure transaction layer powered by Cashfree (PCI-DSS Compliant, 256-Bit SSL protection link).
      </div>
    </div>
  );
};
