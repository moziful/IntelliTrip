"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { 
  LuUser, 
  LuMail, 
  LuLock, 
  LuGlobe, 
  LuChevronRight,
  LuCircleAlert,
  LuSparkles,
  LuCamera,
  LuLoader
} from "react-icons/lu";

export default function RegisterPage() {
  const { register } = useAuth();
  const router = useRouter();
  const fileInputRef = useRef(null);
  
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [photoPreview, setPhotoPreview] = useState(null);
  const [photoUrl, setPhotoUrl] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Preview immediately
    const reader = new FileReader();
    reader.onloadend = () => setPhotoPreview(reader.result);
    reader.readAsDataURL(file);

    // Upload to ImageBB via our API route
    setIsUploading(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("image", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (data.url) {
        setPhotoUrl(data.url);
      } else {
        setError(data.error || "Failed to upload photo.");
        setPhotoPreview(null);
      }
    } catch (err) {
      setError("Photo upload failed. You can still register without one.");
      setPhotoPreview(null);
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    
    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setIsLoading(true);
    try {
      const res = await register(name, email, password, photoUrl || undefined);
      if (res?.error) {
        setError(res.error.message || "Failed to create account.");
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

  return (
    <div className="flex-1 flex items-center justify-center py-16 px-4 bg-transparent relative overflow-hidden">
      {/* Background Soft Glows */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-violet-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        
        {/* Top Branding */}
        <div className="flex flex-col items-center mb-8 text-center">
          <Link href="/" className="flex items-center gap-2 mb-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-violet-650 to-indigo-500 flex items-center justify-center text-white shadow-lg shadow-violet-500/25">
              <LuGlobe className="h-5.5 w-5.5" />
            </div>
            <span className="text-xl font-extrabold text-violet-955 dark:text-white">
              <span className="text-violet-650 dark:text-violet-400">Intelli</span>Trip
            </span>
          </Link>
          <p className="text-xs font-bold text-violet-500/80 dark:text-violet-400 uppercase tracking-widest flex items-center gap-1.5 justify-center">
            <LuSparkles className="h-3.5 w-3.5 animate-pulse" />
            <span>Create your account</span>
          </p>
        </div>

        {/* Card */}
        <div className="bg-white/70 dark:bg-[#110326]/40 backdrop-blur-md border border-violet-100/80 dark:border-violet-850 p-8 rounded-2xl shadow-[0_12px_40px_rgba(139,92,246,0.03)] flex flex-col gap-6">
          
          {error && (
            <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-500 text-xs font-bold flex items-center gap-2">
              <LuCircleAlert className="h-4.5 w-4.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">

            {/* Profile Photo Upload */}
            <div className="flex flex-col items-center gap-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploading}
                className="relative h-20 w-20 rounded-full bg-violet-50 dark:bg-violet-950/40 border-2 border-dashed border-violet-300 dark:border-violet-700 hover:border-violet-500 dark:hover:border-violet-500 flex items-center justify-center overflow-hidden cursor-pointer transition-all duration-200 group"
              >
                {photoPreview ? (
                  <Image
                    src={photoPreview}
                    alt="Profile preview"
                    fill
                    className="object-cover"
                  />
                ) : (
                  <LuCamera className="h-6 w-6 text-violet-400 group-hover:text-violet-600 dark:group-hover:text-violet-300 transition-colors" />
                )}
                {isUploading && (
                  <div className="absolute inset-0 bg-violet-900/50 flex items-center justify-center">
                    <LuLoader className="h-5 w-5 text-white animate-spin" />
                  </div>
                )}
              </button>
              <span className="text-[10px] font-bold text-violet-500/60 dark:text-violet-400/60">
                {isUploading ? "Uploading..." : photoUrl ? "Photo uploaded ✓" : "Upload profile photo"}
              </span>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
              />
            </div>
            
            {/* Full Name */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="name" className="text-[10px] font-black uppercase tracking-wider text-violet-500/80 dark:text-violet-400">
                Full Name
              </label>
              <div className="relative flex items-center">
                <LuUser className="absolute left-4 h-4.5 w-4.5 text-violet-400" />
                <input
                  type="text"
                  id="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full pl-12 pr-4 py-3 rounded-2xl border border-violet-200/60 dark:border-violet-800/40 bg-white/95 dark:bg-[#110326]/90 text-xs sm:text-sm font-semibold text-violet-955 dark:text-white placeholder-violet-400/60 focus:outline-none focus:border-violet-500 dark:focus:border-violet-650 transition-colors"
                />
              </div>
            </div>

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
              <label htmlFor="password" className="text-[10px] font-black uppercase tracking-wider text-violet-500/80 dark:text-violet-400">
                Password
              </label>
              <div className="relative flex items-center">
                <LuLock className="absolute left-4 h-4.5 w-4.5 text-violet-400" />
                <input
                  type="password"
                  id="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-4 py-3 rounded-2xl border border-violet-200/60 dark:border-violet-800/40 bg-white/95 dark:bg-[#110326]/90 text-xs sm:text-sm font-semibold text-violet-955 dark:text-white placeholder-violet-400/60 focus:outline-none focus:border-violet-500 dark:focus:border-violet-650 transition-colors"
                />
              </div>
            </div>

            {/* Confirm Password */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="confirmPassword" className="text-[10px] font-black uppercase tracking-wider text-violet-500/80 dark:text-violet-400">
                Confirm Password
              </label>
              <div className="relative flex items-center">
                <LuLock className="absolute left-4 h-4.5 w-4.5 text-violet-400" />
                <input
                  type="password"
                  id="confirmPassword"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-4 py-3 rounded-2xl border border-violet-200/60 dark:border-violet-800/40 bg-white/95 dark:bg-[#110326]/90 text-xs sm:text-sm font-semibold text-violet-955 dark:text-white placeholder-violet-400/60 focus:outline-none focus:border-violet-500 dark:focus:border-violet-650 transition-colors"
                />
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading || isUploading}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-violet-650 to-indigo-500 text-white font-extrabold text-xs shadow-lg shadow-violet-500/20 hover:shadow-xl hover:shadow-violet-500/35 hover:-translate-y-0.5 disabled:opacity-50 disabled:pointer-events-none transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 group focus:outline-none mt-2"
            >
              <span>{isLoading ? "Creating Account..." : "Create Account"}</span>
              {!isLoading && <LuChevronRight className="h-4.5 w-4.5 transform group-hover:translate-x-0.5 transition-transform" />}
            </button>

          </form>

          {/* Divider */}
          <div className="h-px bg-violet-100 dark:bg-violet-900/30 w-full" />

          {/* Redirect link */}
          <p className="text-xs font-semibold text-violet-800/60 dark:text-violet-300/60 text-center">
            Already have an account?{" "}
            <Link href="/login" className="text-violet-600 dark:text-violet-400 font-extrabold hover:underline">
              Sign In
            </Link>
          </p>

        </div>

      </div>
    </div>
  );
}
