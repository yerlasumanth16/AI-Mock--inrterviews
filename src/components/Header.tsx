import React, { useState } from "react";
import { LogOut, Bell, Settings, Flame, Trophy, Zap, Mic, MicOff } from "lucide-react";
import { logout } from "../firebase";

interface HeaderProps {
  user: any;
}

export const Header: React.FC<HeaderProps> = ({ user }) => {
  const [voiceOn, setVoiceOn] = useState(false);
  const initials = user?.name
    ? user.name.split(" ").map((n: string) => n[0]).join("").toUpperCase().slice(0, 2)
    : "SY";

  return (
    <header className="h-16 border-b border-[#1e293b]/60 bg-[#090d1a] flex items-center justify-between px-6 sticky top-0 z-50 select-none">
      {/* Brand & Logo - Exactly matching the premium branding in the reference */}
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-500 flex items-center justify-center shadow-lg shadow-indigo-500/10">
          <svg
            className="w-4.5 h-4.5 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength="360"
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
        </div>
        <h1 className="text-lg font-black tracking-tight text-white flex items-center gap-1">
          <span className="bg-gradient-to-r from-slate-100 to-white bg-clip-text text-transparent font-sans">InterviewIQ</span>
          <span className="text-xs bg-gradient-to-r from-pink-500 via-indigo-400 to-cyan-400 bg-clip-text font-black tracking-widest text-transparent uppercase ml-1">Pro</span>
        </h1>
      </div>

      {/* Info Pills & Profile - Matches image: Streak, XP, Rank, Voice Mode, Avatar */}
      <div className="flex items-center gap-4">
        {/* Streak Pill */}
        <div className="flex items-center gap-1.5 px-3 py-1 bg-[#1c1813] border border-amber-500/30 rounded-full text-amber-500 text-xs font-black glow-indicator-amber">
          <Flame size={12} className="fill-amber-500 text-amber-400 animate-pulse" />
          <span>12</span>
        </div>

        {/* XP Pill */}
        <div className="flex items-center gap-1.5 px-3 py-1 bg-[#141527] border border-indigo-500/30 rounded-full text-indigo-400 text-xs font-black glow-indicator-indigo">
          <Zap size={12} className="fill-indigo-500 text-indigo-400" />
          <span>2,450 XP</span>
        </div>

        {/* Rank Pill */}
        <div className="flex items-center gap-1.5 px-3 py-1 bg-[#0f1d19] border border-emerald-500/30 rounded-full text-emerald-400 text-xs font-black glow-indicator-emerald">
          <Trophy size={11} className="text-emerald-400 fill-emerald-500/20" />
          <span>#34</span>
        </div>

        {/* Voice Lab Status Toggle */}
        <button 
          onClick={() => setVoiceOn(!voiceOn)}
          className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors cursor-pointer text-xs font-semibold px-2"
        >
          {voiceOn ? (
            <>
              <Mic size={14} className="text-emerald-400 animate-pulse" />
              <span className="text-slate-300">Voice: <span className="text-emerald-400 font-bold">ON</span></span>
            </>
          ) : (
            <>
              <MicOff size={14} className="text-slate-500" />
              <span className="text-slate-400">Voice: <span className="text-slate-500 font-bold">OFF</span></span>
            </>
          )}
        </button>

        <div className="h-6 w-px bg-slate-800" />

        {/* Dynamic AVATAR matching SY with circular profile gradient */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-pink-500 via-purple-600 to-indigo-500 flex items-center justify-center font-black text-xs text-white uppercase tracking-wider shadow-md border border-white/10">
              {initials}
            </div>
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-[#090d1a] rounded-full" />
          </div>

          <button
            onClick={() => logout()}
            className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-xl transition-all cursor-pointer"
            title="Sign Out"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </header>
  );
};
