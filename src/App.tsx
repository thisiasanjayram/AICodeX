import React, { useState } from "react";
import CinematicPlayer from "./components/CinematicPlayer";
import InteractiveIDE from "./components/InteractiveIDE";
import { 
  Sparkles, 
  Tv, 
  Code, 
  Cpu, 
  ShieldCheck, 
  Monitor, 
  Info, 
  FileCode,
  Layers,
  ArrowRight
} from "lucide-react";

export default function App() {
  const [activeView, setActiveView] = useState<"cinematic" | "interactive">("cinematic");

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      
      {/* Decorative ambient background glows */}
      <div className="fixed top-0 left-1/4 w-[400px] h-[400px] rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none z-0" />
      <div className="fixed bottom-0 right-1/4 w-[450px] h-[450px] rounded-full bg-purple-500/5 blur-[120px] pointer-events-none z-0" />

      {/* Primary Dashboard Cockpit Header */}
      <header className="relative z-10 border-b border-slate-900 bg-slate-950/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Brand/Product Title */}
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-gradient-to-tr from-cyan-500 via-indigo-500 to-purple-600 rounded-2xl shadow-xl shadow-cyan-500/10">
              <Sparkles className="w-5 h-5 text-white animate-pulse" />
            </div>
            <div>
              <h1 className="text-xl font-display font-black tracking-tight text-white flex items-center gap-2">
                AI CODE ASSISTANT <span className="text-[10px] font-mono font-medium text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded-full border border-cyan-500/10 tracking-widest">PROVEO DEMO</span>
              </h1>
              <p className="text-xs text-slate-400">Futuristic Product Showcase &amp; Interactive AI Playground</p>
            </div>
          </div>

          {/* Quick Real-Time Status Rails */}
          <div className="flex flex-wrap items-center gap-3 text-[10px] font-mono text-slate-500">
            <div className="bg-slate-900/80 px-3 py-1.5 rounded-xl border border-slate-800 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>STABILITY: SECURE</span>
            </div>
            <div className="bg-slate-900/80 px-3 py-1.5 rounded-xl border border-slate-800 flex items-center gap-2">
              <Cpu className="w-3.5 h-3.5 text-purple-400" />
              <span>MODELS: VEO 3.1 &amp; FLASH</span>
            </div>
          </div>

        </div>
      </header>

      {/* Main Container Stage */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
        
        {/* Navigation & Experience Selector */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/30 p-3 rounded-2xl border border-slate-900">
          <div>
            <h2 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest pl-1">Toggle Experience Layer</h2>
            <p className="text-xs text-slate-500 mt-0.5">Choose between the animated cinematic storyboard ad and the interactive sandbox.</p>
          </div>

          <div className="flex gap-2.5">
            <button
              id="nav-cinematic-mode"
              onClick={() => setActiveView("cinematic")}
              className={`flex items-center gap-2.5 px-5 py-2.5 rounded-xl font-sans text-xs font-bold tracking-wide transition-all cursor-pointer ${
                activeView === "cinematic"
                  ? "bg-gradient-to-r from-cyan-600 to-indigo-600 text-white shadow-lg shadow-indigo-600/15 border border-cyan-500/20"
                  : "bg-slate-950 border border-slate-800 text-slate-400 hover:text-white"
              }`}
            >
              <Tv className="w-4 h-4" />
              <span>🎬 CINEMATIC STORYBOARD DEMO</span>
            </button>

            <button
              id="nav-interactive-mode"
              onClick={() => setActiveView("interactive")}
              className={`flex items-center gap-2.5 px-5 py-2.5 rounded-xl font-sans text-xs font-bold tracking-wide transition-all cursor-pointer ${
                activeView === "interactive"
                  ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-purple-600/15 border border-purple-500/20"
                  : "bg-slate-950 border border-slate-800 text-slate-400 hover:text-white"
              }`}
            >
              <Code className="w-4 h-4" />
              <span>💻 INTERACTIVE AI CODER PLAYGROUND</span>
            </button>
          </div>
        </div>

        {/* Dynamic Workspace Rendering */}
        <div className="transition-all duration-300">
          {activeView === "cinematic" ? <CinematicPlayer /> : <InteractiveIDE />}
        </div>

        {/* Feature Grid / Core Capabilities Deck */}
        <section className="mt-4">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="px-2.5 py-1 bg-indigo-950 text-indigo-400 border border-indigo-500/20 rounded-full text-[10px] font-mono tracking-widest uppercase">
              Core Architecture
            </span>
            <h3 className="text-xl font-display font-black text-white tracking-tight mt-2.5">
              PREMIUM COGNITIVE CODING SUITE
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Explore the futuristic engineering layers integrated directly into this application.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Feature 1 */}
            <div className="bg-slate-900/20 border border-slate-900 rounded-2xl p-5 hover:border-slate-800 transition-all flex flex-col gap-3">
              <div className="p-2 bg-cyan-950/40 border border-cyan-500/20 rounded-xl w-fit">
                <Tv className="w-5 h-5 text-cyan-400" />
              </div>
              <h4 className="text-sm font-bold text-white tracking-wide uppercase">Generative Storyboard</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">
                A fully responsive visual storyboard mimicking a Gemini Veo video output. Witness camera dollying, low-pass synthetic audio hums, real-time typing simulations, and glowing overlays.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-slate-900/20 border border-slate-900 rounded-2xl p-5 hover:border-slate-800 transition-all flex flex-col gap-3">
              <div className="p-2 bg-indigo-950/40 border border-indigo-500/20 rounded-xl w-fit">
                <Code className="w-5 h-5 text-indigo-400" />
              </div>
              <h4 className="text-sm font-bold text-white tracking-wide uppercase">Polyglot Compiler</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">
                Write a single algorithmic prompt and witness instant multi-language translation between Python, Java, C++, JavaScript, and semantic HTML/CSS web layout viewports in real time.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-slate-900/20 border border-slate-900 rounded-2xl p-5 hover:border-slate-800 transition-all flex flex-col gap-3">
              <div className="p-2 bg-purple-950/40 border border-purple-500/20 rounded-xl w-fit">
                <Cpu className="w-5 h-5 text-purple-400" />
              </div>
              <h4 className="text-sm font-bold text-white tracking-wide uppercase">IntelliSense Repair</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">
                Run an integrated buggy compiler segment. Observe clear descriptions of Python mutable default dictionary bugs or index comparison traps, then apply real-time hotpatches cleanly.
              </p>
            </div>

          </div>
        </section>

      </main>

      {/* App Footer */}
      <footer className="border-t border-slate-900 bg-slate-950/90 py-8 mt-12 relative z-10 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center gap-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="font-display font-black text-xs text-slate-300 uppercase tracking-widest">
              AI Code Assistant App Preview
            </span>
          </div>
          <p className="text-[11px] font-mono text-slate-600">
            Build with React, Express, Vite, Tailwind CSS v4 &amp; Gemini 3.5 Flash | © 2026 Developer Studio
          </p>
        </div>
      </footer>

    </div>
  );
}
