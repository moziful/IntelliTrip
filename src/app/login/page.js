"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { 
  LuMail, 
  LuLock, 
  LuGlobe, 
  LuChevronRight,
  LuCircleAlert,
  LuSparkles,
  LuChrome,
  LuEye,
  LuEyeOff
} from "react-icons/lu";

export default function LoginPage() {
  const { login, demoLogin } = useAuth();
  const router = useRouter();
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isDemoLoading, setIsDemoLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const res = await login(email, password);
      if (res?.error) {
        setError(res.error.message || "Invalid credentials.");
      } else {
        router.push("/");
        router.refresh();
      }
    } catch (err) {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoClick = async () => {
    setError("");
    setIsDemoLoading(true);

    try {
      const res = await demoLogin();
      if (res?.error) {
        setError(res.error.message || "Demo login failed.");
      } else {
        router.push("/");
        router.refresh();
      }
    } catch (err) {
      setError(err.message || "An unexpected error occurred during demo login.");
    } finally {
      setIsDemoLoading(false);
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center py-16 px-4 bg-transparent relative overflow-hidden">
      {/* Background Soft Glows */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-violet-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        
        {/* Top Branding */}
        <div className="flex flex-col items-center mb-8 text-center">
          <Link href="/" className="flex items-center gap-2 mb-3">
            <div className="h-10 w-10 rounded-xl bg-violet-600 flex items-center justify-center text-white shadow-lg shadow-violet-500/25">
              <LuGlobe className="h-5.5 w-5.5" />
            </div>
            <span className="text-xl font-extrabold text-violet-955 dark:text-white">
              <span className="text-violet-650 dark:text-violet-400">Intelli</span>Trip
            </span>
          </Link>
          <p className="text-xs font-bold text-violet-500/80 dark:text-violet-400 uppercase tracking-widest flex items-center gap-1.5 justify-center">
            <LuSparkles className="h-3.5 w-3.5 animate-pulse" />
            <span>Welcome Back Explorer</span>
          </p>
        </div>

        {/* Card */}
        <div className="bg-white/70 dark:bg-[#110326]/40 backdrop-blur-md border border-violet-100/80 dark:border-violet-850 p-8 rounded-3xl shadow-[0_12px_40px_rgba(139,92,246,0.03)] flex flex-col gap-6">
          
          {error && (
            <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-500 text-xs font-bold flex items-center gap-2">
              <LuCircleAlert className="h-4.5 w-4.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            
            {/* Email Address */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-[10px] font-black uppercase tracking-wider text-violet-500/80 dark:text-violet-400">
                Email Address
              </label>
              <div className="relative flex items-center">
                <LuMail className="absolute left-4 h-4.5 w-4.5 text-violet-400" />
                <input
                  type="email"
                  id="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-12 pr-4 py-3 rounded-2xl border border-violet-200/60 dark:border-violet-800/40 bg-white/95 dark:bg-[#110326]/90 text-xs sm:text-sm font-semibold text-violet-955 dark:text-white placeholder-violet-400/60 focus:outline-none focus:border-violet-500 dark:focus:border-violet-650 transition-colors"
                />
              </div>
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between items-center">
                <label htmlFor="password" className="text-[10px] font-black uppercase tracking-wider text-violet-500/80 dark:text-violet-400">
                  Password
                </label>
              </div>
              <div className="relative flex items-center">
                <LuLock className="absolute left-4 h-4.5 w-4.5 text-violet-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-12 py-3 rounded-2xl border border-violet-200/60 dark:border-violet-800/40 bg-white/95 dark:bg-[#110326]/90 text-xs sm:text-sm font-semibold text-violet-955 dark:text-white placeholder-violet-400/60 focus:outline-none focus:border-violet-500 dark:focus:border-violet-650 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-4 text-violet-400 hover:text-violet-600 dark:hover:text-violet-300 transition-colors cursor-pointer"
                  tabIndex={-1}
                >
                  {showPassword ? <LuEyeOff className="h-4 w-4" /> : <LuEye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading || isDemoLoading}
              className="w-full py-3.5 rounded-2xl bg-violet-600 text-white font-extrabold text-xs shadow-lg shadow-violet-500/20 hover:shadow-xl hover:shadow-violet-500/35 hover:-translate-y-0.5 disabled:opacity-50 disabled:pointer-events-none transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 group focus:outline-none mt-2"
            >
              <span>{isLoading ? "Signing In..." : "Sign In"}</span>
              {!isLoading && <LuChevronRight className="h-4.5 w-4.5 transform group-hover:translate-x-0.5 transition-transform" />}
            </button>

          </form>

          {/* Social Sign-In */}
          <div className="flex flex-col gap-3 mt-1">
            <button
              onClick={handleDemoClick}
              disabled={isLoading || isDemoLoading}
              className="w-full py-3.5 rounded-2xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/25 font-black text-xs transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 focus:outline-none disabled:opacity-50"
            >
              <LuSparkles className="h-4.5 w-4.5" />
              <span>{isDemoLoading ? "Seeding Demo Account..." : "Try Demo Account"}</span>
            </button>

            <button
              onClick={() => {
                // Better Auth Google sign-in trigger
                // Note: requires GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET
                setError("Google Login requires local client keys. Try Demo Account instead.");
              }}
              disabled={isLoading || isDemoLoading}
              className="w-full py-3.5 rounded-2xl bg-violet-50 hover:bg-violet-100/70 dark:bg-violet-950/25 dark:hover:bg-violet-900/40 text-violet-850 dark:text-violet-300 border border-violet-200/50 dark:border-violet-850 font-black text-xs transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 focus:outline-none disabled:opacity-50"
            >
              <LuChrome className="h-4.5 w-4.5" />
              <span>Sign In with Google</span>
            </button>
          </div>

          {/* Divider */}
          <div className="h-px bg-violet-100 dark:bg-violet-900/30 w-full" />

          {/* Redirect link */}
          <p className="text-xs font-semibold text-violet-800/60 dark:text-violet-300/60 text-center">
            New to IntelliTrip?{" "}
            <Link href="/register" className="text-violet-600 dark:text-violet-400 font-extrabold hover:underline">
              Create Account
            </Link>
          </p>

        </div>

      </div>
    </div>
  );
}
