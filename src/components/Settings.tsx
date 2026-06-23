import React, { useState, useEffect } from "react";
import { Save, Sliders, Mic, BrainCircuit, Loader2 } from "lucide-react";
import { auth, db } from "../firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { COMPANIES, ROLES } from "../constants";

interface SettingsProps {
  onBack: () => void;
}

export const Settings: React.FC<SettingsProps> = ({ onBack }) => {
  const [loading, setLoading] = useState(false);
  const [settings, setSettings] = useState({
    difficulty: "Medium",
    company: COMPANIES[0],
    role: ROLES[0],
    interviewType: "Technical",
    voiceSpeed: 1.0,
    voicePitch: 1.0,
    aiTone: "Strict",
    feedbackDepth: "Detailed"
  });

  useEffect(() => {
    const loadSettings = async () => {
      if (!auth.currentUser) return;
      try {
        const docRef = doc(db, "users", auth.currentUser.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists() && docSnap.data().settings) {
          setSettings(docSnap.data().settings);
        }
      } catch (error) {
        console.error("Error loading settings:", error);
      }
    };
    loadSettings();
  }, []);

  const handleSave = async () => {
    if (!auth.currentUser) return;
    setLoading(true);
    try {
      const docRef = doc(db, "users", auth.currentUser.uid);
      await setDoc(docRef, { settings }, { merge: true });
      alert("Settings saved successfully!");
    } catch (error) {
      console.error("Error saving settings:", error);
      alert("Failed to save settings.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8 animate-fade-in bg-white border border-gray-200 rounded-3xl mt-6 shadow-sm">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-gray-200 pb-6">
        <div>
          <h2 className="text-3xl font-black text-[#111827] tracking-tight">Settings & Customization</h2>
          <p className="text-[#374151] mt-1 font-bold text-sm">Configure your interview parameters, AI behavior, and professional guidelines.</p>
        </div>
        <button
          onClick={handleSave}
          disabled={loading}
          className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-xl font-black text-sm uppercase tracking-wider hover:bg-indigo-750 hover:scale-[1.02] active:scale-95 transition-all shadow-md shadow-indigo-650/20 disabled:opacity-50"
        >
          {loading ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
          Save Configuration
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Interview Preferences */}
        <section className="bg-white p-6 rounded-2xl border-2 border-gray-300 shadow-sm space-y-6">
          <h3 className="text-xl font-black text-[#111827] flex items-center gap-2">
            <Sliders className="text-indigo-600 font-extrabold" size={24} />
            Interview Preferences
          </h3>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-black text-[#111827] block">Default Target Company</label>
              <select
                value={settings.company}
                onChange={(e) => setSettings({ ...settings, company: e.target.value })}
                className="w-full p-3 bg-white border-2 border-gray-300 text-[#111827] font-extrabold rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none select-main-preference"
              >
                {COMPANIES.map(c => <option key={c} value={c} className="text-[#111827] font-extrabold bg-white">{c}</option>)}
              </select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-black text-[#111827] block">Default Target Role</label>
              <select
                value={settings.role}
                onChange={(e) => setSettings({ ...settings, role: e.target.value })}
                className="w-full p-3 bg-white border-2 border-gray-300 text-[#111827] font-extrabold rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none select-main-preference"
              >
                {ROLES.map(r => <option key={r} value={r} className="text-[#111827] font-extrabold bg-white">{r}</option>)}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-black text-[#111827] block">Difficulty Level</label>
              <select
                value={settings.difficulty}
                onChange={(e) => setSettings({ ...settings, difficulty: e.target.value })}
                className="w-full p-3 bg-white border-2 border-gray-300 text-[#111827] font-extrabold rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none select-main-preference"
              >
                <option value="Easy" className="text-[#111827] font-extrabold bg-white">Easy</option>
                <option value="Medium" className="text-[#111827] font-extrabold bg-white">Medium</option>
                <option value="Hard" className="text-[#111827] font-extrabold bg-white">Hard</option>
              </select>
            </div>
          </div>
        </section>

        {/* AI Behavior */}
        <section className="bg-white p-6 rounded-2xl border-2 border-gray-300 shadow-sm space-y-6">
          <h3 className="text-xl font-black text-[#111827] flex items-center gap-2">
            <BrainCircuit className="text-indigo-600 font-extrabold" size={24} />
            AI Study behavior & Tutor Tone
          </h3>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-black text-[#111827] block">Interviewer Evaluator Tone</label>
              <select
                value={settings.aiTone}
                onChange={(e) => setSettings({ ...settings, aiTone: e.target.value })}
                className="w-full p-3 bg-white border-2 border-gray-300 text-[#111827] font-extrabold rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none select-main-preference"
              >
                <option value="Friendly" className="text-[#111827] font-extrabold bg-white">Friendly & Encouraging</option>
                <option value="Strict" className="text-[#111827] font-extrabold bg-white">Strict & Professional</option>
                <option value="HR" className="text-[#111827] font-extrabold bg-white">HR / Behavioral Focus</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-black text-[#111827] block">Feedback Analysis Depth</label>
              <select
                value={settings.feedbackDepth}
                onChange={(e) => setSettings({ ...settings, feedbackDepth: e.target.value })}
                className="w-full p-3 bg-white border-2 border-gray-300 text-[#111827] font-extrabold rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none select-main-preference"
              >
                <option value="Brief" className="text-[#111827] font-extrabold bg-white">Brief Summary</option>
                <option value="Detailed" className="text-[#111827] font-extrabold bg-white">Detailed Analysis</option>
                <option value="Exhaustive" className="text-[#111827] font-extrabold bg-white">Exhaustive (Line-by-line)</option>
              </select>
            </div>
          </div>
        </section>

        {/* Voice Settings */}
        <section className="bg-white p-6 rounded-2xl border-2 border-gray-300 shadow-sm space-y-6 md:col-span-2">
          <h3 className="text-xl font-black text-[#111827] flex items-center gap-2">
            <Mic className="text-indigo-600 font-extrabold" size={24} />
            Speech & Voice Settings
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex justify-between">
                <label className="text-sm font-black text-[#111827]">Speech Speed Level</label>
                <span className="text-sm font-black text-indigo-700">{settings.voiceSpeed}x</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="2"
                step="0.1"
                value={settings.voiceSpeed}
                onChange={(e) => setSettings({ ...settings, voiceSpeed: parseFloat(e.target.value) })}
                className="w-full accent-indigo-600 cursor-pointer h-2 bg-gray-200 rounded-lg appearance-none"
              />
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between">
                <label className="text-sm font-black text-[#111827]">Voice Pitch Level</label>
                <span className="text-sm font-black text-indigo-700">{settings.voicePitch}</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="2"
                step="0.1"
                value={settings.voicePitch}
                onChange={(e) => setSettings({ ...settings, voicePitch: parseFloat(e.target.value) })}
                className="w-full accent-indigo-600 cursor-pointer h-2 bg-gray-200 rounded-lg appearance-none"
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
