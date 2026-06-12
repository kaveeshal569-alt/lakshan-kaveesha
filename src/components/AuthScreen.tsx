import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Lock, User, Github, ArrowRight, BookOpen, Key, ChevronLeft } from "lucide-react";
import LuminaLogo from "./LuminaLogo";

import { UserProfile } from "../types";

type AuthMode = "login" | "signup" | "forgot_password";

interface AuthScreenProps {
  onLogin: (user: UserProfile) => void;
  onGuest: () => void;
  theme: "light" | "dark";
}

export default function AuthScreen({ onLogin, onGuest, theme }: AuthScreenProps) {
  const [mode, setMode] = useState<AuthMode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate network request
    setTimeout(() => {
      setIsLoading(false);
      if (mode === "login" || mode === "signup") {
        onLogin({ email, name: name || "Student", role: "free" });
      } else {
        setMode("login");
      }
    }, 1200);
  };

  const isDark = theme === "dark";

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-colors duration-500 overflow-hidden ${
      isDark ? "bg-[#181715] text-slate-200" : "bg-[#FAF8F3] text-slate-800"
    }`}>
      {/* Background Ornaments */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className={`absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full blur-[120px] transition-colors duration-1000 ${
          isDark ? "bg-[#0F4C5C]/20" : "bg-[#0F4C5C]/10"
        }`} />
        <div className={`absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full blur-[120px] transition-colors duration-1000 ${
          isDark ? "bg-[#D9A441]/10" : "bg-[#D9A441]/10"
        }`} />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`relative w-full max-w-md p-8 md:p-10 rounded-3xl shadow-2xl backdrop-blur-xl border ${
          isDark 
            ? "bg-[#22211E]/80 border-white/5 shadow-black/50" 
            : "bg-white/80 border-[#0F4C5C]/10 shadow-[#0F4C5C]/5"
        }`}
      >
        <div className="flex justify-center mb-8">
          <LuminaLogo theme={theme} />
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {mode === "signup" && (
              <motion.div
                key="name"
                initial={{ opacity: 0, height: 0, scale: 0.95 }}
                animate={{ opacity: 1, height: "auto", scale: 1 }}
                exit={{ opacity: 0, height: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-slate-500 ml-1">Full Name</label>
                  <div className={`flex items-center px-4 py-3 rounded-2xl border transition-colors ${
                    isDark ? "bg-black/20 border-white/10 focus-within:border-[#D9A441]" : "bg-white border-slate-200 focus-within:border-[#0F4C5C]"
                  }`}>
                    <User size={18} className="text-slate-400 mr-3" />
                    <input 
                      type="text" 
                      placeholder="Jane Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="bg-transparent w-full outline-none text-sm border-none ring-0"
                      required
                    />
                  </div>
                </div>
              </motion.div>
            )}

            <motion.div key="email" layout>
              <div className="space-y-1.5">
                <label className="text-xs font-mono text-slate-500 ml-1">Email Address</label>
                <div className={`flex items-center px-4 py-3 rounded-2xl border transition-colors ${
                  isDark ? "bg-black/20 border-white/10 focus-within:border-[#D9A441]" : "bg-white border-slate-200 focus-within:border-[#0F4C5C]"
                }`}>
                  <Mail size={18} className="text-slate-400 mr-3" />
                  <input 
                    type="email" 
                    placeholder="student@university.edu"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-transparent w-full outline-none text-sm border-none ring-0"
                    required
                  />
                </div>
              </div>
            </motion.div>

            {(mode === "login" || mode === "signup") && (
              <motion.div
                key="password"
                initial={{ opacity: 0, height: 0, scale: 0.95 }}
                animate={{ opacity: 1, height: "auto", scale: 1 }}
                exit={{ opacity: 0, height: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <div className="space-y-1.5 mt-4">
                  <div className="flex justify-between items-end">
                    <label className="text-xs font-mono text-slate-500 ml-1">Password</label>
                    {mode === "login" && (
                      <button 
                        type="button" 
                        onClick={() => setMode("forgot_password")}
                        className="text-[10px] font-medium text-[#0F4C5C] dark:text-[#D9A441] hover:underline"
                      >
                        Forgot password?
                      </button>
                    )}
                  </div>
                  <div className={`flex items-center px-4 py-3 rounded-2xl border transition-colors ${
                    isDark ? "bg-black/20 border-white/10 focus-within:border-[#D9A441]" : "bg-white border-slate-200 focus-within:border-[#0F4C5C]"
                  }`}>
                    <Lock size={18} className="text-slate-400 mr-3" />
                    <input 
                      type="password" 
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="bg-transparent w-full outline-none text-sm border-none ring-0"
                      required
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="pt-4">
            <button 
              type="submit" 
              disabled={isLoading}
              className={`w-full py-3.5 rounded-2xl flex items-center justify-center gap-2 font-medium transition-all ${
                isLoading ? "opacity-70 cursor-not-allowed" : "hover:scale-[1.02] active:scale-[0.98]"
              } ${
                isDark ? "bg-[#D9A441] text-black shadow-[0_4px_20px_rgba(217,164,65,0.3)]" : "bg-[#0F4C5C] text-white shadow-[0_4px_20px_rgba(15,76,92,0.2)]"
              }`}
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : mode === "login" ? (
                <>Sign In <ArrowRight size={18} /></>
              ) : mode === "signup" ? (
                <>Create Account <ArrowRight size={18} /></>
              ) : (
                <>Send Reset Link <Key size={18} /></>
              )}
            </button>
          </div>
        </form>

        <div className="my-8 flex items-center">
          <div className={`flex-1 border-t ${isDark ? "border-white/10" : "border-slate-200"}`} />
          <span className="px-4 text-xs font-mono text-slate-400">OR CONTINUE WITH</span>
          <div className={`flex-1 border-t ${isDark ? "border-white/10" : "border-slate-200"}`} />
        </div>

        <div className="grid grid-cols-2 gap-3 mb-8">
          <button className={`flex items-center justify-center gap-2 py-3 rounded-2xl border transition-all hover:scale-[1.02] active:scale-[0.98] ${
            isDark ? "bg-black/20 border-white/10 hover:bg-black/40" : "bg-white border-slate-200 hover:bg-slate-50"
          }`}>
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            <span className="text-sm font-medium">Google</span>
          </button>
          <button className={`flex items-center justify-center gap-2 py-3 rounded-2xl border transition-all hover:scale-[1.02] active:scale-[0.98] ${
            isDark ? "bg-black/20 border-white/10 hover:bg-black/40" : "bg-white border-slate-200 hover:bg-slate-50"
          }`}>
            <Github size={18} />
            <span className="text-sm font-medium">GitHub</span>
          </button>
        </div>

        <div className="flex flex-col items-center gap-4">
          <button 
            type="button"
            onClick={onGuest}
            className={`text-sm font-medium flex items-center gap-2 transition-colors ${
              isDark ? "text-slate-400 hover:text-white" : "text-slate-500 hover:text-slate-900"
            }`}
          >
            <BookOpen size={16} /> Continue as Guest
          </button>

          {mode === "login" ? (
            <p className="text-sm text-slate-500">
              Don't have an account?{" "}
              <button onClick={() => setMode("signup")} className="font-medium text-[#0F4C5C] dark:text-[#D9A441] hover:underline">
                Sign up
              </button>
            </p>
          ) : mode === "signup" ? (
            <p className="text-sm text-slate-500">
              Already have an account?{" "}
              <button onClick={() => setMode("login")} className="font-medium text-[#0F4C5C] dark:text-[#D9A441] hover:underline">
                Sign in
              </button>
            </p>
          ) : (
            <button onClick={() => setMode("login")} className="text-sm font-medium flex items-center gap-1 text-[#0F4C5C] dark:text-[#D9A441] hover:underline">
              <ChevronLeft size={16} /> Back to Sign in
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
}
