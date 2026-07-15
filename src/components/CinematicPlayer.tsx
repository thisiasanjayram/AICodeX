import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Play, 
  Pause, 
  RotateCcw, 
  SkipForward, 
  SkipBack, 
  Tv, 
  Sliders, 
  Eye, 
  Volume2, 
  VolumeX, 
  Cpu, 
  Activity, 
  Clapperboard, 
  Sparkles, 
  Monitor, 
  Code, 
  Terminal, 
  Database 
} from "lucide-react";
import { CINEMATIC_SCENES } from "../mockData";
import { CinematicScene } from "../types";

export default function CinematicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSec, setCurrentSec] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState(1); // 1x, 1.5x, 2x, 0.5x
  const [isAudioOn, setIsAudioOn] = useState(false);
  const [isCinematicFilter, setIsCinematicFilter] = useState(true);
  const [directorLogs, setDirectorLogs] = useState<string[]>([]);
  
  const timerRef = useRef<number | null>(null);
  const maxSec = 30;

  // Sound Synth references for ambient sound simulation
  const audioCtxRef = useRef<AudioContext | null>(null);
  const synthNodesRef = useRef<{ osc: OscillatorNode; gain: GainNode } | null>(null);

  // Play/Pause toggle
  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  // Reset timeline
  const resetPlayback = () => {
    setCurrentSec(0);
    setIsPlaying(false);
    addLog("🎬 Playback timeline reset to 0.0s.");
  };

  // Skip step size
  const skipTime = (amount: number) => {
    setCurrentSec((prev) => {
      const next = Math.min(Math.max(prev + amount, 0), maxSec);
      addLog(`⏩ Skipped to ${next.toFixed(1)}s.`);
      return next;
    });
  };

  // Synthesize soft ambient sound based on current screen states
  const startSynth = () => {
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        ctx.resume();
      }

      // Create oscillator and low-pass filter for cozy ambient hum
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(80, ctx.currentTime); // Low hum (sub-bass)
      
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(150, ctx.currentTime);

      gain.gain.setValueAtTime(0.08, ctx.currentTime);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      synthNodesRef.current = { osc, gain };
    } catch (e) {
      console.warn("Web Audio synth not supported or blocked:", e);
    }
  };

  const stopSynth = () => {
    if (synthNodesRef.current) {
      try {
        synthNodesRef.current.osc.stop();
        synthNodesRef.current.osc.disconnect();
        synthNodesRef.current.gain.disconnect();
      } catch (e) {}
      synthNodesRef.current = null;
    }
  };

  // Audio control
  useEffect(() => {
    if (isAudioOn && isPlaying) {
      startSynth();
    } else {
      stopSynth();
    }
    return () => stopSynth();
  }, [isAudioOn, isPlaying]);

  // Modulate synth pitch based on scene to simulate dynamic sound cues
  useEffect(() => {
    if (synthNodesRef.current && audioCtxRef.current) {
      const ctx = audioCtxRef.current;
      const osc = synthNodesRef.current.osc;
      
      // Different frequencies for different scenes to mimic a rising soundscape
      let targetFreq = 80;
      if (currentSec >= 6 && currentSec < 13) targetFreq = 110; // computational
      if (currentSec >= 13 && currentSec < 20) targetFreq = 140; // optimization pass
      if (currentSec >= 20 && currentSec < 25) targetFreq = 180; // language sweeping
      if (currentSec >= 25) targetFreq = 70; // deep drop for logo reveal

      osc.frequency.setValueAtTime(osc.frequency.value, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(targetFreq, ctx.currentTime + 1.2);
    }
  }, [currentSec]);

  // Timeline loop
  useEffect(() => {
    if (isPlaying) {
      const intervalMs = 100;
      timerRef.current = window.setInterval(() => {
        setCurrentSec((prev) => {
          const next = prev + (intervalMs / 1000) * playbackSpeed;
          if (next >= maxSec) {
            setIsPlaying(false);
            addLog("🏁 Cinematic Demo completed standard 30-second run.");
            return maxSec;
          }
          return next;
        });
      }, intervalMs);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isPlaying, playbackSpeed]);

  // Find active scene
  const activeSceneIndex = CINEMATIC_SCENES.findIndex(
    (scene) => currentSec >= scene.startSec && currentSec < scene.endSec
  );
  const activeScene: CinematicScene = 
    activeSceneIndex !== -1 ? CINEMATIC_SCENES[activeSceneIndex] : CINEMATIC_SCENES[CINEMATIC_SCENES.length - 1];

  // Helper to append log lines
  const addLog = (msg: string) => {
    const timeStamp = new Date().toLocaleTimeString([], { hour12: false, minute: '2-digit', second: '2-digit' });
    setDirectorLogs((prev) => [`[${timeStamp}] ${msg}`, ...prev.slice(0, 18)]);
  };

  // Log scene changes
  const prevSceneIdRef = useRef<number>(-1);
  useEffect(() => {
    if (activeScene.id !== prevSceneIdRef.current) {
      addLog(`🎥 Transitioned to scene ${activeScene.id}: "${activeScene.title}"`);
      addLog(`🎥 Camera Instruction: ${activeScene.cameraAction}`);
      addLog(`🔊 Audio Cue Triggered: ${activeScene.audioCue}`);
      prevSceneIdRef.current = activeScene.id;
    }
  }, [activeScene]);

  // Pre-cached code variables to display in typewriter holographic panels
  const scene1TypedText = "How do I implement a highly optimized merge sort with space-time complexity analysis and unit tests in Python?";
  const scene1VisibleTyped = scene1TypedText.slice(0, Math.floor((currentSec / 6) * scene1TypedText.length));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="cinematic-demo-container">
      {/* Primary Video Canvas - 8 Columns */}
      <div className="lg:col-span-8 flex flex-col gap-4">
        
        {/* Render Frame Window with Glassmorphism Header */}
        <div className="relative aspect-video w-full rounded-2xl bg-slate-950 overflow-hidden border border-slate-800 shadow-2xl group">
          
          {/* Scanning Grid Background */}
          {isCinematicFilter && (
            <div className="absolute inset-0 pointer-events-none z-20 opacity-15 bg-[linear-gradient(rgba(18,24,38,0)_95%,#00f0ff_95%),linear-gradient(90deg,rgba(18,24,38,0)_95%,#00f0ff_95%)] bg-[size:30px_30px] mix-blend-screen" />
          )}

          {/* Vignette Overlay */}
          <div className="absolute inset-0 pointer-events-none z-20 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(2,6,23,0.95)_100%)] opacity-85" />
          
          {/* Ray-tracing Anamorphic Flare Line (Animated neon horizontal streak) */}
          <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent pointer-events-none z-20 animate-pulse" />

          {/* 4K/60FPS/VEO Overlay Badges */}
          <div className="absolute top-4 left-4 z-30 flex items-center gap-2">
            <span className="flex items-center gap-1.5 bg-slate-900/90 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-mono font-medium text-cyan-400 tracking-wider border border-cyan-500/20 shadow-lg shadow-cyan-500/5">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
              VEO 3.1 PROPREVIEW
            </span>
            <span className="bg-slate-900/90 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-mono text-slate-400 tracking-wider border border-slate-800">
              4K UHD 60FPS
            </span>
          </div>

          <div className="absolute top-4 right-4 z-30 flex items-center gap-2">
            <span className="bg-slate-900/90 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-mono text-purple-400 tracking-wider border border-purple-500/20">
              SCENE 0{activeScene.id} / 05
            </span>
          </div>

          {/* Playback Canvas Background - Zooming Ken Burns Image */}
          <div className="absolute inset-0 z-0 bg-slate-900 flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeScene.id}
                initial={{ opacity: 0, scale: 1.15 }}
                animate={{ 
                  opacity: 1, 
                  scale: isPlaying ? 1.02 : 1.05,
                  x: isPlaying ? [0, -6, 4, 0] : 0,
                  y: isPlaying ? [0, 4, -4, 0] : 0
                }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ 
                  opacity: { duration: 1.2, ease: "easeInOut" },
                  scale: { duration: 15, ease: "linear" },
                  x: { duration: 30, repeat: Infinity, ease: "easeInOut" },
                  y: { duration: 30, repeat: Infinity, ease: "easeInOut" }
                }}
                className="absolute inset-0 w-full h-full"
              >
                <img
                  src={activeScene.backgroundUrl}
                  alt={activeScene.title}
                  className="w-full h-full object-cover select-none"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* DYNAMIC SCENE-SPECIFIC HOLOGRAPHIC OVERLAYS */}
          
          {/* Scene 1: Typewriter Chat Input Window */}
          {activeScene.id === 1 && (
            <div className="absolute inset-0 z-10 flex items-center justify-center p-8">
              <motion.div 
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="w-full max-w-lg bg-slate-950/85 backdrop-blur-xl border border-cyan-500/30 rounded-2xl p-5 shadow-2xl shadow-cyan-500/10 font-sans"
              >
                <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
                    <span className="text-xs font-mono tracking-wider text-cyan-400 font-semibold uppercase">PROMPT TERMINAL v2.4</span>
                  </div>
                  <div className="flex gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-slate-700" />
                    <span className="w-2 h-2 rounded-full bg-slate-700" />
                  </div>
                </div>
                <div className="bg-slate-950/90 border border-slate-800 rounded-xl p-3 min-h-[80px] font-mono text-sm text-slate-200 shadow-inner relative">
                  <span className="text-cyan-500 mr-2 select-none">&gt;</span>
                  {scene1VisibleTyped}
                  <span className="inline-block w-2 h-4 ml-1 bg-cyan-400 animate-[pulse_0.8s_infinite]" />
                </div>
                <div className="mt-4 flex items-center justify-between text-[10px] text-slate-500 font-mono">
                  <span>CHAR_COUNT: {scene1VisibleTyped.length} / 115</span>
                  <span className="text-cyan-400 animate-pulse">● STATUS: TRANSMITTING INPUT</span>
                </div>
              </motion.div>
            </div>
          )}

          {/* Scene 2: Live Code Streaming / Holographic Pane */}
          {activeScene.id === 2 && (
            <div className="absolute inset-x-8 top-16 bottom-16 z-10 grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
              {/* Left Side: Glowing Code Pane */}
              <motion.div 
                initial={{ opacity: 0, x: -50, rotateY: 15 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                transition={{ duration: 0.7 }}
                className="h-full bg-slate-950/80 backdrop-blur-xl border border-purple-500/30 rounded-2xl p-4 shadow-2xl shadow-purple-500/10 flex flex-col justify-between"
                style={{ transformStyle: "preserve-3d" }}
              >
                <div className="flex items-center gap-2 border-b border-slate-800 pb-2 mb-2">
                  <span className="w-3 h-3 rounded-full bg-purple-500/30 border border-purple-500 flex items-center justify-center text-[8px] text-purple-400">P</span>
                  <span className="text-xs font-mono font-medium text-slate-300">optimized_sort.py</span>
                </div>
                <div className="flex-1 font-mono text-[10px] leading-relaxed text-purple-300 overflow-hidden select-none">
                  <div className="text-slate-500">01  <span className="text-cyan-400">def</span> <span className="text-purple-400 font-bold">merge_sort</span>(arr):</div>
                  <div className="text-slate-500">02      <span className="text-cyan-400">if</span> len(arr) &lt;= <span className="text-amber-400">1</span>: <span className="text-cyan-400">return</span> arr</div>
                  <div className="text-slate-500">03      mid = len(arr) // <span className="text-amber-400">2</span></div>
                  <div className="text-slate-500">04      left = merge_sort(arr[:mid])</div>
                  <div className="text-slate-500">05      right = merge_sort(arr[mid:])</div>
                  <div className="text-slate-500">06      <span className="text-cyan-400">return</span> merge(left, right)</div>
                  <div className="text-cyan-500 animate-pulse mt-2">&gt; [AI ASSISTANT GENERATING SOLUTION...]</div>
                </div>
                <div className="flex items-center justify-between text-[8px] font-mono text-slate-500 mt-2">
                  <span>COMPILE: READY</span>
                  <span className="text-purple-400">OPTIMIZATION: 98%</span>
                </div>
              </motion.div>

              {/* Right Side: Step-by-step logic */}
              <motion.div 
                initial={{ opacity: 0, x: 50, rotateY: -15 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="h-full bg-slate-950/80 backdrop-blur-xl border border-cyan-500/30 rounded-2xl p-4 shadow-2xl shadow-cyan-500/10 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
                  <span className="text-xs font-mono text-slate-300">LOGIC ARCHITECT</span>
                  <span className="px-1.5 py-0.5 bg-cyan-950 text-cyan-400 rounded text-[8px] font-mono">STEP 1/3</span>
                </div>
                <div className="flex-1 flex flex-col gap-3 justify-center select-none">
                  <div className="flex gap-2 items-start">
                    <div className="w-4 h-4 rounded bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-[10px] text-cyan-400 font-mono">1</div>
                    <p className="text-[10px] text-slate-300 font-mono leading-tight">Deconstructs input arrays recursively into single element sets.</p>
                  </div>
                  <div className="flex gap-2 items-start">
                    <div className="w-4 h-4 rounded bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-[10px] text-cyan-400 font-mono">2</div>
                    <p className="text-[10px] text-slate-300 font-mono leading-tight">Employs low-overhead iterative merging with O(N) pointers.</p>
                  </div>
                </div>
                <div className="text-[8px] font-mono text-cyan-400 text-right animate-pulse">
                  ● GENERATION SPEED: 245 lines/sec
                </div>
              </motion.div>
            </div>
          )}

          {/* Scene 3: Optimization Dial / Gauge Indicators */}
          {activeScene.id === 3 && (
            <div className="absolute inset-x-8 top-16 bottom-16 z-10 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
              
              {/* Gauges Box 1: Time Complexity */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="bg-slate-950/85 backdrop-blur-xl border border-cyan-500/30 rounded-2xl p-4 shadow-xl flex flex-col items-center justify-center text-center h-full"
              >
                <span className="text-[10px] font-mono text-slate-400 mb-2 uppercase">TIME COMPLEXITY</span>
                <div className="relative w-16 h-16 flex items-center justify-center">
                  <svg className="absolute w-full h-full transform -rotate-90">
                    <circle cx="32" cy="32" r="28" fill="transparent" stroke="#0f172a" strokeWidth="4" />
                    <circle cx="32" cy="32" r="28" fill="transparent" stroke="#00f0ff" strokeWidth="4" strokeDasharray="175" strokeDashoffset="45" className="shadow-lg shadow-cyan-500" />
                  </svg>
                  <span className="text-xs font-mono font-bold text-cyan-400">O(N log N)</span>
                </div>
                <p className="text-[9px] font-mono text-slate-500 mt-2">Optimal comparison bound achieved.</p>
              </motion.div>

              {/* Gauges Box 2: Space Complexity */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="bg-slate-950/85 backdrop-blur-xl border border-purple-500/30 rounded-2xl p-4 shadow-xl flex flex-col items-center justify-center text-center h-full"
              >
                <span className="text-[10px] font-mono text-slate-400 mb-2 uppercase">SPACE SEGMENT</span>
                <div className="relative w-16 h-16 flex items-center justify-center">
                  <svg className="absolute w-full h-full transform -rotate-90">
                    <circle cx="32" cy="32" r="28" fill="transparent" stroke="#0f172a" strokeWidth="4" />
                    <circle cx="32" cy="32" r="28" fill="transparent" stroke="#a855f7" strokeWidth="4" strokeDasharray="175" strokeDashoffset="70" />
                  </svg>
                  <span className="text-xs font-mono font-bold text-purple-400">O(N)</span>
                </div>
                <p className="text-[9px] font-mono text-slate-500 mt-2">Pruned recursion stack allocation.</p>
              </motion.div>

              {/* Gauges Box 3: Automated Unit Testing */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="bg-slate-950/85 backdrop-blur-xl border border-emerald-500/30 rounded-2xl p-4 shadow-xl flex flex-col justify-between h-full text-left"
              >
                <span className="text-[10px] font-mono text-slate-400 uppercase border-b border-slate-800 pb-1">UNIT TEST VERIFY</span>
                <div className="flex flex-col gap-1.5 my-2">
                  <div className="flex items-center gap-1.5 text-[9px] font-mono text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    <span>✓ test_empty_array: PASS</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[9px] font-mono text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span>✓ test_unsorted_list: PASS</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[9px] font-mono text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span>✓ test_reverse_sorted: PASS</span>
                  </div>
                </div>
                <span className="text-[8px] font-mono bg-emerald-950/40 border border-emerald-500/20 text-emerald-400 py-0.5 text-center rounded">
                  SUCCESS: 12 / 12 TESTS PASS
                </span>
              </motion.div>
            </div>
          )}

          {/* Scene 4: Multi-Language Translation Grid */}
          {activeScene.id === 4 && (
            <div className="absolute inset-x-6 top-14 bottom-14 z-10 flex flex-col justify-center gap-2">
              <span className="text-center font-mono text-[10px] text-cyan-400 uppercase tracking-widest animate-pulse">
                ⚛ INSTANT POLYGLOT TRANSLATION DESK
              </span>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 flex-1">
                {/* python card */}
                <motion.div 
                  initial={{ opacity: 0, y: 15 }} 
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0 }}
                  className="bg-slate-950/80 border border-slate-800 rounded-xl p-2 flex flex-col justify-between select-none"
                >
                  <span className="text-[8px] font-mono text-slate-500">python_engine.py</span>
                  <pre className="text-[7px] font-mono text-yellow-400 leading-tight">
                    {`def merge_sort(arr):
    if len(arr) <= 1:
        return arr`}
                  </pre>
                  <span className="text-[7px] text-right text-yellow-500 font-mono font-bold">PYTHON</span>
                </motion.div>

                {/* java card */}
                <motion.div 
                  initial={{ opacity: 0, y: 15 }} 
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="bg-slate-950/80 border border-slate-800 rounded-xl p-2 flex flex-col justify-between select-none"
                >
                  <span className="text-[8px] font-mono text-slate-500">SortEngine.java</span>
                  <pre className="text-[7px] font-mono text-cyan-400 leading-tight">
                    {`public int[] sort(
    int[] arr) {
    if (arr.length <= 1)`}
                  </pre>
                  <span className="text-[7px] text-right text-cyan-400 font-mono font-bold">JAVA</span>
                </motion.div>

                {/* c++ card */}
                <motion.div 
                  initial={{ opacity: 0, y: 15 }} 
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-slate-950/80 border border-slate-800 rounded-xl p-2 flex flex-col justify-between select-none"
                >
                  <span className="text-[8px] font-mono text-slate-500">sort_vector.cpp</span>
                  <pre className="text-[7px] font-mono text-purple-400 leading-tight">
                    {`std::vector<int> 
sort(vector<int> arr) {
    if (arr.size() <= 1)`}
                  </pre>
                  <span className="text-[7px] text-right text-purple-500 font-mono font-bold">C++</span>
                </motion.div>

                {/* js card */}
                <motion.div 
                  initial={{ opacity: 0, y: 15 }} 
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="bg-slate-950/80 border border-slate-800 rounded-xl p-2 flex flex-col justify-between select-none"
                >
                  <span className="text-[8px] font-mono text-slate-500">compile_sort.js</span>
                  <pre className="text-[7px] font-mono text-emerald-400 leading-tight">
                    {`function sort(arr) {
  if (arr.length <= 1)
    return arr`}
                  </pre>
                  <span className="text-[7px] text-right text-emerald-400 font-mono font-bold">JAVASCRIPT</span>
                </motion.div>
              </div>
            </div>
          )}

          {/* Scene 5: Finale Sleek Metallic Logo Reveal */}
          {activeScene.id === 5 && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-8 bg-slate-950/85">
              <motion.div 
                initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="text-center flex flex-col items-center justify-center gap-4"
              >
                <div className="relative p-1.5 rounded-3xl bg-gradient-to-tr from-cyan-500 via-purple-500 to-indigo-600 shadow-2xl shadow-indigo-500/20">
                  <div className="bg-slate-950 px-6 py-4 rounded-[22px] border border-slate-900/50 flex flex-col items-center justify-center">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                      className="mb-2 text-indigo-400"
                    >
                      <Sparkles className="w-12 h-12" />
                    </motion.div>
                    
                    {/* Metallic glowing title text */}
                    <h1 className="text-3xl md:text-4xl font-display font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-cyan-300 drop-shadow-lg leading-tight">
                      AI CODE ASSISTANT
                    </h1>
                    
                    <div className="h-[2px] w-32 bg-gradient-to-r from-cyan-500 to-purple-500 my-2" />
                    
                    <p className="text-xs md:text-sm font-mono text-slate-400 font-medium tracking-wider">
                      Code Smarter. Build Faster. Powered by AI.
                    </p>
                  </div>
                </div>

                <motion.span 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ delay: 2, duration: 2, repeat: Infinity }}
                  className="text-[10px] font-mono text-indigo-400/80 tracking-widest uppercase"
                >
                  ★ GEMINI VEO GENERATIVE CINEMATIC PREVIEW ★
                </motion.span>
              </motion.div>
            </div>
          )}

          {/* Subtitles Overlay Bar */}
          <div className="absolute bottom-4 inset-x-8 z-30 flex flex-col items-center">
            <div className="bg-slate-950/90 backdrop-blur-md px-6 py-2.5 rounded-xl border border-slate-800 text-center text-xs text-slate-200 font-sans max-w-xl shadow-xl shadow-slate-950/50">
              <span className="text-cyan-400 font-mono uppercase mr-2 text-[10px] font-bold tracking-wider">V.O.</span>
              {activeScene.voiceoverText}
            </div>
          </div>

        </div>

        {/* Video Scrubber Timeline Controls */}
        <div className="bg-slate-900/60 backdrop-blur-lg border border-slate-800 rounded-2xl p-4 flex flex-col gap-3 shadow-xl">
          
          {/* Progress Bar Row */}
          <div className="flex items-center gap-3">
            <span className="text-[11px] font-mono text-slate-400 w-10 text-right">
              {Math.floor(currentSec / 60)}:{Math.floor(currentSec % 60).toString().padStart(2, '0')}.{Math.floor((currentSec % 1) * 10)}
            </span>
            <div className="flex-1 relative h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800 group cursor-pointer"
                 onClick={(e) => {
                   const rect = e.currentTarget.getBoundingClientRect();
                   const clickX = e.clientX - rect.left;
                   const percentage = clickX / rect.width;
                   setCurrentSec(percentage * maxSec);
                   addLog(`⏱ Scrubber moved to ${(percentage * maxSec).toFixed(1)}s.`);
                 }}
            >
              <div 
                className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-500 transition-all duration-100 ease-out shadow-inner"
                style={{ width: `${(currentSec / maxSec) * 100}%` }}
              />
              {/* Scene Grid Dividers */}
              {CINEMATIC_SCENES.map((scene, i) => (
                <div 
                  key={scene.id} 
                  className="absolute top-0 bottom-0 w-[1px] bg-slate-800/80" 
                  style={{ left: `${(scene.startSec / maxSec) * 100}%` }}
                />
              ))}
            </div>
            <span className="text-[11px] font-mono text-slate-400 w-10">
              0:30.0
            </span>
          </div>

          {/* Bottom Player buttons bar */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            
            {/* Play controls */}
            <div className="flex items-center gap-2">
              <button 
                id="btn-skip-prev"
                onClick={() => skipTime(-5)}
                className="p-2 bg-slate-950 hover:bg-slate-800 rounded-lg border border-slate-800 text-slate-400 hover:text-white transition-all cursor-pointer"
                title="Rewind 5s"
              >
                <SkipBack className="w-4 h-4" />
              </button>
              
              <button 
                id="btn-cinematic-play"
                onClick={togglePlay}
                className="px-5 py-2 bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white rounded-lg border border-cyan-500/30 flex items-center gap-2 shadow-lg shadow-indigo-600/20 font-sans font-semibold transition-all cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-4 h-4 fill-white" />
                    <span>PAUSE DEMO</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-white" />
                    <span>PLAY CINEMATIC</span>
                  </>
                )}
              </button>

              <button 
                id="btn-skip-next"
                onClick={() => skipTime(5)}
                className="p-2 bg-slate-950 hover:bg-slate-800 rounded-lg border border-slate-800 text-slate-400 hover:text-white transition-all cursor-pointer"
                title="Fast Forward 5s"
              >
                <SkipForward className="w-4 h-4" />
              </button>

              <button 
                id="btn-reset-timeline"
                onClick={resetPlayback}
                className="p-2 bg-slate-950 hover:bg-slate-800 rounded-lg border border-slate-800 text-slate-400 hover:text-white transition-all cursor-pointer"
                title="Restart"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            {/* Synthesizer Ambient soundtrack trigger */}
            <div className="flex items-center gap-3">
              <button
                id="btn-toggle-audio"
                onClick={() => {
                  setIsAudioOn(!isAudioOn);
                  addLog(isAudioOn ? "🔊 Ambient sound synthesizer deactivated." : "🔊 Ambient sound synthesizer activated. (Low sub-bass hum)");
                }}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-mono transition-all cursor-pointer ${
                  isAudioOn 
                    ? "bg-indigo-950/50 border-indigo-500 text-indigo-300" 
                    : "bg-slate-950 border-slate-800 text-slate-500"
                }`}
              >
                {isAudioOn ? <Volume2 className="w-3.5 h-3.5 text-indigo-400" /> : <VolumeX className="w-3.5 h-3.5" />}
                <span>AMBIENT SOUND {isAudioOn ? "ON" : "MUTED"}</span>
              </button>

              {/* Render Film scanlines filter */}
              <button
                id="btn-toggle-filter"
                onClick={() => {
                  setIsCinematicFilter(!isCinematicFilter);
                  addLog(isCinematicFilter ? "📺 CRT overlay filter disabled." : "📺 CRT overlay filter enabled.");
                }}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-mono transition-all cursor-pointer ${
                  isCinematicFilter 
                    ? "bg-cyan-950/50 border-cyan-500 text-cyan-300" 
                    : "bg-slate-950 border-slate-800 text-slate-500"
                }`}
              >
                <Tv className="w-3.5 h-3.5" />
                <span>FILM LINES</span>
              </button>
            </div>

            {/* Playback speed dial */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-slate-500 uppercase">Speed:</span>
              <div className="flex bg-slate-950 rounded-lg border border-slate-800 p-0.5">
                {[0.5, 1, 1.5, 2].map((speed) => (
                  <button
                    key={speed}
                    onClick={() => {
                      setPlaybackSpeed(speed);
                      addLog(`⚡ Playback speed speed set to ${speed}x.`);
                    }}
                    className={`px-2 py-1 text-[10px] font-mono rounded transition-all cursor-pointer ${
                      playbackSpeed === speed 
                        ? "bg-indigo-600 text-white font-bold" 
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {speed}x
                  </button>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Director Commentary / Camera Log Side panel - 4 Columns */}
      <div className="lg:col-span-4 flex flex-col gap-4">
        
        {/* Scene breakdown card */}
        <div className="bg-slate-900/60 backdrop-blur-lg border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Clapperboard className="w-4 h-4 text-purple-400" />
              <h2 className="text-sm font-display font-bold text-white tracking-wide uppercase">DIRECTOR DESK</h2>
            </div>
            <span className="px-2 py-0.5 bg-purple-950 text-purple-400 border border-purple-500/20 rounded-full text-[9px] font-mono tracking-wider font-semibold">
              RUNNING SCENE
            </span>
          </div>

          <div className="flex flex-col gap-3">
            <div>
              <span className="text-[10px] font-mono text-purple-400 block uppercase font-bold mb-1">Active Stage</span>
              <p className="text-sm font-sans font-bold text-white leading-tight">{activeScene.title}</p>
              <p className="text-xs text-slate-400 mt-1">{activeScene.subtitle}</p>
            </div>

            <div className="h-[1px] bg-slate-800" />

            <div className="grid grid-cols-2 gap-3 text-xs font-mono">
              <div>
                <span className="text-[9px] text-slate-500 block uppercase font-bold">Timeline Segment</span>
                <span className="text-slate-200 font-semibold">{activeScene.startSec}s - {activeScene.endSec}s</span>
              </div>
              <div>
                <span className="text-[9px] text-slate-500 block uppercase font-bold">Lens Action</span>
                <span className="text-slate-200 font-semibold truncate block" title={activeScene.cameraAction}>{activeScene.cameraAction}</span>
              </div>
            </div>

            <div className="h-[1px] bg-slate-800" />

            <div>
              <span className="text-[10px] font-mono text-cyan-400 block uppercase font-bold mb-1">Storyboard Scene Description</span>
              <p className="text-xs text-slate-300 leading-relaxed font-sans">{activeScene.description}</p>
            </div>
          </div>
        </div>

        {/* Real-time telemetry log feed */}
        <div className="bg-slate-900/60 backdrop-blur-lg border border-slate-800 rounded-2xl p-5 shadow-xl flex-1 flex flex-col gap-3 max-h-[350px]">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-2.5">
            <Activity className="w-4 h-4 text-cyan-400" />
            <h3 className="text-xs font-display font-bold text-white uppercase tracking-wider">CAMERA TELEMETRY LOGS</h3>
          </div>
          
          <div className="flex-1 overflow-y-auto font-mono text-[10px] space-y-1.5 scrollbar-thin text-slate-400 pr-1">
            {directorLogs.length === 0 ? (
              <div className="text-slate-600 italic text-center py-8">No logs loaded. Click Play to start rolling camera telemetry.</div>
            ) : (
              directorLogs.map((log, index) => (
                <div key={index} className={`pb-1 border-b border-slate-950 last:border-0 ${index === 0 ? "text-cyan-400 font-bold" : "text-slate-400"}`}>
                  {log}
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
