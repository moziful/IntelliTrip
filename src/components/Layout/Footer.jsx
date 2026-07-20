"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  LuFacebook, 
  LuTwitter, 
  LuInstagram, 
  LuLinkedin,
  LuSparkles
} from "react-icons/lu";

export default function Footer() {
  return (
    <footer className="w-full bg-white dark:bg-[#0b021a] border-t border-violet-100 dark:border-violet-900/20 pt-16 pb-8 px-4 sm:px-6 lg:px-8 relative overflow-hidden transition-colors duration-150">
      {/* Decorative background glows */}
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-violet-500/5 dark:bg-violet-900/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-indigo-500/5 dark:bg-indigo-900/10 rounded-full blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 mb-12">
          
          {/* Brand Info Column */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <Link
              href="/"
              className="flex items-center gap-2 text-xl font-extrabold tracking-tight transition-opacity hover:opacity-90"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-100 dark:bg-violet-900/50 shadow-md shadow-violet-500/10 overflow-hidden p-1 shrink-0">
                <Image
                  src="/icon.svg"
                  alt="IntelliTrip Logo"
                  width={20}
                  height={20}
                  className="h-5 w-5 object-contain"
                />
              </div>
              <span className="text-violet-955 dark:text-white text-lg font-black">
                <span className="text-violet-650 dark:text-violet-400">Intelli</span>
                Trip
              </span>
            </Link>
            
            <p className="text-xs text-violet-800/60 dark:text-violet-300/60 leading-relaxed max-w-xs font-semibold">
              Next-generation agentic travel planner designed to construct optimal day-by-day itineraries, optimize budgets, and remember preferences.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              {[
                { icon: <LuFacebook className="h-4.5 w-4.5" />, href: "https://facebook.com/moziful" },
                { icon: <LuTwitter className="h-4.5 w-4.5" />, href: "https://x.com/moziful" },
                { icon: <LuInstagram className="h-4.5 w-4.5" />, href: "https://instagram.com/moziful" },
                { icon: <LuLinkedin className="h-4.5 w-4.5" />, href: "https://linkedin.com/in/moziful" }
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-9 w-9 rounded-xl bg-violet-50 dark:bg-violet-950/40 text-violet-550 dark:text-violet-400 border border-violet-200/50 dark:border-violet-850 hover:bg-violet-650 hover:text-white dark:hover:bg-violet-500 dark:hover:text-violet-955 hover:border-violet-650 dark:hover:border-violet-500 hover:scale-110 hover:-rotate-6 flex items-center justify-center transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h4 className="text-xs font-black uppercase tracking-wider text-violet-650 dark:text-violet-400">Navigation</h4>
            <div className="flex flex-col gap-2.5 text-xs font-bold text-violet-800/70 dark:text-violet-300/60">
              <Link href="/" className="hover:text-violet-650 dark:hover:text-violet-300 transition-colors duration-200">Home</Link>
              <Link href="/explore" className="hover:text-violet-650 dark:hover:text-violet-300 transition-colors duration-200">Explore</Link>
              <Link href="/about" className="hover:text-violet-650 dark:hover:text-violet-300 transition-colors duration-200">About Us</Link>
              <Link href="/contact" className="hover:text-violet-650 dark:hover:text-violet-300 transition-colors duration-200">Contact</Link>
            </div>
          </div>

          {/* Features Column */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h4 className="text-xs font-black uppercase tracking-wider text-violet-650 dark:text-violet-400">AI Platform</h4>
            <div className="flex flex-col gap-2.5 text-xs font-bold text-violet-800/70 dark:text-violet-300/60">
              <span className="hover:text-violet-650 dark:hover:text-violet-300 transition-colors duration-200 cursor-pointer flex items-center gap-1.5">
                Itinerary Planner <LuSparkles className="h-3 w-3 text-violet-500" />
              </span>
              <span className="hover:text-violet-650 dark:hover:text-violet-300 transition-colors duration-200 cursor-pointer">Agentic Memory</span>
              <span className="hover:text-violet-650 dark:hover:text-violet-300 transition-colors duration-200 cursor-pointer">Budget Optimizer</span>
              <span className="hover:text-violet-650 dark:hover:text-violet-300 transition-colors duration-200 cursor-pointer">Travel Buddy Assistant</span>
            </div>
          </div>

          {/* Legal Column */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h4 className="text-xs font-black uppercase tracking-wider text-violet-650 dark:text-violet-400">Security & Legal</h4>
            <div className="flex flex-col gap-2.5 text-xs font-bold text-violet-800/70 dark:text-violet-300/60">
              <Link href="/privacy" className="hover:text-violet-650 dark:hover:text-violet-300 transition-colors duration-200">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-violet-650 dark:hover:text-violet-300 transition-colors duration-200">Terms of Service</Link>
              <Link href="/cookies" className="hover:text-violet-650 dark:hover:text-violet-300 transition-colors duration-200">Cookie Preferences</Link>
            </div>
          </div>

        </div>

        {/* Divider line */}
        <div className="h-px bg-violet-100 dark:bg-violet-900/20 w-full mb-8" />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-[10px] font-bold text-violet-500/60 dark:text-violet-300/40">
            &copy; {new Date().getFullYear()} IntelliTrip Inc. All rights reserved.
          </p>
          <p className="text-[10px] font-bold text-violet-500/60 dark:text-violet-300/40">
            Developed by{" "}
            <Link
              href="http://moziful.vercel.app/"
              className="text-sky-400 font-semibold leading-loose uppercase text-[10px] bg-sky-100/20 rounded-sm px-1"
            >
              Moziful Haque
            </Link>
          </p>
          <div className="flex items-center gap-2 text-[10px] font-bold text-violet-500/60 dark:text-violet-300/40">
            <span>Powered by Gemini</span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          </div>
        </div>
      </div>
    </footer>
  );
}
