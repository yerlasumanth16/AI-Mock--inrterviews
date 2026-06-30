import React from "react";
import { 
  LayoutDashboard, 
  Play, 
  History, 
  BarChart3, 
  BookOpen, 
  Library, 
  Flame, 
  FileText, 
  Sparkles, 
  Compass, 
  Settings, 
  HelpCircle,
  Sparkle
} from "lucide-react";
import { cn } from "../lib/utils";

interface SidebarProps {
  activeItem: string;
  onNavigate: (view: string) => void;
  user?: any;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeItem, onNavigate, user }) => {
  const sections = [
    {
      title: "MAIN",
      items: [
        { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
        { id: "interview", label: "Start Interview", icon: Play },
        { id: "history", label: "My Sessions", icon: History, badge: "3" },
        { id: "analytics", label: "Analytics", icon: BarChart3 },
      ]
    },
    {
      title: "PREPARE",
      items: [
        { id: "concept-library", label: "Concept Library", icon: BookOpen },
        { id: "problems", label: "Problem Bank", icon: Library },
        { id: "practice", label: "Smart Practice", icon: Compass },
        { id: "daily-challenge", label: "Daily Challenge", icon: Flame },
        { id: "notes", label: "Advanced Notes", icon: FileText },
      ]
    },
    {
      title: "ADVANCED TOOLS",
      items: [
        { id: "ai-coach", label: "AI Study Coach", icon: Sparkles },
        { id: "roadmap", label: "Skill Roadmap", icon: Compass },
      ]
    }
  ];

  const bottomItems = [
    { id: "settings", label: "Settings", icon: Settings },
    { id: "help", label: "Help Center", icon: HelpCircle },
  ];

  return (
    <aside className="w-64 border-r border-[#374151] bg-[#111827] h-[calc(100vh-64px)] flex flex-col sticky top-16 z-40 select-none animate-fade-in" id="app-sidebar-panel">
      <div className="flex-1 py-5 px-4 space-y-6 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-800">
        {sections.map((section, idx) => (
          <div key={idx} className="space-y-2">
            <h4 className="px-3 text-[11px] font-black tracking-widest text-[#E5E7EB] uppercase font-sans">
              {section.title}
            </h4>
            <div className="space-y-1">
              {section.items.map((item) => {
                const isActive = activeItem === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      if (item.id === "interview") {
                        // Triggers the wizard directly or navigates to dash setup
                        onNavigate("dashboard");
                        setTimeout(() => {
                           const el = document.getElementById("interview-setup-section");
                           if (el) el.scrollIntoView({ behavior: "smooth" });
                        }, 100);
                      } else {
                        onNavigate(item.id);
                      }
                    }}
                    className={cn(
                      "w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-[13px] font-bold transition-all group relative cursor-pointer",
                      isActive
                        ? "bg-indigo-600 text-white border border-indigo-400 shadow-lg shadow-indigo-600/30"
                        : "text-[#E5E7EB] hover:bg-[#1f2937] hover:text-white"
                    )}
                  >
                    {/* Tiny neon bar indicator inside item */}
                    {isActive && (
                      <span className="absolute left-0 top-2 w-1.5 h-6 bg-white rounded-r-md" />
                    )}

                    <div className="flex items-center gap-3 pl-1">
                      <item.icon
                        size={16}
                        className={cn(
                          "transition-colors",
                          isActive ? "text-white" : "text-[#D1D5DB] group-hover:text-white"
                        )}
                      />
                      <span className="font-sans font-extrabold">{item.label}</span>
                    </div>

                    {item.badge && (
                      <span className={cn(
                        "text-[10px] px-2 py-0.5 rounded-full font-black tracking-normal leading-none shrink-0",
                        item.badge === "3"
                          ? "bg-rose-600 text-white border border-rose-400"
                          : "bg-indigo-500 text-white border border-indigo-400"
                      )}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Footer section matching image with Clean Upgrade/Badge */}
      <div className="p-4 border-t border-[#374151] bg-[#030712] space-y-2">
        {bottomItems.map((item) => {
          const isActive = activeItem === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-bold transition-all cursor-pointer",
                isActive
                  ? "bg-indigo-600 text-white border border-indigo-400"
                  : "text-[#E5E7EB] hover:bg-[#1f2937] hover:text-white"
              )}
            >
              <item.icon size={16} className={isActive ? "text-white" : "text-[#D1D5DB]"} />
              <span className="font-sans font-extrabold">{item.label}</span>
            </button>
          );
        })}
        
        {(!user?.isPremium) ? (
          <div className="mt-2 p-3.5 bg-[#111827] border border-indigo-500/30 rounded-2xl text-left">
            <p className="text-[10px] font-black uppercase text-indigo-400 tracking-widest font-sans">Premium Access</p>
            <p className="text-xs font-bold leading-tight mt-1 text-white font-sans">ARIA Neural & Code Sandbox</p>
            <button 
              onClick={() => onNavigate("upgrade")}
              className="w-full mt-2.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-[11px] font-black uppercase tracking-wider transition-all cursor-pointer shadow-md shadow-indigo-600/35"
            >
              Upgrade (₹59)
            </button>
          </div>
        ) : (
          <div className="mt-2 p-3.5 bg-[#121c17] border border-emerald-500/50 rounded-2xl text-left flex items-center gap-2">
            <Sparkle size={14} className="text-emerald-400 fill-emerald-500/20" />
            <div>
              <span className="text-[10px] uppercase font-black tracking-widest text-emerald-400 font-sans block">PRO MEMBER</span>
              <p className="text-[9px] text-[#E5E7EB] font-bold font-sans">Unlimited evaluations unlocked</p>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
