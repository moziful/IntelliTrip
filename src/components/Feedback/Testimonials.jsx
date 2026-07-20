"use client";

import React from "react";
import { motion } from "framer-motion";
import { LuStar, LuMessageSquareQuote, LuCircleCheck, LuUsers } from "react-icons/lu";
import SectionHeader from "../ui/SectionHeader";

const REVIEWS = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "Solo Backpacker",
    trip: "Kyoto & Bali Trails",
    avatar: "SJ",
    rating: 5,
    quote: "IntelliTrip literally designed my entire Kyoto temples trail in seconds. The transit directions were spot on, and the budget estimator made planning solo completely stress-free!"
  },
  {
    id: 2,
    name: "Marcus Thorne",
    role: "Family Traveler",
    trip: "Amalfi Coast Holiday",
    avatar: "MT",
    rating: 5,
    quote: "Normally planning travel for a family of 4 is a huge headache. The AI budget auto-allocator worked wonders, balancing dining and lodging costs perfectly within our target budget."
  },
  {
    id: 3,
    name: "Elena Rostova",
    role: "Digital Nomad",
    trip: "Bali Co-Working Stay",
    avatar: "ER",
    rating: 5,
    quote: "Having the AI Travel Buddy answer local visa regulations and coordinate cafes with solid Wi-Fi on the fly was an absolute lifesaver. This platform is a necessity for nomads!"
  }
];

export default function Testimonials() {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-transparent relative overflow-hidden"
    >
      
      {/* Background visual blob */}
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-violet-400/5 dark:bg-violet-900/5 rounded-full blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl relative z-10">
        
        {/* Section Header */}
        <SectionHeader 
          badgeText="Community Stories"
          badgeIcon={<LuUsers className="h-3.5 w-3.5" />}
          title="Loved by Passionate Travelers"
          description="See how explorers use our agentic assistant to discover destinations, balance budgets, and navigate trips."
        />

        {/* Testimonials Columns Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.15
              }
            }
          }}
        >
          {REVIEWS.map((review) => (
            <motion.div
              key={review.id}
              variants={{
                hidden: { y: 30, opacity: 0 },
                visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 80, damping: 15 } }
              }}
              whileHover={{ y: -6 }}
              className="relative p-8 rounded-3xl bg-white/80 dark:bg-[#110326]/40 border border-violet-100/80 dark:border-violet-850 shadow-[0_8px_30px_rgba(139,92,246,0.03)] dark:shadow-none hover:shadow-[0_20px_45px_rgba(139,92,246,0.08)] backdrop-blur-md transition-all duration-300 flex flex-col group overflow-hidden"
            >
              
              {/* Radial Hover Glow Background */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at 10% 10%, rgba(139, 92, 246, 0.08) 0%, transparent 60%)`
                }}
              />

              {/* Quote Mark Icon */}
              <div className="absolute top-6 right-6 text-violet-100 dark:text-violet-900/35 group-hover:text-violet-200 dark:group-hover:text-violet-800/50 transition-colors duration-300">
                <LuMessageSquareQuote className="h-10 w-10" />
              </div>

              {/* Star Rating Row */}
              <div className="flex items-center gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <LuStar key={i} className="h-4.5 w-4.5 fill-amber-500 text-amber-500 group-hover:scale-110 transition-transform duration-300" style={{ animationDelay: `${i * 100}ms` }} />
                ))}
              </div>

              {/* Quote Text */}
              <blockquote className="text-sm font-semibold text-violet-855 dark:text-violet-100 leading-relaxed mb-8 flex-grow">
                &ldquo;{review.quote}&rdquo;
              </blockquote>

              {/* User Meta Row */}
              <div className="flex items-center gap-3.5 border-t border-violet-100 dark:border-violet-900/35 pt-5 mt-auto">
                <div className="h-10 w-10 rounded-2xl bg-gradient-to-tr from-violet-650 to-indigo-500 text-white font-extrabold flex items-center justify-center text-sm shadow-md shadow-violet-500/10">
                  {review.avatar}
                </div>
                <div className="flex flex-col gap-0.5 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <p className="font-extrabold text-violet-955 dark:text-white text-xs truncate">
                      {review.name}
                    </p>
                    <LuCircleCheck className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                  </div>
                  <p className="truncate text-[10px] font-bold text-violet-500/80 dark:text-violet-450 uppercase tracking-wider">
                    {review.role} • {review.trip}
                  </p>
                </div>
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </motion.section>
  );
}
