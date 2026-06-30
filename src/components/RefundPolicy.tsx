import React from "react";
import { ArrowLeft, RefreshCw, Calendar, AlertTriangle, ShieldCheck, Mail } from "lucide-react";
import { motion } from "motion/react";

interface RefundPolicyProps {
  onBack: () => void;
}

export const RefundPolicy: React.FC<RefundPolicyProps> = ({ onBack }) => {
  return (
    <div className="p-8 max-w-4xl mx-auto space-y-12">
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
          <RefreshCw size={24} />
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            Refund & Cancellation Policy
          </h2>
        </div>
        <p className="text-sm text-gray-500 leading-relaxed font-medium">
          We want to ensure a fair, transparent, and simple framework for subscription cancellations and refund claims. Please review our terms governing transaction cancellations below.
        </p>
      </div>

      {/* Quick Indicators Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm space-y-1">
          <p className="text-[10px] font-black uppercase text-gray-400 tracking-wider">Claim Window</p>
          <p className="text-xl font-bold text-gray-900">7 Calendar Days</p>
          <p className="text-[11px] text-gray-500">From the date of successful payment.</p>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm space-y-1">
          <p className="text-[10px] font-black uppercase text-gray-400 tracking-wider">Processing Window</p>
          <p className="text-xl font-bold text-gray-900">5–10 Business Days</p>
          <p className="text-[11px] text-gray-500">Credited to original source bank account.</p>
        </div>
        <div className="bg-indigo-50 p-5 rounded-3xl border border-indigo-150 space-y-1 text-indigo-950">
          <p className="text-[10px] font-black uppercase text-indigo-500 tracking-wider">Dispute Contact</p>
          <p className="text-sm font-extrabold text-indigo-900">yerlasumanth16@gmail.com</p>
          <p className="text-[11px] text-indigo-700 font-semibold">Direct executive escalation desk.</p>
        </div>
      </div>

      {/* Detailed Policy Text Container */}
      <div className="bg-white p-8 md:p-10 border border-gray-100 rounded-3xl shadow-sm space-y-8 text-xs text-gray-600 font-medium leading-relaxed">
        
        {/* Section 1 */}
        <section className="space-y-2">
          <h3 className="text-sm font-extrabold text-gray-900 uppercase tracking-wider flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" /> 1. Subscription Cancellation
          </h3>
          <p>
            You can cancel your InterviewIQ premium plan (Pro, Premium) at any time directly through the platform Settings panel. Upon cancellation, your premium voice access, advanced FAANG feedback algorithms, and coding compilers will remain active until the end of your current pre-paid billing cycle, after which your account will revert to the standard Free Tier. There are no additional cancellation fees or hidden retainers.
          </p>
        </section>

        {/* Section 2 */}
        <section className="space-y-2 pt-4 border-t border-gray-50">
          <h3 className="text-sm font-extrabold text-gray-900 uppercase tracking-wider flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" /> 2. Refund Eligibility & Criteria
          </h3>
          <p>
            Refund requests of INR-denominations are granted under the following qualifying conditions:
          </p>
          <ul className="list-disc pl-5 mt-2 space-y-1.5 text-gray-500">
            <li>
              **Technical Degradation**: You experienced critical system outages (e.g., failed AI voice responses, persistent compilations timeouts, API failures) continuously for over 48 hours precluding subscription usage, and our support team could not resolve it.
            </li>
            <li>
              **Duplicate Charges**: Multiple successful transactions occurred on your credit/debit card, UPI, or wallet within the same hour for the same subscription plan due to network handshake errors.
            </li>
            <li>
              **Accidental Purchase**: A premium tier was ordered by mistake, and Zero (0) AI mock interview minutes or codingCompiler rounds have been initiated since the billing event.
            </li>
          </ul>
        </section>

        {/* Section 3 */}
        <section className="space-y-2 pt-4 border-t border-gray-50">
          <h3 className="text-sm font-extrabold text-gray-900 uppercase tracking-wider flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" /> 3. Non-Refundable Scenarios
          </h3>
          <p>
            Refunds will not be approved under the following conditions:
          </p>
          <ul className="list-disc pl-5 mt-2 space-y-1.5 text-gray-500">
            <li>
              Any request submitted after 7 calendar days from the billing transaction.
            </li>
            <li>
              Subscription accounts that have already completed one (1) or more full AI mock voice interviews or received technical analysis reports for active rounds.
            </li>
            <li>
              User accounts that are suspended or permanently terminated due to violation of platform Terms & Conditions (including but not limited to premium credential sharing, system penetration, or malicious compiler exploits).
            </li>
            <li>
              Minor variations in AI scoring benchmarks, voice speech models, or job outcome performance.
            </li>
          </ul>
        </section>

        {/* Section 4 */}
        <section className="space-y-2 pt-4 border-t border-gray-50">
          <h3 className="text-sm font-extrabold text-gray-900 uppercase tracking-wider flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" /> 4. Duplicate Payment Resolution
          </h3>
          <p>
            If our merchant system shows double-billing for a single purchase, we will automatically reverse the second transaction. If you observe dual deductions in your bank statement, please wait 2-3 business hours for auto-reconciliation, or email yerlasumanth16@gmail.com alongside copies of payment receipts showing the Cashfree Transaction IDs. We will reverse duplicate payments immediately.
          </p>
        </section>

        {/* Section 5 */}
        <section className="space-y-2 pt-4 border-t border-gray-50">
          <h3 className="text-sm font-extrabold text-gray-900 uppercase tracking-wider flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" /> 5. Payment Gateway Dispute & Chargeback
          </h3>
          <p>
            We appreciate direct connection before raising dispute claims with your banking institution. Direct communication yields faster transaction reviews (typically 24 hours vs bank processes exceeding 30-45 calendar days). All chargebacks are investigated thoroughly alongside digital activity logs to prevent systematic billing fraud.
          </p>
        </section>

        {/* Section 6 */}
        <section className="space-y-2 pt-4 border-t border-gray-50 bg-indigo-50/15 p-4 rounded-2xl border border-indigo-100/30">
          <h3 className="text-sm font-extrabold text-indigo-950 uppercase tracking-wider flex items-center gap-2">
            <ShieldCheck size={16} className="text-indigo-650" /> Refund Disbursement Timelines
          </h3>
          <p className="mt-1 text-indigo-900/90 text-xs">
            Approved refunds are initialized instantly on the Cashfree Merchant dashboard. The actual payout processing window typically takes **5 to 10 working days** depending upon your target bank’s settlement loops. Payouts are refunded strictly to the exact card, netbanking, or UPI link used for source payment.
          </p>
        </section>

      </div>

      {/* Support escalation box */}
      <div className="bg-yellow-50/30 border border-yellow-100 p-6 rounded-3xl flex gap-3 text-xs leading-relaxed text-yellow-900">
        <AlertTriangle size={18} className="shrink-0 text-yellow-600" />
        <div>
          <p className="font-extrabold uppercase text-[10px] tracking-wide text-yellow-800">Direct Resolution Escapes</p>
          <p className="mt-1 font-medium">
            For rapid support concerning active transactions, please mention your exact Registered User ID, Transaction Reference, Date of Billing, and a description of your concern so our billing team can evaluate it immediately.
          </p>
        </div>
      </div>
    </div>
  );
};
