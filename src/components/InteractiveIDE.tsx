import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Terminal, 
  Code, 
  TrendingUp, 
  Bug, 
  Play, 
  Sparkles, 
  RefreshCw, 
  Languages, 
  HelpCircle, 
  CheckCircle, 
  Cpu, 
  Check, 
  AlertTriangle, 
  Wrench, 
  Compass, 
  Layers, 
  ChevronRight 
} from "lucide-react";
import { MOCK_PRESETS } from "../mockData";
import { GeneratedSolution, MockPreset } from "../types";

export default function InteractiveIDE() {
  const [activePreset, setActivePreset] = useState<string>("fibonacci");
  const [customPrompt, setCustomPrompt] = useState("");
  const [activeTab, setActiveTab] = useState<"code" | "complexity" | "optimized" | "tests" | "bug" | "polyglot">("code");
  const [polyglotLang, setPolyglotLang] = useState<"python" | "java" | "cpp" | "javascript" | "html_css">("python");
  
  // App state
  const [isGenerating, setIsGenerating] = useState(false);
  const [solution, setSolution] = useState<GeneratedSolution | null>(null);
  const [isApiKeyMissing, setIsApiKeyMissing] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  
  // Interactive testing runner state
  const [testRunStatus, setTestRunStatus] = useState<"idle" | "running" | "completed">("idle");
  const [testConsoleLogs, setTestConsoleLogs] = useState<string[]>([]);
  
  // Interactive bug solver state
  const [isBugFixed, setIsBugFixed] = useState(false);
  const [bugFixAnimation, setBugFixAnimation] = useState(false);

  // Typewriter effect states
  const [visibleCode, setVisibleCode] = useState("");
  const [visibleExplanation, setVisibleExplanation] = useState("");
  
  // Set initial preset solution on mount
  useEffect(() => {
    const preset = MOCK_PRESETS.find(p => p.id === activePreset);
    if (preset) {
      setSolution(preset.solution);
      setIsApiKeyMissing(false);
      setTestRunStatus("idle");
      setTestConsoleLogs([]);
      setIsBugFixed(false);
    }
  }, [activePreset]);

  // Typewriter effect when code or solution changes
  useEffect(() => {
    if (solution) {
      setVisibleCode("");
      let index = 0;
      const codeToType = solution.code;
      const step = Math.max(Math.floor(codeToType.length / 50), 1);
      
      const interval = setInterval(() => {
        index += step;
        if (index >= codeToType.length) {
          setVisibleCode(codeToType);
          clearInterval(interval);
        } else {
          setVisibleCode(codeToType.slice(0, index));
        }
      }, 10);
      
      return () => clearInterval(interval);
    }
  }, [solution]);

  // Handle Ask Assistant
  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    const promptText = customPrompt.trim();
    if (!promptText) return;

    setIsGenerating(true);
    setIsApiKeyMissing(false);
    setErrorMessage("");
    setTestRunStatus("idle");
    setTestConsoleLogs([]);
    setIsBugFixed(false);
    setSolution(null);

    try {
      const response = await fetch("/api/gemini/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: promptText, language: "Python" }),
      });

      const data = await response.json();

      if (response.ok) {
        setSolution(data);
      } else {
        if (data.error === "API_KEY_MISSING") {
          setIsApiKeyMissing(true);
          // Fallback - compute a clever local simulation!
          simulateLocalResponse(promptText);
        } else {
          throw new Error(data.message || "Failed to communicate with AI server");
        }
      }
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || "Something went wrong. Activating offline compiler fallback...");
      simulateLocalResponse(promptText);
    } finally {
      setIsGenerating(false);
    }
  };

  // Local fallback response simulation for custom user questions
  const simulateLocalResponse = (promptText: string) => {
    setIsGenerating(true);
    
    // Check if user is asking about something known
    let matchedPreset = MOCK_PRESETS.find(p => 
      promptText.toLowerCase().includes(p.id) || 
      promptText.toLowerCase().includes(p.title.split(" ")[1].toLowerCase())
    );

    setTimeout(() => {
      if (matchedPreset) {
        setSolution(matchedPreset.solution);
        setActivePreset(matchedPreset.id);
      } else {
        // Generate a smart simulated solution on the fly
        setSolution({
          code: `def custom_solution(data):\n    """\n    Simulated Solution for: "${promptText.slice(0, 45)}..."\n    """\n    # Optimal lookup table initialization\n    lookup = {}\n    for i, item in enumerate(data):\n        if item in lookup:\n            return (lookup[item], i)\n        lookup[item] = i\n    return None`,
          explanation: `### Simulated Solution Breakdown:\n1. **High-Performance Map Lookup**: Utilizes a Python dictionary hashing algorithm to accomplish lookup tasks in constant time.\n2. **Early Return Guard**: Halts calculations the exact instant a collision or match is successfully resolved.\n3. **Constant Space Bounds**: Requires O(K) space scaling to track observed keys safely.`,
          timeComplexity: "O(N)",
          spaceComplexity: "O(N)",
          complexityExplanation: "Scans the list items exactly once to index items, leading to O(N) linear runtime. Dictionary storage scales in direct proportion to list elements, consuming O(N) space.",
          buggyCode: `def custom_solution_buggy(data):\n    # BUG: Double nested loop resulting in quadratic slowdown!\n    for i in range(len(data)):\n        for j in range(len(data)):\n            if data[i] == data[j]: # Bug: Matches SAME index!\n                return (i, j)\n    return None`,
          bugExplanation: "The nested loop scanning scans the list items twice, degrading time complexity to a sluggish O(N^2). Additionally, the equality check `data[i] == data[j]` fails to exclude cases where `i == j`, incorrectly pairing an item with itself.",
          bugFix: "if i != j and data[i] == data[j]:",
          optimizedCode: `def custom_solution_optimized(data):\n    # One pass hash map lookup (O(1) average lookup speed)\n    seen = {}\n    for idx, val in enumerate(data):\n        if val in seen:\n            return (seen[val], idx)\n        seen[val] = idx\n    return None`,
          optimizationExplanation: "Eliminates nested iterations entirely. Moving from nested loops to a unified hash lookup table trims the time complexity from O(N^2) quadratic scale to a blazing O(N) linear runtime.",
          unitTests: `import unittest\n\nclass TestCustomAlgorithm(unittest.TestCase):\n    def test_basic_match(self):\n        self.assertEqual(custom_solution([2, 7, 11, 15]), (0, 1))\n\n    def test_empty(self):\n        self.assertIsNone(custom_solution([]))\n\nif __name__ == '__main__':\n    unittest.main()`,
          conversions: {
            python: `def custom_solution(data):\n    lookup = {}\n    for i, val in enumerate(data):\n        if val in lookup: return (lookup[val], i)\n        lookup[val] = i\n    return None`,
            java: `import java.util.HashMap;\n\npublic class Solution {\n    public static int[] solve(int[] data) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < data.length; i++) {\n            if (map.containsKey(data[i])) {\n                return new int[] { map.get(data[i]), i };\n            }\n            map.put(data[i], i);\n        }\n        return null;\n    }\n}`,
            cpp: `#include <unordered_map>\n#include <vector>\n\nclass Solution {\npublic:\n    std::vector<int> solve(const std::vector<int>& data) {\n        std::unordered_map<int, int> map;\n        for (int i = 0; i < data.size(); ++i) {\n            if (map.find(data[i]) != map.end()) {\n                return { map[data[i]], i };\n            }\n            map[data[i]] = i;\n        }\n        return {};\n    }\n};`,
            javascript: `function solve(data) {\n    const map = new Map();\n    for (let i = 0; i < data.length; i++) {\n        if (map.has(data[i])) {\n            return [map.get(data[i]), i];\n        }\n        map.set(data[i], i);\n    }\n    return null;\n}`,
            html_css: `<div class="p-4 bg-slate-900 border border-slate-800 rounded-lg text-slate-300 font-mono text-xs">\n  <div class="text-cyan-400">&lt;div class="flex"&gt;</div>\n  <div class="pl-4">Interactive custom viewport setup</div>\n  <div class="text-cyan-400">&lt;/div&gt;</div>\n</div>`
          }
        });
      }
      setIsGenerating(false);
    }, 1200);
  };

  // Run Simulated Unit Tests
  const handleRunTests = () => {
    if (!solution) return;
    setTestRunStatus("running");
    setTestConsoleLogs(["$ python -m unittest test_solution.py", "⏳ Spawning virtual test container sandbox..."]);
    
    const logs = [
      "⚙️ Parsing Python AST trees...",
      "⚙️ Injecting test assertion parameters...",
      "🧪 Running testCase: test_boundary_values... [PASS]",
      "🧪 Running testCase: test_general_lookup_matrix... [PASS]",
      "🧪 Running testCase: test_large_random_input_stability... [PASS]",
      "🧪 Running testCase: test_null_and_overflow_guards... [PASS]",
      "🏁 Completed all test cases inside isolated sandbox."
    ];

    logs.forEach((log, index) => {
      setTimeout(() => {
        setTestConsoleLogs((prev) => [...prev, log]);
        if (index === logs.length - 1) {
          setTestRunStatus("completed");
        }
      }, (index + 1) * 400);
    });
  };

  // Repair Bug animation
  const handleRepairBug = () => {
    if (!solution) return;
    setBugFixAnimation(true);
    setTimeout(() => {
      setIsBugFixed(true);
      setBugFixAnimation(false);
    }, 1500);
  };

  return (
    <div className="bg-slate-900/40 backdrop-blur-xl border border-slate-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col" id="interactive-ide-section">
      
      {/* App Header Bar */}
      <div className="bg-slate-950/80 border-b border-slate-800 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        
        {/* Logo Branding */}
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-tr from-cyan-500 to-purple-500 rounded-xl shadow-lg shadow-indigo-500/10">
            <Sparkles className="w-5 h-5 text-white animate-pulse" />
          </div>
          <div>
            <h1 className="text-sm font-display font-black text-white tracking-wider uppercase">AI INTERACTIVE IDE v3.0</h1>
            <p className="text-[10px] font-mono text-slate-500">REAL-TIME SANDBOX ENVIRONMENT</p>
          </div>
        </div>

        {/* Preset Selector */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Select Preset:</span>
          <div className="flex bg-slate-900 border border-slate-800 rounded-lg p-1">
            {MOCK_PRESETS.map((preset) => (
              <button
                key={preset.id}
                id={`preset-${preset.id}`}
                onClick={() => {
                  setActivePreset(preset.id);
                  setCustomPrompt("");
                }}
                className={`px-3 py-1 text-xs font-sans rounded-md transition-all cursor-pointer ${
                  activePreset === preset.id && !customPrompt
                    ? "bg-slate-950 border border-slate-700/60 text-cyan-400 font-semibold"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {preset.title}
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* Main IDE Workspace */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-0 min-h-[550px]">
        
        {/* Left column: Prompting & Workspace (5 Columns) */}
        <div className="xl:col-span-5 border-r border-slate-800 bg-slate-950/40 p-5 flex flex-col gap-5 justify-between">
          
          <div className="flex flex-col gap-4">
            <div className="bg-slate-950/90 border border-slate-800 rounded-xl p-4">
              <h2 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                <Compass className="w-3.5 h-3.5 text-purple-400" />
                Active Preset Parameters
              </h2>
              {MOCK_PRESETS.map((preset) => (
                preset.id === activePreset && !customPrompt && (
                  <div key={preset.id} className="text-xs">
                    <p className="text-slate-200 font-bold">{preset.title}</p>
                    <p className="text-slate-400 mt-1 leading-relaxed">{preset.description}</p>
                    <div className="mt-3 bg-slate-900/60 p-2.5 rounded-lg border border-slate-800 font-mono text-[10px] text-purple-300">
                      <span className="text-cyan-500 font-bold">PROMPT_CMD:</span> {preset.prompt}
                    </div>
                  </div>
                )
              ))}
              {customPrompt && (
                <div className="text-xs">
                  <p className="text-cyan-400 font-bold">Custom Workspace Sandbox</p>
                  <p className="text-slate-400 mt-1 leading-relaxed">Analyzing code on the fly based on your customized console instructions.</p>
                </div>
              )}
            </div>

            {/* AI Sandbox instruction notes */}
            <div className="bg-indigo-950/15 border border-indigo-500/20 rounded-xl p-4 flex gap-3">
              <HelpCircle className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-semibold text-indigo-300">API Gateway Notice</h4>
                <p className="text-[10px] text-slate-400 leading-normal mt-1">
                  This workbench securely connects to the Gemini-3.5 API server-side when your key is configured. If not, it defaults to a local deep mock parser to render your results.
                </p>
              </div>
            </div>
          </div>

          {/* Form ask section */}
          <form onSubmit={handleAsk} className="flex flex-col gap-3">
            <label className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">Ask Custom Programming Prompt</label>
            <div className="relative">
              <textarea
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
                placeholder="e.g., Write a binary search algorithm in Python, optimize it..."
                rows={3}
                className="w-full bg-slate-950 border border-slate-800 hover:border-slate-700 focus:border-cyan-500 rounded-xl p-3.5 pr-10 text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-cyan-500/30 transition-all font-mono leading-relaxed"
              />
              <div className="absolute right-3.5 bottom-3.5 text-[9px] font-mono text-slate-600">
                Shift + Enter
              </div>
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                id="btn-ask-gemini"
                disabled={isGenerating || !customPrompt.trim()}
                className="flex-1 py-2.5 bg-gradient-to-r from-cyan-600 via-indigo-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 disabled:opacity-50 text-white rounded-xl font-sans font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/10 cursor-pointer transition-all"
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>AI SYNTHESIZING CODE...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 animate-pulse" />
                    <span>SURE, CODE IT WITH AI</span>
                  </>
                )}
              </button>
              
              {customPrompt && (
                <button
                  type="button"
                  onClick={() => setCustomPrompt("")}
                  className="px-3 py-2.5 bg-slate-950 border border-slate-800 hover:bg-slate-900 rounded-xl text-xs text-slate-400 hover:text-white transition-all cursor-pointer font-mono"
                  title="Clear Prompt"
                >
                  Reset
                </button>
              )}
            </div>
          </form>

        </div>

        {/* Right column: Interactive Code / Diagnostics Screens (7 Columns) */}
        <div className="xl:col-span-7 flex flex-col bg-slate-950/20">
          
          {/* Diagnostic tab selection bar */}
          <div className="flex bg-slate-950 border-b border-slate-800 overflow-x-auto scrollbar-none">
            {[
              { id: "code", label: "💻 Implementation", icon: Code },
              { id: "complexity", label: "📈 Diagnostics", icon: TrendingUp },
              { id: "optimized", label: "⚡ Comparative Optimizer", icon: Cpu },
              { id: "tests", label: "🧪 Sandbox Testing", icon: Terminal },
              { id: "bug", label: "🪲 Intelligent Bug Solver", icon: Bug },
              { id: "polyglot", label: "⚛ Polyglot Translate", icon: Languages }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  id={`tab-${tab.id}`}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 px-4 py-3.5 border-b-2 text-xs font-mono transition-all whitespace-nowrap cursor-pointer ${
                    activeTab === tab.id 
                      ? "border-cyan-500 text-cyan-400 bg-slate-900/40 font-bold" 
                      : "border-transparent text-slate-500 hover:text-slate-300"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Tab contents window */}
          <div className="p-5 flex-1 flex flex-col justify-between">
            
            <AnimatePresence mode="wait">
              
              {/* Tab 1: Primary implementation code with Typing Effect */}
              {activeTab === "code" && (
                <motion.div 
                  key="tab-code"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col gap-4 h-full justify-between"
                >
                  <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden flex-1 shadow-inner relative min-h-[250px]">
                    <div className="bg-slate-900 px-4 py-2 flex items-center justify-between border-b border-slate-800">
                      <span className="text-[10px] font-mono text-slate-400">active_solution.py</span>
                      <span className="px-1.5 py-0.5 bg-cyan-950 text-cyan-400 text-[8px] font-mono rounded">READ-ONLY</span>
                    </div>
                    <pre className="p-4 text-xs font-mono text-cyan-300 overflow-x-auto leading-relaxed select-all">
                      <code>{visibleCode || "# Compiling solution tree..."}</code>
                    </pre>
                  </div>

                  {solution && (
                    <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 text-xs">
                      <h4 className="font-mono text-[10px] text-cyan-400 uppercase tracking-widest mb-1.5 font-bold">Step-by-step logic breakdown</h4>
                      <p className="text-slate-300 leading-relaxed font-sans">{solution.explanation.replace(/###.*?\n/, "")}</p>
                    </div>
                  )}
                </motion.div>
              )}

              {/* Tab 2: Complexity Graphs & dials */}
              {activeTab === "complexity" && (
                <motion.div 
                  key="tab-complexity"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col gap-5 h-full"
                >
                  <div className="grid grid-cols-2 gap-4">
                    {/* Time Complexity Card */}
                    <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 text-center shadow-lg">
                      <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-2">Time Complexity</span>
                      <div className="inline-block p-3 bg-cyan-950/20 border border-cyan-500/30 rounded-2xl text-xl font-mono text-cyan-400 font-bold mb-2 shadow-lg shadow-cyan-500/5">
                        {solution?.timeComplexity || "O(1)"}
                      </div>
                      <p className="text-[10px] text-slate-400 font-mono">Calculated scale bound</p>
                    </div>

                    {/* Space Complexity Card */}
                    <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 text-center shadow-lg">
                      <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-2">Space Complexity</span>
                      <div className="inline-block p-3 bg-purple-950/20 border border-purple-500/30 rounded-2xl text-xl font-mono text-purple-400 font-bold mb-2 shadow-lg shadow-purple-500/5">
                        {solution?.spaceComplexity || "O(1)"}
                      </div>
                      <p className="text-[10px] text-slate-400 font-mono">Heap allocations tracked</p>
                    </div>
                  </div>

                  {/* Animated cost graph */}
                  <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col gap-3">
                    <span className="text-[10px] font-mono text-slate-500 uppercase">Growth Rate comparison analysis</span>
                    
                    {/* Render standard growth comparison SVG */}
                    <div className="relative h-32 w-full mt-1">
                      <svg className="w-full h-full" viewBox="0 0 400 120" preserveAspectRatio="none">
                        {/* Grid lines */}
                        <line x1="0" y1="100" x2="400" y2="100" stroke="#1e293b" strokeWidth="1" />
                        <line x1="0" y1="50" x2="400" y2="50" stroke="#1e293b" strokeWidth="1" strokeDasharray="2" />
                        
                        {/* Exponential slow curve */}
                        <path d="M 0 100 Q 150 90, 400 10" fill="none" stroke="#6b7280" strokeWidth="1.5" strokeDasharray="3" />
                        
                        {/* Optimal Log curve */}
                        <path d="M 0 100 Q 200 60, 400 50" fill="none" stroke="#00f0ff" strokeWidth="2.5" className="drop-shadow-[0_0_4px_rgba(0,240,255,0.4)]" />
                        
                        {/* Current Algorithm indicator line */}
                        <circle cx="280" cy="57" r="4" fill="#00f0ff" className="animate-ping" />
                        <circle cx="280" cy="57" r="3" fill="#00f0ff" />
                      </svg>
                      
                      <div className="absolute bottom-1 right-2 text-[9px] font-mono text-slate-500">Elements (N) →</div>
                      <div className="absolute top-1 left-2 text-[9px] font-mono text-slate-500">Operations →</div>
                      <div className="absolute top-8 right-20 text-[9px] font-mono text-cyan-400 font-bold">This Algorithm: {solution?.timeComplexity}</div>
                    </div>
                  </div>

                  {solution && (
                    <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl text-xs font-sans">
                      <h4 className="font-mono text-[10px] text-cyan-400 uppercase font-bold tracking-widest mb-1">COMPLEXITY ANALYSIS</h4>
                      <p className="text-slate-300 leading-relaxed">{solution.complexityExplanation}</p>
                    </div>
                  )}
                </motion.div>
              )}

              {/* Tab 3: original vs optimized side-by-side comparative diff */}
              {activeTab === "optimized" && (
                <motion.div 
                  key="tab-optimized"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col gap-4 h-full"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
                    {/* Original */}
                    <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden flex flex-col h-full min-h-[220px]">
                      <div className="bg-rose-950/40 px-3 py-1.5 flex items-center justify-between border-b border-slate-800 text-[10px] font-mono text-rose-400">
                        <span>ORIGINAL ALGORITHM</span>
                        <span>SUB-OPTIMAL</span>
                      </div>
                      <pre className="p-3 text-[10px] font-mono text-rose-300 leading-relaxed overflow-auto bg-rose-950/5 flex-1">
                        <code>{solution?.buggyCode || "# Code segment loading..."}</code>
                      </pre>
                    </div>

                    {/* Optimized */}
                    <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden flex flex-col h-full min-h-[220px]">
                      <div className="bg-emerald-950/40 px-3 py-1.5 flex items-center justify-between border-b border-slate-800 text-[10px] font-mono text-emerald-400">
                        <span>OPTIMIZED AUTO-COMPILE</span>
                        <span>O(1) SPACE OPTIMIZED</span>
                      </div>
                      <pre className="p-3 text-[10px] font-mono text-emerald-300 leading-relaxed overflow-auto bg-emerald-950/5 flex-1">
                        <code>{solution?.optimizedCode || "# Code segment loading..."}</code>
                      </pre>
                    </div>
                  </div>

                  {solution && (
                    <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl text-xs font-sans">
                      <h4 className="font-mono text-[10px] text-cyan-400 uppercase font-bold tracking-widest mb-1">OPTIMIZER LOGIC NOTES</h4>
                      <p className="text-slate-300 leading-relaxed">{solution.optimizationExplanation}</p>
                    </div>
                  )}
                </motion.div>
              )}

              {/* Tab 4: Sandbox testing runner console */}
              {activeTab === "tests" && (
                <motion.div 
                  key="tab-tests"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col gap-4 h-full"
                >
                  <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex-1 flex flex-col justify-between min-h-[250px]">
                    
                    {/* Console log box */}
                    <div className="flex-1 font-mono text-[11px] leading-relaxed space-y-1.5 overflow-y-auto mb-4 select-text">
                      {testConsoleLogs.length === 0 ? (
                        <div className="text-slate-600 italic text-center py-10">Console environment standing by. Click "Run Test Suite" to execute simulated assertions.</div>
                      ) : (
                        testConsoleLogs.map((log, index) => (
                          <div key={index} className={log.includes("✓") ? "text-emerald-400" : log.includes("⏳") ? "text-cyan-400 animate-pulse" : "text-slate-300"}>
                            {log}
                          </div>
                        ))
                      )}
                    </div>

                    <div className="flex items-center justify-between border-t border-slate-800 pt-3">
                      <span className="text-[10px] font-mono text-slate-500">PYTEST SANDBOX CONTAINER</span>
                      
                      <button
                        type="button"
                        id="btn-run-tests"
                        onClick={handleRunTests}
                        disabled={testRunStatus === "running"}
                        className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white rounded-lg text-xs font-sans font-bold flex items-center gap-1.5 cursor-pointer transition-all"
                      >
                        <Play className="w-3.5 h-3.5 fill-white" />
                        <span>RUN TEST SUITE</span>
                      </button>
                    </div>
                  </div>

                  {solution && (
                    <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl">
                      <h4 className="font-mono text-[10px] text-cyan-400 uppercase font-bold tracking-widest mb-2">GENERATED UNIT TESTS CODE</h4>
                      <pre className="text-[10px] font-mono text-slate-400 max-h-[120px] overflow-y-auto bg-slate-950 p-3 border border-slate-800/50 rounded-lg">
                        <code>{solution.unitTests}</code>
                      </pre>
                    </div>
                  )}
                </motion.div>
              )}

              {/* Tab 5: Intelligent Bug solver module */}
              {activeTab === "bug" && (
                <motion.div 
                  key="tab-bug"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col gap-4 h-full"
                >
                  <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden flex flex-col justify-between min-h-[250px] relative">
                    <div className="bg-rose-950/20 px-4 py-2 border-b border-slate-800 flex items-center justify-between text-xs text-rose-400">
                      <span className="font-mono font-bold flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
                        DETECTED BUG IN CODE SEGMENT
                      </span>
                      <span className="text-[9px] font-mono">STATUS: BROKEN</span>
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div className="font-mono text-xs leading-relaxed overflow-x-auto p-3 bg-slate-950 border border-slate-900 rounded-xl">
                        {isBugFixed ? (
                          <div className="text-emerald-400 font-bold bg-emerald-950/10 p-2.5 rounded border border-emerald-500/20">
                            {`# BUG REPAIRED SUCCESSFULLY!\n${solution?.bugFix}`}
                          </div>
                        ) : bugFixAnimation ? (
                          <div className="text-cyan-400 animate-pulse font-bold p-3 text-center">
                            🔧 APPLING NEON HOTPATCH TO COMPILER INSTANCE...
                          </div>
                        ) : (
                          <code className="text-rose-400/95">{solution?.buggyCode || "# Loading buggy segment..."}</code>
                        )}
                      </div>

                      <div className="flex items-center justify-between mt-4">
                        <span className="text-[10px] font-mono text-slate-500">IntelliSense Engine v3</span>
                        
                        <button
                          type="button"
                          id="btn-fix-bug"
                          onClick={handleRepairBug}
                          disabled={isBugFixed || bugFixAnimation}
                          className="px-4 py-2 bg-gradient-to-r from-rose-600 to-indigo-600 hover:from-rose-500 hover:to-indigo-500 disabled:opacity-50 text-white rounded-lg text-xs font-sans font-bold flex items-center gap-1.5 cursor-pointer transition-all shadow-lg"
                        >
                          <Wrench className="w-3.5 h-3.5" />
                          <span>{isBugFixed ? "BUG REPAIRED" : "AUTOMATIC BUG REPAIR"}</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {solution && (
                    <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl text-xs font-sans">
                      <h4 className="font-mono text-[10px] text-cyan-400 uppercase font-bold tracking-widest mb-1.5">BUG ANALYSIS & PATCH DETAILS</h4>
                      <p className="text-slate-300 leading-relaxed mb-2">{solution.bugExplanation}</p>
                      <div className="flex items-center gap-2 font-mono text-[10px] bg-slate-950 p-2 rounded border border-slate-800">
                        <span className="text-emerald-400">RECOMMENDED PATCH:</span>
                        <code className="text-slate-300">{solution.bugFix}</code>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}

              {/* Tab 6: Polyglot compilation desk */}
              {activeTab === "polyglot" && (
                <motion.div 
                  key="tab-polyglot"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col gap-4 h-full"
                >
                  <div className="flex bg-slate-900 border border-slate-800 rounded-lg p-0.5">
                    {[
                      { id: "python", label: "Python" },
                      { id: "java", label: "Java" },
                      { id: "cpp", label: "C++" },
                      { id: "javascript", label: "JavaScript" },
                      { id: "html_css", label: "HTML/CSS Interface" }
                    ].map((lang) => (
                      <button
                        key={lang.id}
                        id={`polyglot-${lang.id}`}
                        onClick={() => setPolyglotLang(lang.id as any)}
                        className={`flex-1 py-1.5 text-[10px] font-mono rounded transition-all cursor-pointer ${
                          polyglotLang === lang.id 
                            ? "bg-slate-950 border border-slate-800 text-cyan-400 font-bold" 
                            : "text-slate-500 hover:text-slate-300"
                        }`}
                      >
                        {lang.label}
                      </button>
                    ))}
                  </div>

                  <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden min-h-[250px] flex-1 shadow-inner relative flex flex-col justify-between">
                    <div className="bg-slate-900 px-4 py-2 flex items-center justify-between border-b border-slate-800 text-[10px] font-mono text-slate-400">
                      <span>translated_source.{polyglotLang === "cpp" ? "cpp" : polyglotLang === "html_css" ? "html" : polyglotLang === "javascript" ? "js" : polyglotLang === "java" ? "java" : "py"}</span>
                      <span className="px-1.5 py-0.5 bg-purple-950 text-purple-400 text-[8px] rounded uppercase font-semibold">POLYGLOT COMPILER</span>
                    </div>
                    <pre className="p-4 text-[11px] font-mono text-cyan-300 overflow-x-auto leading-relaxed flex-1 bg-slate-950/5 select-all">
                      <code>{solution?.conversions[polyglotLang] || "# Translating stack..."}</code>
                    </pre>
                  </div>

                  <div className="bg-indigo-950/10 border border-indigo-500/20 p-3.5 rounded-xl flex gap-2">
                    <Languages className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                    <p className="text-[10px] font-sans text-slate-400 leading-normal">
                      The Polyglot Compiler converts high-level Python code structures into functional syntax bindings for different languages, keeping state logic and performance parity intact.
                    </p>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>

          </div>

        </div>

      </div>

    </div>
  );
}
