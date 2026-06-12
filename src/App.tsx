/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Camera, Upload, Sparkles, RefreshCw, BookOpen, Check, 
  Clipboard, ChevronRight, X, Trash2, Sun, Moon, Sparkle,
  Image as ImageIcon, Video, VideoOff, History, Compass,
  Calculator, Info, AlertCircle, HelpCircle, FileText, ArrowRight, Play, GraduationCap, Star, ShieldCheck, Heart
} from "lucide-react";

import { MATH_PRESETS, VIRTUAL_KEYBOARD_KEYS, MathPreset } from "./constants";
import { SolveResponse, HistoryItem, AppView, InterfaceMode, UserProfile } from "./types";
import LaTexRenderer from "./components/LaTexRenderer";
import MathGrapher from "./components/MathGrapher";
import LuminaLogo from "./components/LuminaLogo";
import StreamRenderer from "./components/StreamRenderer";
import AuthScreen from "./components/AuthScreen";
import { Dashboards } from "./components/Dashboards";
import { LayoutDashboard, TrendingUp, Calendar, Users, Award, Flame, Menu, LogOut, Check, BookOpen, GraduationCap } from "lucide-react";

const STORAGE_KEY = "lumina_warm_math_history";

export default function App() {
  // Intro splash view: active for 4 seconds, then morphs into workspace
  const [introActive, setIntroActive] = useState(true);
  const [introProgress, setIntroProgress] = useState(0);
  const [introStatus, setIntroStatus] = useState("Preparing digital lesson chalkboard...");

  const [currentView, setCurrentView] = useState<AppView>("workspace");
  const [activeInterface, setActiveInterface] = useState<InterfaceMode>("default");

  // Auth States
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isGuest, setIsGuest] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);

  // Theme support: 'light' (Classic Warm Academic Ivory) or 'dark' (Cozy Study Hall Dark Chalkboard)
  const [theme, setTheme] = useState<"light" | "dark">("light");

  // Core Math solver state
  const [problemInput, setProblemInput] = useState("3x^2 - 14x + 8 = 0");
  const [subjectContext, setSubjectContext] = useState("Algebra");
  const [engineMode, setEngineMode] = useState<"standard" | "pro" | "ai">("ai");
  const [activeTab, setActiveTab] = useState<"basic" | "calculus" | "trig">("basic");
  
  // Streaming state
  const [streamedResponseText, setStreamedResponseText] = useState("");
  const [isOcrScanning, setIsOcrScanning] = useState(false);
  const [languageMode, setLanguageMode] = useState<"english" | "sinhala" | "tamil">("english");

  
  // OCR & Image Scan State
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);

  // App Core Interaction States
  const [solving, setSolving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [activeResponse, setActiveResponse] = useState<SolveResponse | null>(null);
  const [expandedStep, setExpandedStep] = useState<Record<number, boolean>>({ 0: true, 1: true });
  const [copiedIndicator, setCopiedIndicator] = useState(false);

  // HTML Node References
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Lecturer warm teaching phrases during API waiting
  const [loadingMessage, setLoadingMessage] = useState("Let me sketch out the problem on our chalkboard...");
  const lecturerPhrases = [
    "Ah, a magnificent equation! Let's write this down on our chalkboard...",
    "Scanning the variable structures... let's isolate our known values first.",
    "Applying robust academic derivations... let's solve this beautifully.",
    "Drafting detailed tutor notes to describe how we transition step-by-step...",
    "Ensuring calculations conform to 100% rigorous textbook criteria...",
    "Almost complete! Formatting equations in premium LaTeX for you."
  ];

  // 4-seconds Intro Progress Bar Sequence
  useEffect(() => {
    let timer: any;
    let step = 0;
    const interval = setInterval(() => {
      step += 1;
      setIntroProgress(p => {
        const next = Math.min(p + Math.floor(Math.random() * 8) + 3, 100);
        
        // Dynamic warm lecturer messages as progress increments
        if (next < 25) {
          setIntroStatus("Connecting to Lumina's premier academic databases...");
        } else if (next < 50) {
          setIntroStatus("Refining warm lecturer personality variables...");
        } else if (next < 75) {
          setIntroStatus("Configuring high-precision LaTeX blackboard renderers...");
        } else if (next < 95) {
          setIntroStatus("Assembling interactive mathematical charting coordinates...");
        } else {
          setIntroStatus("Ready! Let's step inside the classroom.");
        }

        if (next >= 100) {
          clearInterval(interval);
          timer = setTimeout(() => {
            setIntroActive(false);
          }, 600);
        }
        return next;
      });
    }, 120);

    return () => {
      clearInterval(interval);
      if (timer) clearTimeout(timer);
    };
  }, []);

  // Rotate lecturer texts to emulate a actual friendly classroom expert
  useEffect(() => {
    let interval: any;
    if (solving) {
      let idx = 0;
      interval = setInterval(() => {
        idx = (idx + 1) % lecturerPhrases.length;
        setLoadingMessage(lecturerPhrases[idx]);
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [solving]);

  // Load history from local storage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setHistory(parsed);
        if (parsed.length > 0) {
          setActiveResponse(parsed[0].response);
          setExpandedStep({ 0: true, 1: true });
        }
      }
    } catch (err) {
      console.error("Failed to load local classroom history:", err);
    }
  }, []);

  // Save historical logs
  const saveHistory = (updated: HistoryItem[]) => {
    setHistory(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (err) {
      console.error("Failed to write to local storage:", err);
    }
  };

  // Turn on client camera media stream helper
  const startCamera = async () => {
    setError(null);
    setIsCameraActive(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment", width: { ideal: 1280 }, height: { ideal: 720 } }
      });
      setCameraStream(stream);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err: any) {
      console.error(err);
      setError("Unable to access camera feed. Please check application permissions or drag-and-drop an image file.");
      setIsCameraActive(false);
    }
  };

  // Turn off client camera media stream helper
  const stopCamera = () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach(track => track.stop());
      setCameraStream(null);
    }
    setIsCameraActive(false);
  };

  // Take camera screenshot
  const capturePhoto = () => {
    if (!videoRef.current) return;
    try {
      const video = videoRef.current;
      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth || 960;
      canvas.height = video.videoHeight || 540;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
        setUploadedImage(dataUrl);
        stopCamera();
        
        // Auto scroll down to focus on solve button
        setTimeout(() => {
          document.getElementById("solve-equation-action")?.scrollIntoView({ behavior: "smooth" });
        }, 300);
      }
    } catch (err) {
      console.error("Failed to render camera snapshot frame:", err);
      setError("A mathematical analysis scanning exception occurred during image capture.");
    }
  };

  // Handle manual image file selection callback
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setUploadedImage(event.target.result as string);
        
        // Scroll down gently to focus
        setTimeout(() => {
          document.getElementById("solve-equation-action")?.scrollIntoView({ behavior: "smooth" });
        }, 300);
      }
    };
    reader.readAsDataURL(file);
  };

  // Advanced optical math OCR scanner API call
  const handleScanImage = async () => {
    if (!uploadedImage) {
      setError("Please snap a camera picture or upload an equation file first.");
      return;
    }

    setIsOcrScanning(true);
    setError(null);
    try {
      const res = await fetch("/api/scan-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: uploadedImage })
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "The optical OCR engine was unable to extract math formula.");
      }

      setProblemInput(data.text);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to scan image. Please enter your expression manually.");
    } finally {
      setIsOcrScanning(false);
    }
  };

  // Main API solver call (with streaming fallback for AI lecture professor mode)
  const handleSolve = async (problemOverride?: string, subjectOverride?: string, contextMode?: "simpler" | "default") => {
    const inputProblem = problemOverride !== undefined ? problemOverride : problemInput;
    const inputSubject = subjectOverride !== undefined ? subjectOverride : subjectContext;

    if (!inputProblem.trim() && !uploadedImage) {
      setError("Please outline your equation details, upload a handwritten notebook sheet, or pick a lesson preset.");
      return;
    }

    setSolving(true);
    setError(null);

    // If AI engine is selected, we perform dynamic streaming
    if (engineMode === "ai") {
      setStreamedResponseText("");
      setActiveResponse(null);

      try {
        const res = await fetch("/api/solve-stream", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            problem: inputProblem,
            subject: inputSubject,
            image: uploadedImage,
            engine: "pro",
            language: languageMode,
            contextMode
          })
        });

        if (!res.ok) {
          throw new Error("Unable to reach active Lumina lesson streaming backend.");
        }

        const reader = res.body?.getReader();
        const decoder = new TextDecoder("utf-8");
        if (!reader) {
          throw new Error("Failed to initialize active stream reader.");
        }

        let accumulatedText = "";
        let finalInterface: InterfaceMode = "default";
        
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          const chunk = decoder.decode(value, { stream: true });
          accumulatedText += chunk;
          
          let displayTxt = accumulatedText;
          const interfaceMatch = accumulatedText.match(/\[INTERFACE:([a-z]+)\]/);
          if (interfaceMatch) {
             finalInterface = interfaceMatch[1] as InterfaceMode;
             setActiveInterface(finalInterface);
             displayTxt = accumulatedText.replace(/\[INTERFACE:[a-z]+\]\n?/g, "").trimStart();
          }

          setStreamedResponseText(displayTxt);
        }

        // Clean final text
        const cleanFinalText = accumulatedText.replace(/\[INTERFACE:[a-z]+\]\n?/g, "").trimStart();

        // Save synthetic response to logs
        const syntheticRes: SolveResponse = {
          success: true,
          problem: inputProblem || "Handwritten Sheet Scan",
          subject: inputSubject,
          topic: "AI Professor Tutoring",
          interfaceMode: finalInterface,
          steps: [],
          finalAnswer: "Solved via AI Tutoring Stream",
          aiExplanation: cleanFinalText
        };

        const newItem: HistoryItem = {
          id: Math.random().toString(36).substring(2, 9),
          problem: syntheticRes.problem,
          subject: syntheticRes.subject,
          timestamp: Date.now(),
          response: syntheticRes
        };

        const filtered = history.filter(item => item.problem.toLowerCase() !== newItem.problem.toLowerCase());
        saveHistory([newItem, ...filtered]);

        // Smooth scroll answers into view
        setTimeout(() => {
          document.getElementById("chalkboard-target")?.scrollIntoView({ behavior: "smooth" });
        }, 100);

      } catch (err: any) {
        console.error(err);
        setError(err.message || "An exception occurred while streaming AI lecturer responses.");
      } finally {
        setSolving(false);
      }
      return;
    }

    // Otherwise standard JSON steps solver path
    try {
      const res = await fetch("/api/solve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          problem: inputProblem,
          subject: inputSubject,
          engine: engineMode,
          image: uploadedImage,
          language: languageMode,
          contextMode
        })
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "The analytical math solver reached an indeterminate coordinate conclusion.");
      }

      const solveRes = data as SolveResponse;
      setActiveInterface(solveRes.interfaceMode || "default");
      setActiveResponse(solveRes);
      setStreamedResponseText("");

      // Save to logs
      const newItem: HistoryItem = {
        id: Math.random().toString(36).substring(2, 9),
        problem: solveRes.problem || inputProblem || "Handwritten Sheet Scan",
        subject: solveRes.subject,
        timestamp: Date.now(),
        response: solveRes
      };

      const filtered = history.filter(item => item.problem.toLowerCase() !== newItem.problem.toLowerCase());
      saveHistory([newItem, ...filtered]);

      // Expand step views by default
      const expansions: Record<number, boolean> = {};
      solveRes.steps.forEach((_, idx) => {
        expansions[idx] = true;
      });
      setExpandedStep(expansions);

      // Smooth scroll answers into view
      setTimeout(() => {
        document.getElementById("chalkboard-target")?.scrollIntoView({ behavior: "smooth" });
      }, 100);

    } catch (err: any) {
      console.error(err);
      setError(err.message || "An exception occurred while computing your mathematical derivatives.");
    } finally {
      setSolving(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSolve();
  };

  // Historic load callback
  const handleLoadHistoryItem = (item: HistoryItem) => {
    setProblemInput(item.problem);
    setSubjectContext(item.subject);
    setActiveResponse(item.response);
    setActiveInterface(item.response.interfaceMode || "default");
    
    if (item.response.aiExplanation) {
      setStreamedResponseText(item.response.aiExplanation);
      setEngineMode("ai");
    } else {
      setStreamedResponseText("");
      if (item.response.steps && item.response.steps.length > 0) {
        setEngineMode("standard");
      }
    }

    setUploadedImage(null);
    setError(null);

    const expansions: Record<number, boolean> = {};
    if (item.response.steps) {
      item.response.steps.forEach((_, idx) => {
        expansions[idx] = true;
      });
    }
    setExpandedStep(expansions);

    setTimeout(() => {
      document.getElementById("chalkboard-target")?.scrollIntoView({ behavior: "smooth" });
    }, 150);
  };

  const handleClearHistory = () => {
    saveHistory([]);
    setActiveResponse(null);
  };

  const insertSymbol = (text: string) => {
    if (!textareaRef.current) return;
    const textarea = textareaRef.current;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const originalText = problemInput;
    const newText = originalText.substring(0, start) + text + originalText.substring(end);
    setProblemInput(newText);
    
    setTimeout(() => {
      textarea.focus();
      const nextCursorPos = start + text.length;
      textarea.setSelectionRange(nextCursorPos, nextCursorPos);
    }, 10);
  };

  const handleCopyLatex = (latex: string) => {
    navigator.clipboard.writeText(latex);
    setCopiedIndicator(true);
    setTimeout(() => setCopiedIndicator(false), 2000);
  };

  const handleLaunchPreset = (preset: MathPreset) => {
    setProblemInput(preset.problem);
    setSubjectContext(preset.subject);
    setUploadedImage(null);
    handleSolve(preset.problem, preset.subject);
  };

  return (
    <div className="overflow-x-hidden">
      
      {/* 1. CINEMATIC 4-SECOND INTRO SPLASH VIEW */}
      <AnimatePresence mode="wait">
        {introActive && (
          <motion.div
            key="lumina-splash"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#07242C] text-white p-4 overflow-hidden"
          >
            {/* Animated background neon rays & golden streaks */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {/* Radial gradient backing */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#061C22] via-[#0D3844] to-[#052A33]" />
              
              {/* Glowing Golden Neon Streaks */}
              <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#D9A441] opacity-15 rounded-full blur-[120px] animate-[pulse_6s_infinite]" />
              <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#0F4C5C] opacity-25 rounded-full blur-[140px] animate-[pulse_4s_infinite]" />
              
              {/* Soft Floating Mathematical Symbols in 3D parallax style */}
              <motion.div animate={{ y: [-10, 10, -10], rotate: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 8 }} className="absolute top-20 left-[15%] text-white/10 font-display text-4xl select-none">
                ∫ f(x) dx
              </motion.div>
              <motion.div animate={{ y: [10, -10, 10], rotate: [0, -7, 0] }} transition={{ repeat: Infinity, duration: 9 }} className="absolute bottom-24 left-[20%] text-white/10 font-mono text-3xl select-none">
                c² = a² + b²
              </motion.div>
              <motion.div animate={{ y: [-15, 15, -15] }} transition={{ repeat: Infinity, duration: 10 }} className="absolute top-1/3 right-[15%] text-white/10 font-display text-5xl select-none">
                ∑ x_i
              </motion.div>
              <motion.div animate={{ y: [8, -8, 8], rotate: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 7 }} className="absolute bottom-32 right-[25%] text-white/10 font-mono text-4xl select-none">
                lim (x→0)
              </motion.div>
              <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 25, ease: "linear" }} className="absolute top-12 right-1/3 text-white/5 text-[120px] leading-none select-none">
                π
              </motion.div>
              <motion.div className="absolute inset-0 bg-notebook-ruled opacity-5" />
            </div>

            {/* Glassmorphic centering element wrapping our beautiful detailed logo */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="relative z-10 w-full max-w-lg p-8 sm:p-10 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_30px_100px_rgba(0,0,0,0.5)] flex flex-col items-center justify-center text-center"
            >
              {/* Gold aura around the logo */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-[#D9A441]/10 via-[#0F4C5C]/20 to-[#D9A441]/10 blur-xl opacity-80" />

              <div className="relative z-10 space-y-6 w-full">
                {/* Lumina Detailed SVG Logo with active glow */}
                <LuminaLogo size={230} showText={false} className="mx-auto transform scale-105" />

                {/* Academic headings */}
                <div className="space-y-2">
                  <span className="text-[10px] tracking-[6px] text-[#D9A441] font-mono font-bold uppercase block">AI-Powered Math Lecturer</span>
                  <h2 className="font-display font-medium text-4xl tracking-tight text-white">Learn. Solve. Understand.</h2>
                  <p className="text-xs text-white/60 font-sans max-w-xs mx-auto">
                    A gorgeous, premium warm digital classroom utilizing advanced Gemini multimodal reasoning.
                  </p>
                </div>

                {/* Progress bar and Lecturer quote */}
                <div className="space-y-3.5 pt-4">
                  <div className="flex justify-between items-center text-[10px] font-mono text-white/50">
                    <span className="animate-pulse">{introStatus}</span>
                    <span className="font-bold text-[#D9A441]">{introProgress}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-gradient-to-r from-[#0F4C5C] via-[#D9A441] to-[#D9A441]"
                      style={{ width: `${introProgress}%` }}
                    />
                  </div>
                </div>

                {/* Skip intro shortcut */}
                <button
                  onClick={() => setIntroActive(false)}
                  className="px-4 py-1.5 rounded-full bg-white/5 border border-white/5 hover:bg-white/10 text-white/50 hover:text-white text-[10px] uppercase font-mono transition-all cursor-pointer inline-flex items-center gap-1 mt-2"
                >
                  Skip Intro <ArrowRight size={10} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!introActive && !user && !isGuest && (
          <AuthScreen 
            onLogin={(u) => { 
                setUser(u); 
                setShowWelcome(true); 
                setTimeout(() => setShowWelcome(false), 2500); 
            }} 
            onGuest={() => setIsGuest(true)} 
            theme={theme} 
          />
        )}
      </AnimatePresence>

      {/* 2. MAIN APPLICATION CONTENT LAYER */}
      <div className={`min-h-screen transition-colors duration-300 font-sans ${
        theme === "dark" 
          ? "bg-paper-dark text-slate-200 bg-notebook-grid-dark" 
          : "bg-[#FCFAF4] text-slate-800 bg-notebook-grid"
      }`} id="notebook-canvas">
      
        {/* Success Modal Overlay */}
        <AnimatePresence>
          {showWelcome && user && (
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
            >
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                className={`p-8 rounded-3xl shadow-2xl flex flex-col items-center max-w-sm w-full mx-4 ${
                  theme === "dark" ? "bg-[#22211E] border border-white/5" : "bg-white border border-[#0F4C5C]/10"
                }`}
              >
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${
                  theme === "dark" ? "bg-[#D9A441]/10" : "bg-[#0F4C5C]/10"
                }`}>
                  <Check size={32} className={theme === "dark" ? "text-[#D9A441]" : "text-[#0F4C5C]"} />
                </div>
                <h2 className="text-2xl font-display font-semibold mb-2 text-center text-[#0F4C5C] dark:text-[#D9A441]">Welcome back to Lumina.</h2>
                <p className="text-slate-500 dark:text-slate-400 text-sm text-center">Preparing your lesson workspace...</p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Global Warm Menu Header */}
        <header className={`border-b sticky top-0 z-40 px-4 md:px-8 py-3.5 flex items-center justify-between backdrop-blur-md transition-colors ${
          theme === "dark"
            ? "border-paper-dark-border bg-paper-dark/95"
            : "border-paper-border bg-[#FCFAF4]/95"
        }`} id="classroom-header">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#0F4C5C]/15 border border-[#0F4C5C]/20 flex items-center justify-center text-[#0F4C5C]">
              <GraduationCap className="shrink-0 text-[#0F4C5C] dark:text-amber-400" size={19} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display font-black text-lg tracking-tight text-[#0F4C5C] dark:text-[#FBBF24]">LUMINA</span>
                <span className="h-4 w-px bg-slate-300 dark:bg-slate-700" />
                <span className="text-[9px] font-mono font-bold tracking-widest text-[#D9A441] uppercase">Lecturer Studio</span>
              </div>
              <p className="text-[10px] text-slate-500 font-mono tracking-tight font-medium">PREMIER MODERN LEARNING COMPANION</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Elegant Language Mode Switch */}
            <button
              type="button"
              onClick={() => {
                if (languageMode === "english") setLanguageMode("sinhala");
                else if (languageMode === "sinhala") setLanguageMode("tamil");
                else setLanguageMode("english");
              }}
              className={`px-3 py-1.5 rounded-xl border text-xs font-mono transition-all flex items-center gap-2 cursor-pointer select-none ${
                languageMode !== "english"
                  ? "bg-[#D9A441]/10 border-[#D9A441] text-[#D9A441] font-bold shadow-[0_0_12px_rgba(217,164,65,0.15)]"
                  : theme === "dark"
                    ? "border-paper-dark-border bg-[#22211E] text-slate-400 hover:text-slate-200"
                    : "border-paper-border bg-[#F5F2EA] text-slate-500 hover:text-slate-800"
              }`}
              title="Toggle Language Mode"
            >
              <div className={`w-2 h-2 rounded-full transition-all ${languageMode !== "english" ? "bg-[#D9A441] animate-pulse scale-110" : "bg-slate-400"}`} />
              <span>{languageMode.toUpperCase()} MODE</span>
            </button>

            {/* Theme switcher */}
            <button
              onClick={() => setTheme(prev => prev === "dark" ? "light" : "dark")}
              className={`p-2 rounded-xl border transition cursor-pointer ${
                theme === "dark"
                  ? "border-paper-dark-border bg-[#22211E] text-[#D9A441] hover:bg-[#2A2824]"
                  : "border-paper-border bg-[#F5F2EA] text-[#0F4C5C] hover:bg-[#EADCBA]"
              }`}
              title="Toggle chalkboard theme"
            >
              {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            <div className="hidden md:flex items-center gap-3 ml-2 text-xs font-mono">
              {user ? (
                <>
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-black/20">
                     <span className={theme === "dark" ? "text-slate-400" : "text-slate-600"}>
                        <span className="text-[#0F4C5C] dark:text-[#FBBF24] font-bold">{user.name}</span>
                        <span className="opacity-50 mx-1">•</span> 
                        <span className="uppercase text-[9px] tracking-wider">{user.role}</span>
                     </span>
                  </div>
                  <button 
                    onClick={() => { setUser(null); setIsGuest(false); }}
                    className="p-1.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-black/20 text-slate-400 hover:text-red-500 hover:border-red-200 dark:hover:border-red-900 transition-colors"
                  >
                    <LogOut size={15} />
                  </button>
                </>
              ) : (
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-black/20">
                   <span className={theme === "dark" ? "text-slate-400" : "text-slate-600"}>Guest User</span>
                   <button 
                      onClick={() => { setUser(null); setIsGuest(false); }}
                      className="ml-2 px-2 py-0.5 rounded bg-[#0F4C5C]/10 dark:bg-[#D9A441]/10 text-[#0F4C5C] dark:text-[#D9A441] font-bold"
                   >
                     Login
                   </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="flex bg-[#FCFAF4] dark:bg-paper-dark min-h-[calc(100vh-65px)]">
          {/* Smart Learning Sidebar System */}
          <aside className={`w-[220px] hidden lg:block shrink-0 border-r border-[#0F4C5C]/10 dark:border-white/10 ${theme === 'dark' ? 'bg-[#181715]' : 'bg-[#FAF8F3]'} p-4 flex flex-col gap-1`}>
            <div className="text-[10px] font-mono font-black text-slate-400 mb-2 uppercase tracking-widest pl-2">My Desk</div>
            
            <button onClick={() => setCurrentView('workspace')} className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-xl font-medium text-sm transition-all focus:outline-none ${currentView === 'workspace' ? 'bg-[#0F4C5C] text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:bg-[#0F4C5C]/5 dark:hover:bg-white/5'}`}>
               <LayoutDashboard size={18} /> Lesson Workspace
            </button>
            <button onClick={() => setCurrentView('analytics')} className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-xl font-medium text-sm transition-all focus:outline-none ${currentView === 'analytics' ? 'bg-[#D9A441] text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:bg-[#D9A441]/10 dark:hover:bg-white/5'}`}>
               <TrendingUp size={18} /> Progress Analytics
            </button>
            <button onClick={() => setCurrentView('homework')} className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-xl font-medium text-sm transition-all focus:outline-none ${currentView === 'homework' ? 'bg-[#5CB8E4] text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:bg-[#5CB8E4]/10 dark:hover:bg-white/5'}`}>
               <BookOpen size={18} /> Homework Tracker
            </button>
            <button onClick={() => setCurrentView('planner')} className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-xl font-medium text-sm transition-all focus:outline-none ${currentView === 'planner' ? 'bg-purple-500 text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:bg-purple-500/10 dark:hover:bg-white/5'}`}>
               <Calendar size={18} /> Study Planner
            </button>

            <div className="text-[10px] font-mono font-black text-slate-400 mt-6 mb-2 uppercase tracking-widest pl-2">Leaderboards</div>
            <button onClick={() => setCurrentView('challenges')} className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-xl font-medium text-sm transition-all focus:outline-none ${currentView === 'challenges' ? 'bg-orange-500 text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:bg-orange-500/10 dark:hover:bg-white/5'}`}>
               <Flame size={18} /> Daily Challenges
            </button>
            <button onClick={() => setCurrentView('leaderboard')} className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-xl font-medium text-sm transition-all focus:outline-none ${currentView === 'leaderboard' ? 'bg-yellow-500 text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:bg-yellow-500/10 dark:hover:bg-white/5'}`}>
               <Award size={18} /> Leaderboards
            </button>

            <div className="text-[10px] font-mono font-black text-slate-400 mt-6 mb-2 uppercase tracking-widest pl-2">Portals</div>
            <button onClick={() => setCurrentView('parent')} className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-xl font-medium text-sm transition-all focus:outline-none ${currentView === 'parent' ? 'bg-indigo-500 text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:bg-indigo-500/10 dark:hover:bg-white/5'}`}>
               <Users size={18} /> Parent Dashboard
            </button>
            <button onClick={() => setCurrentView('teacher')} className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-xl font-medium text-sm transition-all focus:outline-none ${currentView === 'teacher' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:bg-emerald-600/10 dark:hover:bg-white/5'}`}>
               <GraduationCap size={18} /> Teacher Dashboard
            </button>
          </aside>

          <div className="flex-1 overflow-x-hidden relative">
            {currentView === "workspace" ? (
              <>
                {/* PREMIUM MARKETING & HERO BRAND SECTION */}
        <div className="relative w-full overflow-hidden py-12 md:py-16 px-4 border-b border-paper-border dark:border-paper-dark-border bg-gradient-to-b from-[#FFFDF9] to-[#FAF7F0] dark:from-[#1A1917] dark:to-[#141311]" id="brand-hero-billboard">
          {/* Subtle notebook lines backing */}
          <div className="absolute inset-0 bg-notebook-ruled opacity-[0.03] dark:opacity-[0.01]" />
          
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
            {/* Left promo graphics logo centerpiece with neon backlights */}
            <div className="md:col-span-5 flex justify-center relative">
              {/* Premium Glassmorphism circular plate background */}
              <div className="absolute inset-0 m-auto w-64 h-64 rounded-full bg-white/30 dark:bg-black/25 backdrop-blur-md border border-white/20 dark:border-white/5 shadow-2xl" />
              <div className="absolute inset-0 m-auto w-72 h-72 rounded-full bg-gradient-to-r from-[#D9A441]/10 to-[#0F4C5C]/10 blur-xl animate-pulse" />
              
              <LuminaLogo size={240} showText={true} className="relative z-10 transform hover:scale-[1.03] transition-transform duration-300" />
            </div>

            {/* Right text pitches columns */}
            <div className="md:col-span-7 space-y-5 text-center md:text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#0F4C5C]/5 dark:bg-[#FAF8F3]/5 border border-[#0F4C5C]/10 dark:border-white/10 rounded-full text-[10px] font-mono tracking-widest font-extrabold text-[#0F4C5C] dark:text-amber-400">
                <Star size={11} className="fill-current" /> WORLD'S #1 AI MATHEMATICS PLATFORM
              </div>

              <div className="space-y-3">
                <h1 className="font-display font-medium text-4xl sm:text-5xl text-[#0F4C5C] dark:text-[#FCFAF2] leading-tight tracking-tight">
                  Learn. Solve.<br className="hidden sm:inline" /> <span className="font-extrabold text-[#D9A441]">Understand.</span>
                </h1>
                <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-xl">
                  LUMINA is an academic-luxury mathematics solver that does not just print dry answers. It acts like a patient, elite personal Math Lecturer, explaining standard and intricate math problems with breathtaking LaTeX and interactive coordinate graphing.
                </p>
              </div>

              {/* Surrounding high fidelity bullet features lists */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-lg text-xs font-medium">
                {[
                  "Scan & Solve with Camera Snap",
                  "Warm Lecturer-Style Step Breakdown",
                  "Interactive 2D Chart Coordinate Plotting",
                  "Elite LaTeX Mathematical Formats",
                  "Understand Core Concepts Faster"
                ].map((pt, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                    <div className="w-4 h-4 rounded-full bg-[#D9A441]/10 text-[#D9A441] flex items-center justify-center shrink-0">
                      <Check size={10} strokeWidth={3} />
                    </div>
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
              
              {/* Trust badges */}
              <div className="pt-2 flex items-center justify-center md:justify-start gap-4 text-[10px] font-mono text-slate-400 border-t border-dashed border-slate-300 dark:border-slate-800">
                <span className="flex items-center gap-1"><ShieldCheck size={12} className="text-[#0F4C5C] dark:text-amber-500" /> 100% Rigorous Derivation</span>
                <span className="flex items-center gap-1"><Heart size={12} className="text-red-400 fill-current" /> Designed with Student Care</span>
              </div>
            </div>
          </div>
        </div>

        {/* WORKSPACE AREA STAGE */}
        <main className="max-w-7xl w-full mx-auto p-4 md:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8" id="classroom-main-stage">
          
          {/* SCRATCHPAD LEFT COLUMN (5 columns) */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-start" id="notebook-left-stage">
            
            {/* Notepad Scratchpad input card */}
            <div className={`rounded-3xl border p-5 md:p-6 shadow-md transition-all duration-500 relative overflow-hidden ${
              engineMode === "ai"
                ? "ai-glow-activated border-[#D9A441]/60 bg-[#FDFBF7] dark:bg-[#1E1C18]"
                : theme === "dark" 
                ? "border-paper-dark-border bg-[#1C1B19]" 
                : "border-paper-border bg-[#FCFAF2]"
            }`} id="input-notepad-card font-sans">
              
              {/* Top luxury paper bind element */}
              <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-[#0F4C5C] via-[#D9A441] to-[#0F4C5C]" />

              <div className="flex items-center justify-between pb-3.5 border-b border-dashed border-slate-300 dark:border-slate-800 mb-4 gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex items-center gap-1.5">
                    <FileText className="text-[#0F4C5C] dark:text-amber-500" size={15} />
                    <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">Blackboard</h3>
                  </div>

                  {/* Clean Sinhala Mode Toggle switch */}
                  <button
                    type="button"
                    onClick={() => {
                      if (languageMode === "english") setLanguageMode("sinhala");
                      else if (languageMode === "sinhala") setLanguageMode("tamil");
                      else setLanguageMode("english");
                    }}
                    className={`px-2 py-0.5 rounded-lg border text-[9px] font-mono transition-all flex items-center gap-1 cursor-pointer select-none ${
                      languageMode !== "english"
                        ? "bg-[#D9A441]/10 border-[#D9A441] text-[#D9A441] font-bold"
                        : "bg-transparent border-slate-300 dark:border-slate-700 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                    }`}
                    title="Toggle language mode"
                  >
                    <span className={`w-1 h-1 rounded-full ${languageMode !== "english" ? "bg-[#D9A441] animate-pulse" : "bg-slate-400"}`} />
                    {languageMode.toUpperCase()}
                  </button>
                </div>

                <div className="flex bg-[#0F4C5C]/5 p-0.5 rounded-lg border border-[#0F4C5C]/10 dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => setEngineMode("standard")}
                    className={`px-2 py-0.5 rounded text-[10px] font-mono tracking-wide transition cursor-pointer ${
                      engineMode === "standard" 
                        ? "bg-[#0F4C5C] text-white font-semibold" 
                        : "text-slate-500 hover:text-slate-700 dark:hover:text-amber-200"
                    }`}
                    title="Flash prompt calculation"
                  >
                    Flash
                  </button>
                  <button
                    type="button"
                    onClick={() => setEngineMode("pro")}
                    className={`px-2 py-0.5 rounded text-[10px] font-mono tracking-wide transition cursor-pointer ${
                      engineMode === "pro" 
                        ? "bg-[#0F4C5C] text-white font-semibold" 
                        : "text-slate-500 hover:text-slate-700 dark:hover:text-amber-200"
                    }`}
                    title="Intelligent deep derivations"
                  >
                    Pro Solver
                  </button>
                  <button
                    type="button"
                    onClick={() => setEngineMode("ai")}
                    className={`px-2 py-0.5 rounded text-[10px] font-mono tracking-wide transition cursor-pointer flex items-center gap-0.5 ${
                      engineMode === "ai" 
                        ? "bg-[#D9A441] text-white font-semibold shadow-sm" 
                        : "text-slate-500 hover:text-slate-700 dark:hover:text-amber-200"
                    }`}
                    title="Real-time interactive lecture stream"
                  >
                    <GraduationCap size={9} className="animate-pulse" />
                    AI Prof Mode
                  </button>
                </div>
              </div>

              {/* Error prompt */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-4 p-3.5 border rounded-2xl bg-red-100/40 border-red-300 dark:bg-red-950/20 dark:border-red-950/25 text-xs text-red-700 dark:text-red-400 flex items-start gap-2.5"
                  id="error-feedback-alert"
                >
                  <AlertCircle size={16} className="text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block">Classroom helper alert</span>
                    <span className="opacity-95">{error}</span>
                  </div>
                </motion.div>
              )}

              {/* Solver forms */}
              <form onSubmit={handleFormSubmit} className="space-y-4">
                
                {/* Subject Selector toggling */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-mono tracking-wider font-bold text-slate-500">
                    Select Topic Field
                  </label>
                  <div className="grid grid-cols-5 gap-1 text-[9px] sm:text-[10px] font-mono">
                    {["Algebra", "Calculus", "Geometry", "Trig", "Statistics"].map((sub) => {
                      const isSelected = subjectContext === sub || (sub === "Trig" && subjectContext === "Trigonometry");
                      return (
                        <button
                          key={sub}
                          type="button"
                          onClick={() => setSubjectContext(sub === "Trig" ? "Trigonometry" : sub)}
                          className={`py-1.5 px-0.5 rounded-lg border text-center transition cursor-pointer ${
                            isSelected
                              ? "bg-[#0F4C5C]/10 border-[#0F4C5C] text-[#0F4C5C] dark:text-amber-400 dark:border-amber-500 font-bold"
                              : theme === "dark"
                                ? "bg-[#141311] border-paper-dark-border text-slate-400 hover:bg-[#1E1D1B]"
                                : "bg-slate-50 border-paper-border text-slate-600 hover:bg-[#EADCBA]/20"
                          }`}
                        >
                          {sub}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Multimodal Photo Scanning component */}
                <div className={`p-4 rounded-2xl border transition-colors ${
                  theme === "dark" ? "bg-[#141311] border-paper-dark-border" : "bg-white border-paper-border"
                }`} id="camera-scan-panel">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-slate-500 flex items-center gap-1.5">
                      <Camera size={13} className="text-[#D9A441]" /> PHOTO MATH SCANNER (OCR)
                    </span>
                    
                    {isCameraActive ? (
                      <button
                        type="button"
                        onClick={stopCamera}
                        className="text-[10px] font-mono text-red-600 hover:text-red-500 flex items-center gap-1 cursor-pointer"
                      >
                        <VideoOff size={11} /> Cancel Video
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={startCamera}
                        className="text-[10px] font-mono text-[#0F4C5C] dark:text-amber-400 hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <Video size={11} /> Access Camera
                      </button>
                    )}
                  </div>

                  {/* Video viewport stream or photo captures */}
                  {isCameraActive ? (
                    <div className="relative rounded-xl overflow-hidden bg-black aspect-video border border-slate-700/50 flex flex-col justify-end">
                      <video 
                        ref={videoRef} 
                        autoPlay 
                        playsInline 
                        className="absolute inset-0 w-full h-full object-cover" 
                      />
                      <div className="relative z-10 p-3 bg-gradient-to-t from-black/80 to-transparent flex justify-center">
                        <button
                          type="button"
                          onClick={capturePhoto}
                          className="py-1.5 px-4 rounded-xl bg-[#D9A441] hover:bg-amber-500 text-white font-mono text-[10px] uppercase tracking-wider font-bold transition shadow-lg flex items-center gap-1 cursor-pointer"
                        >
                          <Camera size={12} /> Capture Sheet Frame
                        </button>
                      </div>
                    </div>
                  ) : uploadedImage ? (
                    <div className="relative rounded-xl overflow-hidden bg-slate-900 border border-[#D9A441]/30 aspect-video flex items-center justify-center">
                      <img 
                        src={uploadedImage} 
                        alt="Captured blackboard math" 
                        className="w-full h-full object-contain" 
                        referrerPolicy="no-referrer"
                      />
                      <button
                        type="button"
                        onClick={() => setUploadedImage(null)}
                        className="absolute top-2 right-2 p-1.5 rounded-full bg-black/60 hover:bg-black/80 text-white transition z-10 cursor-pointer"
                        title="Remove scanned picture"
                      >
                        <X size={14} />
                      </button>
                      
                      <div className="absolute bottom-2 left-2 right-2 bg-black/70 p-2 rounded-xl flex items-center justify-between gap-2 border border-white/5 z-10">
                        <span className="text-[9px] font-mono text-amber-300">
                          {isOcrScanning ? "Extracting math equations..." : "Vision frame loaded."}
                        </span>
                        <button
                          type="button"
                          disabled={isOcrScanning}
                          onClick={handleScanImage}
                          className="py-1 px-3 rounded-lg bg-[#0F4C5C] hover:bg-[#0aa4bc] disabled:bg-slate-700 text-white font-mono text-[9px] uppercase tracking-wider font-bold transition flex items-center gap-1 cursor-pointer"
                        >
                          {isOcrScanning ? (
                            <>
                              <RefreshCw size={9} className="animate-spin" />
                              Scanning...
                            </>
                          ) : (
                            <>
                              <Sparkles size={9} className="text-amber-300 animate-pulse" />
                              Scan Math Formula
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div 
                      onClick={() => fileInputRef.current?.click()}
                      className="border-2 border-dashed border-slate-300 dark:border-slate-800 rounded-xl p-4 text-center cursor-pointer hover:border-[#D9A441]/40 transition group flex flex-col items-center justify-center space-y-2 bg-slate-50/50 dark:bg-black/10"
                    >
                      <Upload className="text-slate-400 group-hover:text-[#D9A441] transition" size={18} />
                      <div className="space-y-0.5">
                        <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">Snap Homework Photo or Select Image</p>
                        <p className="text-[9px] text-slate-400 font-mono">Passes visual print or handwriting directly to Gemini Vision API</p>
                      </div>
                      <input 
                        type="file" 
                        ref={fileInputRef} 
                        onChange={handleFileChange} 
                        accept="image/*" 
                        className="hidden" 
                      />
                    </div>
                  )}
                </div>

                {/* Problem string text editor */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label htmlFor="equation-textarea" className="text-[10px] uppercase font-mono tracking-wider font-bold text-slate-500">
                      Problem Expression String
                    </label>
                    {uploadedImage && <span className="text-[9px] font-mono text-[#D9A441] font-bold uppercase">Combined Image Active</span>}
                  </div>
                  <div className={`relative border rounded-xl overflow-hidden transition-all ${
                    theme === "dark" 
                      ? "bg-[#141311] border-paper-dark-border focus-within:border-amber-500/50" 
                      : "bg-white border-paper-border focus-within:border-amber-600/50"
                  }`}>
                    <textarea
                      id="equation-textarea"
                      ref={textareaRef}
                      rows={2}
                      value={problemInput}
                      onChange={(e) => setProblemInput(e.target.value)}
                      placeholder={uploadedImage ? "(Optional) Focus detail directions..." : "e.g. integrate(3x^2 - 4x) dx from 1 to 5"}
                      className={`w-full font-mono text-sm p-3 bg-transparent resize-none border-0 focus:ring-0 focus:outline-none transition-all ${
                        theme === "dark" ? "text-slate-100 placeholder-slate-700" : "text-slate-900 placeholder-slate-400"
                      }`}
                    />
                    {problemInput && (
                      <button
                        type="button"
                        onClick={() => setProblemInput("")}
                        className="absolute right-3 bottom-3 p-1 rounded bg-slate-100 dark:bg-white/5 text-slate-400 hover:text-slate-200 transition cursor-pointer"
                        title="Remove values"
                      >
                        <X size={11} />
                      </button>
                    )}
                  </div>
                </div>

                {/* Mathematical live markup rendering preview */}
                {problemInput && !uploadedImage && (
                  <div className="p-3 rounded-xl border border-dashed border-[#D9A441]/20 text-center bg-[#D9A441]/5">
                    <span className="text-[9px] uppercase tracking-wider font-mono text-slate-400 block mb-0.5">KaTeX Parsing Check</span>
                    <div className="text-xs text-[#0F4C5C] dark:text-amber-400 font-medium overflow-x-auto py-1">
                      <LaTexRenderer math={problemInput} />
                    </div>
                  </div>
                )}

                {/* Virtual classroom keys panel assistant */}
                <div className="space-y-1.5 border-t border-slate-200 dark:border-slate-800 pt-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-slate-500">Academic Symbols Assistant</span>
                    
                    <div className="flex gap-1 bg-amber-500/10 p-0.5 rounded-lg border border-amber-500/15">
                      {(["basic", "calculus", "trig"] as const).map((tab) => (
                        <button
                          key={tab}
                          type="button"
                          onClick={() => setActiveTab(tab)}
                          className={`text-[9px] px-1.5 py-0.5 rounded capitalize font-mono transition cursor-pointer ${
                            activeTab === tab 
                              ? "bg-[#0F4C5C] text-white font-medium" 
                              : "text-[#0F4C5C] dark:text-amber-400 hover:text-[#D9A441]"
                          }`}
                        >
                          {tab}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Keyboard grid */}
                  <div className="grid grid-cols-4 gap-1.5 bg-slate-50 dark:bg-black/20 p-2.5 rounded-2xl border border-slate-250 dark:border-paper-dark-border">
                    {VIRTUAL_KEYBOARD_KEYS.filter(key => key.category === activeTab || key.category === "basic").slice(0, 8).map((key, kIdx) => (
                      <button
                        key={kIdx}
                        type="button"
                        onClick={() => insertSymbol(key.insertText)}
                        className={`py-1.5 rounded-lg text-[11px] font-mono transition flex flex-col items-center justify-center cursor-pointer ${
                          theme === "dark"
                            ? "bg-[#22211E] border border-paper-dark-border text-amber-300 hover:bg-slate-800"
                            : "bg-white border border-paper-border text-slate-700 hover:bg-slate-50 shadow-sm"
                        }`}
                        title={key.description}
                      >
                        {key.latex ? (
                          <span className="scale-90"><LaTexRenderer math={key.latex} /></span>
                        ) : (
                          <span>{key.label}</span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Solving Trigger CTA Button */}
                <button
                  type="submit"
                  id="solve-equation-action"
                  disabled={solving}
                  className="w-full relative overflow-hidden group py-3.5 px-6 rounded-2xl font-bold font-display text-xs text-white tracking-widest flex items-center justify-center gap-2.5 transition transform active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none cursor-pointer shadow-md"
                >
                  <div className="absolute inset-0 bg-[#0F4C5C] hover:bg-[#07242C] transition-all" />
                  {solving && <div className="absolute inset-0 bg-gradient-to-r from-[#0F4C5C] via-[#D9A441] to-[#0F4C5C] animate-pulse" />}
                  
                  <div className="relative z-10 flex items-center justify-center gap-2">
                    {solving ? (
                      <>
                        <RefreshCw className="animate-spin text-white shrink-0" size={13} />
                        <span className="uppercase text-[10px] tracking-widest font-semibold">Tutor Computing Solutions...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="animate-pulse shrink-0 text-[#D9A441]" size={13} />
                        <span className="uppercase text-[10px] tracking-widest font-semibold">ASK LUMINA MATH LECTURER</span>
                      </>
                    )}
                  </div>
                </button>

              </form>
            </div>

            {/* QUICK PRESET TO EXERCISE LESSONS */}
            <div className={`p-5 rounded-3xl border transition shadow-sm ${
              theme === "dark" 
                ? "border-paper-dark-border bg-[#1C1B19]/90" 
                : "border-paper-border bg-[#FCFAF2]/85"
            }`} id="presets-module">
              <span className="text-[10px] uppercase tracking-wider font-mono text-slate-500 font-bold mb-3 block flex items-center gap-1">
                <BookOpen size={12} className="text-[#0F4C5C]" /> Lesson Exercises Presets
              </span>
              <div className="grid grid-cols-1 gap-2 max-h-[160px] overflow-y-auto pr-1">
                {MATH_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    onClick={() => handleLaunchPreset(preset)}
                    className={`w-full text-left p-2.5 rounded-xl border transition cursor-pointer flex items-center justify-between gap-3 text-xs ${
                      problemInput === preset.problem && !uploadedImage
                        ? "bg-[#0F4C5C]/10 border-[#0F4C5C] text-[#0F4C5C]"
                        : theme === "dark"
                          ? "bg-[#141311] border-paper-dark-border text-slate-300 hover:border-slate-800"
                          : "bg-white border-paper-border text-slate-700 hover:bg-[#EADCBA]/20"
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-xs tracking-tight">{preset.topic}</p>
                      <p className="text-[9px] text-slate-400 truncate">{preset.description}</p>
                    </div>
                    <div className="shrink-0 scale-90">
                      <LaTexRenderer math={preset.displayProblem} className="text-[#0F4C5C]" />
                    </div>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* LECTURER VISUAL CHALKBOARD PANEL RIGHT COLUMN (7 columns) */}
          <div className="lg:col-span-7 space-y-6 flex flex-col justify-start" id="notebook-right-stage">
            
            {/* Coordinates graphing view */}
            <div>
              <MathGrapher config={activeResponse?.graphConfig} />
            </div>

            {/* Blackboard bindings response cards */}
            <div className={`rounded-3xl border p-5 md:p-6 shadow-md notebook-binder-line flex-1 flex flex-col justify-stretch min-h-[380px] relative ${
              theme === "dark" 
                ? "border-paper-dark-border bg-[#1C1B19]" 
                : "border-paper-border bg-[#FDFBF7]"
            }`} id="chalkboard-target">

              {/* Binder decorations header */}
              <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-dashed border-slate-300 dark:border-slate-800 shrink-0">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#0F4C5C] dark:bg-amber-500 animate-pulse" />
                  <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">Lecturer Chalkboard Response</h3>
                </div>

                {activeResponse && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleSolve(undefined, undefined, "simpler")}
                      className="px-2.5 py-1 text-[10px] font-mono border border-paper-border dark:border-paper-dark-border bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 rounded-lg hover:bg-amber-100 dark:hover:bg-amber-900/40 transition flex items-center gap-1 cursor-pointer"
                      title="Explain this problem again but simpler"
                    >
                      <Sparkles size={11} />
                      <span>Explain Simpler</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopyLatex(activeResponse.finalAnswer)}
                      className="px-2.5 py-1 text-[10px] font-mono border border-paper-border dark:border-paper-dark-border bg-slate-50 dark:bg-black/30 rounded-lg hover:bg-slate-100 transition flex items-center gap-1 cursor-pointer"
                      title="Copy Latex equations"
                    >
                      {copiedIndicator ? <Check size={11} className="text-emerald-500 font-bold" /> : <Clipboard size={11} />}
                      <span>{copiedIndicator ? "Copied" : "Copy Solution"}</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Dynamic explanations renderer */}
              <AnimatePresence mode="wait">
                {solving && !streamedResponseText ? (
                  <motion.div
                    key="chalkboard-loading-stage"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-20 text-center space-y-4 flex flex-col items-center justify-center flex-1"
                  >
                    <div className="relative">
                      <div className="w-14 h-14 rounded-full border-2 border-[#D9A441]/20 border-t-[#D9A441] animate-spin" />
                      <Sparkles className="absolute inset-0 m-auto text-[#D9A441]" size={18} />
                    </div>
                    <div className="max-w-sm px-4">
                      <p className="font-display font-medium italic text-slate-700 dark:text-slate-200 text-sm">"{loadingMessage}"</p>
                      <p className="text-[10px] text-slate-400 font-mono mt-2">Patience leads to mathematical mastery.</p>
                    </div>
                  </motion.div>
                ) : streamedResponseText ? (
                  <motion.div
                    key="chalkboard-streaming-stage"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-4 flex-1 flex flex-col"
                  >
                    {/* Course headers */}
                    <div className="flex items-center justify-between text-[10px] font-mono bg-[#EADCBA]/20 p-2.5 rounded-xl border border-[#D9A441]/20">
                      <span className="text-[#0F4C5C] dark:text-[#FFE082] font-bold uppercase tracking-wide">
                        AI PROFESSOR TUTORING SESSION
                      </span>
                      {solving && (
                        <span className="text-[#D9A441] animate-pulse flex items-center gap-1 font-semibold">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
                          Lecturer is writing...
                        </span>
                      )}
                    </div>

                    {/* Left red binder margin highlighting text problem description */}
                    {problemInput && (
                      <div className="pl-11 pr-2 italic text-xs text-slate-400 dark:text-slate-500 font-display">
                        Topic: "{subjectContext}" • Active Scanning: "{problemInput || "Image Scan"}"
                      </div>
                    )}

                    {/* Stream display element */}
                    <div className="pl-11 pr-2 overflow-y-auto max-h-[450px]">
                      <StreamRenderer text={streamedResponseText} />
                    </div>
                  </motion.div>
                ) : activeResponse ? (
                  <motion.div
                    key="chalkboard-[#FAF7F0] response"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-4 flex-1 flex flex-col"
                  >
                    {/* Course headers */}
                    <div className="flex items-center justify-between text-[10px] font-mono bg-[#0F4C5C]/5 p-2 rounded-xl border border-[#0F4C5C]/10">
                      <span className="text-[#0F4C5C] dark:text-amber-400 font-bold">
                        LECTURE UNIT: {activeResponse.subject} ({activeResponse.topic})
                      </span>
                      <span className="text-slate-500">Calculated steps: {activeResponse.steps.length}</span>
                    </div>

                    {/* Left red binder margin highlighting text problem description */}
                    {activeResponse.problem && (
                      <div className="pl-11 pr-2 italic text-xs text-slate-400 dark:text-slate-500 font-display">
                        Scanning Request: "{activeResponse.problem}"
                      </div>
                    )}

                    {/* Core Verdict answer banners */}
                    <div className="pl-11 pr-2 space-y-2 relative" id="lecturer-final-verdict">
                      
                      {/* Interactive block */}
                      <div className="p-4 rounded-xl border border-[#D9A441]/20 bg-[#D9A441]/5 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-[#D9A441]/5 rounded-full blur-xl" />
                        <span className="text-[9px] uppercase font-mono tracking-wider text-[#0F4C5C] dark:text-amber-400 font-extrabold block">Lecturer's Core Verdict</span>
                        <div className="font-display font-bold text-lg sm:text-xl text-[#0F4C5C] dark:text-[#FBBF24] py-1 overflow-x-auto text-center">
                          <LaTexRenderer math={activeResponse.finalAnswer} block={true} />
                        </div>
                      </div>
                    </div>

                    {/* Step-by-Step Lecturer explanations */}
                    <div className="space-y-3.5 max-h-[350px] overflow-y-auto pr-1">
                      <span className="pl-11 text-[9px] uppercase font-mono tracking-wider font-extrabold text-slate-400 block">Classroom Step Breakdown</span>
                      
                      {activeResponse.steps.map((step, sIdx) => {
                        const isExpanded = !!expandedStep[sIdx];
                        return (
                          <div 
                            key={sIdx} 
                            className="pl-11 pr-2 transition-all hover:scale-[1.002]"
                          >
                            <div className={`rounded-xl border ${
                              isExpanded 
                                ? "border-[#0F4C5C]/20 bg-[#0F4C5C]/5" 
                                : "border-slate-200 dark:border-paper-dark-border bg-slate-50/20 dark:bg-black/10"
                            }`}>
                              {/* Accordion trigger buttons */}
                              <button
                                type="button"
                                onClick={() => setExpandedStep(prev => ({ ...prev, [sIdx]: !prev[sIdx] }))}
                                className="w-full flex items-center justify-between p-3.5 text-left focus:outline-none cursor-pointer"
                              >
                                <div className="flex items-center gap-2 min-w-0">
                                  <span className="w-5 h-5 rounded-full bg-[#0F4C5C]/10 text-[#0F4C5C] dark:bg-amber-500/20 dark:text-amber-400 font-mono text-[10px] flex items-center justify-center shrink-0">
                                    {sIdx + 1}
                                  </span>
                                  <span className="font-display text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">{step.title}</span>
                                </div>
                                <ChevronRight size={13} className={`text-slate-400 transition-transform ${isExpanded ? "rotate-90" : ""}`} />
                              </button>

                              {/* Accordion Details */}
                              {isExpanded && (
                                <div className="px-3.5 pb-3.5 pt-0.5 space-y-2.5 border-t border-dashed border-slate-200 dark:border-slate-800">
                                  {/* Formula frame */}
                                  <div className="p-3.5 rounded-lg border border-white/5 overflow-x-auto text-center font-mono py-1.5 bg-[#141311]">
                                    <LaTexRenderer math={step.latex} block={true} className="text-amber-400" />
                                  </div>
                                  {/* Warm explanations */}
                                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 pt-1">
                                    {step.explanation}
                                  </p>
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                  </motion.div>
                ) : (
                  <motion.div
                    key="chalkboard-idle-stage"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="py-16 text-center space-y-4 max-w-sm mx-auto flex flex-col items-center justify-center flex-1 pl-11"
                  >
                    <div className="w-12 h-12 rounded-full bg-[#0F4C5C]/5 border border-[#0F4C5C]/15 flex items-center justify-center text-[#0F4C5C] dark:text-amber-400">
                      <Calculator size={22} className="animate-pulse" />
                    </div>
                    <div>
                      <h4 className="font-display font-medium text-sm text-slate-800 dark:text-slate-200">Scratchpad awaiting assignments</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mt-1.5 font-sans">
                        Please type your formula in the scratchpad, choose a math preset lesson, or snap a homework sheet scan. Our personal lecturer is ready to draft step-by-step guidance.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>

            {/* Historical list */}
            {history.length > 0 && (
              <div className={`p-4 rounded-3xl border transition shadow-sm ${
                theme === "dark" 
                  ? "border-paper-dark-border bg-[#1C1B19]/80" 
                  : "border-paper-border bg-white"
              }`} id="timeline-stack">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-dashed border-slate-300 dark:border-slate-800">
                  <span className="text-[10px] uppercase tracking-wider font-mono text-slate-500 font-bold flex items-center gap-1.5">
                    <History size={12} className="text-[#0F4C5C]" /> Notebook History log
                  </span>
                  <button
                    onClick={handleClearHistory}
                    className="text-[9px] hover:text-red-500 text-slate-400 flex items-center gap-0.5 cursor-pointer font-mono font-medium"
                    title="Clear history logs"
                  >
                    <Trash2 size={10} /> Clean Slate
                  </button>
                </div>

                <div className="flex gap-2 overflow-x-auto py-1 scrollbar-thin whitespace-nowrap">
                  {history.map((hist) => (
                    <button
                      key={hist.id}
                      onClick={() => handleLoadHistoryItem(hist)}
                      className={`px-3 py-1.5 rounded-xl border text-[11px] font-mono transition cursor-pointer flex items-center gap-2 ${
                        activeResponse?.problem === hist.problem
                          ? "bg-[#0F4C5C]/10 border-[#0F4C5C] text-[#0F4C5C] dark:text-amber-300 font-semibold"
                          : theme === "dark"
                            ? "bg-[#141311] border-paper-dark-border text-slate-400 hover:border-slate-800"
                            : "bg-slate-50 border-paper-border text-slate-600 hover:bg-[#EADCBA]/20"
                      }`}
                    >
                      <span className="text-[8px] bg-amber-500/10 text-amber-800 px-1 py-0.5 rounded font-bold uppercase tracking-wider">{hist.subject}</span>
                      <span className="truncate max-w-[120px]">{hist.problem}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

          </div>

        </main>
              </>
            ) : (
              <Dashboards view={currentView} theme={theme} />
            )}
          </div>
        </div>

        <footer className={`border-t py-6 text-center text-[10px] font-mono transition-colors ${
          theme === "dark" 
            ? "border-paper-dark-border bg-paper-darker text-slate-600" 
            : "border-paper-border bg-[#FAF7F0] text-slate-500"
        }`} id="classroom-footer">
          <span>LUMINA MATH ACADEMY • PREMIER GRAPHING WORKSPACE • POWERED BY COGENT THINKING LABS © 2026</span>
        </footer>

      </div>
    </div>
  );
}
