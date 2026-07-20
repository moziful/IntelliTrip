"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { authClient } from "@/lib/auth-client";
import { motion, AnimatePresence } from "framer-motion";
import { 
  LuUser, 
  LuMail, 
  LuLock, 
  LuGlobe, 
  LuChevronRight,
  LuCircleAlert,
  LuSparkles,
  LuCamera,
  LuLoader,
  LuEye,
  LuEyeOff,
  LuMap,
  LuShieldCheck,
  LuCircleCheck
} from "react-icons/lu";

const ROLES = [
  {
    id: "user",
    label: "Traveller",
    description: "Explore destinations, plan itineraries, and save your favourite spots.",
    icon: <LuMap className="h-7 w-7" />,
    color: "bg-violet-600",
    border: "border-violet-500/40",
    highlight: "text-violet-600 dark:text-violet-400",
  },
  {
    id: "organizer",
    label: "Organizer",
    description: "List packages, manage destinations, and coordinate group travel experiences.",
    icon: <LuShieldCheck className="h-7 w-7" />,
    color: "bg-amber-500",
    border: "border-amber-500/40",
    highlight: "text-amber-600 dark:text-amber-400",
  },
];

export default function RegisterPage() {
  const { register, refreshSession } = useAuth();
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
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Role selection state — shown after successful registration
  const [showRolePicker, setShowRolePicker] = useState(false);
  const [selectedRole, setSelectedRole] = useState(null);
  const [isRoleLoading, setIsRoleLoading] = useState(false);
  const [registeredName, setRegisteredName] = useState("");

  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => setPhotoPreview(reader.result);
    reader.readAsDataURL(file);

    setIsUploading(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("image", file);
      const res = await fetch("/api/upload", { method: "POST", body: formData });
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
        // Show role picker instead of redirecting
        setRegisteredName(name.split(" ")[0]);
        setShowRolePicker(true);
      }
    } catch (err) {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRoleConfirm = async () => {
    if (!selectedRole) return;
    setIsRoleLoading(true);
    try {
      // Persist role to MongoDB
      const session = await authClient.getSession();
      const userId = session?.data?.user?.id;

      if (userId) {
        await fetch("/api/dashboard", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "update-user-role",
            collection: "user",
            id: userId,
            data: { role: selectedRole },
          }),
        });
      }

      // Re-fetch session so the updated role from MongoDB is reflected
      await refreshSession();

      // Small delay for UX
      await new Promise((r) => setTimeout(r, 600));
      router.push("/dashboard");
    } catch (err) {
      console.error("Failed to update role:", err);
      // Redirect anyway — role will load from DB on next session fetch
      await new Promise((r) => setTimeout(r, 400));
      router.push("/dashboard");
    } finally {
      setIsRoleLoading(false);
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

            {/* Confirm Password */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="confirmPassword" className="text-[10px] font-black uppercase tracking-wider text-violet-500/80 dark:text-violet-400">
                Confirm Password
              </label>
              <div className="relative flex items-center">
                <LuLock className="absolute left-4 h-4.5 w-4.5 text-violet-400" />
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  id="confirmPassword"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-12 py-3 rounded-2xl border border-violet-200/60 dark:border-violet-800/40 bg-white/95 dark:bg-[#110326]/90 text-xs sm:text-sm font-semibold text-violet-955 dark:text-white placeholder-violet-400/60 focus:outline-none focus:border-violet-500 dark:focus:border-violet-650 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((v) => !v)}
                  className="absolute right-4 text-violet-400 hover:text-violet-600 dark:hover:text-violet-300 transition-colors cursor-pointer"
                  tabIndex={-1}
                >
                  {showConfirmPassword ? <LuEyeOff className="h-4 w-4" /> : <LuEye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading || isUploading}
              className="w-full py-3.5 rounded-2xl bg-violet-600 text-white font-extrabold text-xs shadow-lg shadow-violet-500/20 hover:shadow-xl hover:shadow-violet-500/35 hover:-translate-y-0.5 disabled:opacity-50 disabled:pointer-events-none transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 group focus:outline-none mt-2"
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

      {/* ── Role Picker Modal Overlay ── */}
      <AnimatePresence>
        {showRolePicker && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 24 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              className="w-full max-w-md bg-white dark:bg-[#110326] border border-violet-100/80 dark:border-violet-800/40 rounded-3xl shadow-2xl p-8 flex flex-col gap-6"
            >
              {/* Header */}
              <div className="flex flex-col items-center text-center gap-2">
                <div className="h-12 w-12 rounded-2xl bg-violet-100 dark:bg-violet-900/40 flex items-center justify-center text-violet-600 dark:text-violet-400 mb-1">
                  <LuSparkles className="h-6 w-6 animate-pulse" />
                </div>
                <h2 className="text-xl font-extrabold text-violet-955 dark:text-white">
                  Welcome, <span className="text-violet-600 dark:text-violet-400">{registeredName}!</span>
                </h2>
                <p className="text-xs font-semibold text-violet-700/60 dark:text-violet-300/60 max-w-xs leading-relaxed">
                  Account created successfully. Choose your role to personalise your experience.
                </p>
              </div>

              {/* Role Cards */}
              <div className="flex flex-col gap-3">
                {ROLES.map((role) => {
                  const isSelected = selectedRole === role.id;
                  return (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => setSelectedRole(role.id)}
                      className={`relative w-full text-left p-5 rounded-2xl border-2 transition-all duration-200 cursor-pointer focus:outline-none flex items-center gap-4 ${
                        isSelected
                          ? `${role.border} bg-violet-50/60 dark:bg-violet-950/20 shadow-md`
                          : "border-violet-100/60 dark:border-violet-800/30 bg-white/60 dark:bg-[#110326]/40 hover:border-violet-300/50 dark:hover:border-violet-700/40"
                      }`}
                    >
                      {/* Icon */}
                      <div className={`${role.color} text-white h-12 w-12 rounded-xl flex items-center justify-center shrink-0 shadow-md`}>
                        {role.icon}
                      </div>

                      {/* Text */}
                      <div className="flex flex-col gap-0.5 flex-1 min-w-0">
                        <span className={`text-sm font-extrabold ${isSelected ? role.highlight : "text-violet-955 dark:text-white"}`}>
                          {role.label}
                        </span>
                        <span className="text-[11px] font-semibold text-violet-700/60 dark:text-violet-300/60 leading-relaxed">
                          {role.description}
                        </span>
                      </div>

                      {/* Selected check */}
                      {isSelected && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className={`shrink-0 ${role.highlight}`}
                        >
                          <LuCircleCheck className="h-5 w-5" />
                        </motion.div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Confirm Button */}
              <button
                type="button"
                disabled={!selectedRole || isRoleLoading}
                onClick={handleRoleConfirm}
                className="w-full py-3.5 rounded-2xl bg-violet-600 hover:bg-violet-500 text-white font-extrabold text-sm shadow-lg shadow-violet-500/20 hover:-translate-y-0.5 disabled:opacity-40 disabled:pointer-events-none transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
              >
                {isRoleLoading ? (
                  <><LuLoader className="h-4 w-4 animate-spin" /> Setting up your dashboard...</>
                ) : (
                  <><span>Continue to Dashboard</span><LuChevronRight className="h-4 w-4" /></>
                )}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
