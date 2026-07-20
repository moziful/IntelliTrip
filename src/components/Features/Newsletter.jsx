"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LuMail, LuCircleCheck, LuSend, LuSparkles } from "react-icons/lu";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-transparent relative overflow-hidden"
    >
      {/* Background visual glows */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 bg-violet-500/5 dark:bg-violet-900/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-80 h-80 bg-indigo-500/5 dark:bg-indigo-900/5 rounded-full blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl relative z-10 bg-white/70 dark:bg-[#110326]/40 backdrop-blur-md border border-violet-100/80 dark:border-violet-850 p-8 sm:p-12 md:p-16 rounded-[40px] shadow-[0_20px_50px_rgba(139,92,246,0.04)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Heading and info content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-100/80 dark:bg-violet-900/30 text-violet-650 dark:text-violet-300 text-xs font-bold border border-violet-200/30">
              <LuSparkles className="h-3.5 w-3.5" />
              <span>Weekly Travel Insights</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-violet-955 dark:text-white leading-tight">
              Join the Future <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-violet-650 to-indigo-500 bg-clip-text text-transparent dark:from-violet-400 dark:to-indigo-300">
                of Agentic Travel
              </span>
            </h2>
            
            <p className="text-sm sm:text-base text-violet-850/70 dark:text-violet-200/70 max-w-xl leading-relaxed">
              Subscribe to get weekly custom itineraries, AI travel hacks, hidden destination guides, and early beta access to new planning tools.
            </p>

            {/* Checklist of value points */}
            <div className="flex flex-col gap-2.5 pt-2">
              {[
                "Curated AI Hotspots & Dining Guides",
                "Exclusive Budget Optimization Hacks",
                "Early Access to Itinerary Features"
              ].map((text, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm font-extrabold text-violet-750 dark:text-violet-300">
                  <LuCircleCheck className="h-4 w-4 text-emerald-500 shrink-0" />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Subscriber Input Form */}
          <div className="lg:col-span-5 w-full bg-violet-50/50 dark:bg-violet-950/20 border border-violet-250/20 dark:border-violet-800/10 p-6 sm:p-8 rounded-3xl relative overflow-hidden flex flex-col justify-center">
            
            {/* Background aura inside form card */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-violet-500/10 rounded-full blur-2xl pointer-events-none" />

            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="newsletter-form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col gap-4 relative z-10"
                >
                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-xs font-black uppercase tracking-wider text-violet-500/80 dark:text-violet-400">
                      Email Address
                    </label>
                    <div className="relative flex items-center">
                      <LuMail className="absolute left-4 h-5 w-5 text-violet-400" />
                      <input
                        type="email"
                        id="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-violet-200/60 dark:border-violet-800/40 bg-white/90 dark:bg-[#110326]/90 text-sm font-semibold text-violet-955 dark:text-white placeholder-violet-400/70 focus:outline-none focus:border-violet-500 dark:focus:border-violet-500/60 transition-all duration-200"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-violet-650 to-indigo-500 text-white font-extrabold text-sm shadow-lg shadow-violet-500/20 hover:shadow-xl hover:shadow-violet-500/35 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 group focus:outline-none"
                  >
                    <span>Subscribe to Updates</span>
                    <LuSend className="h-4 w-4 transform group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform duration-250" />
                  </button>

                  <p className="text-[10px] font-bold text-violet-400 text-center">
                    We care about your privacy. Unsubscribe at any time.
                  </p>
                </motion.form>
              ) : (
                <motion.div
                  key="newsletter-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center p-6 space-y-4 relative z-10"
                >
                  <div className="h-12 w-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 mb-2">
                    <LuCircleCheck className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-black text-violet-955 dark:text-white">
                    Subscription Active!
                  </h3>
                  <p className="text-xs text-violet-800/70 dark:text-violet-200/70 leading-relaxed max-w-[240px] mx-auto">
                    Thanks for joining. The next curated AI itinerary dispatch is headed to your inbox!
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </motion.section>
  );
}
