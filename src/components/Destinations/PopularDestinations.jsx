"use client";

import React, { useState } from "react";
import { LuCompass, LuStar, LuFlame, LuCalendar } from "react-icons/lu";
import { motion } from "framer-motion";
import DestinationCard from "./DestinationCard";

export default function PopularDestinations() {
  const [sortBy, setSortBy] = useState("rating"); // "rating" | "bookings" | "season"
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);

  React.useEffect(() => {
    const loadDestinations = async () => {
      try {
        const res = await fetch("/api/dashboard");
        const data = await res.json();
        if (data.destinations) {
          setDestinations(data.destinations);
        }
      } catch (e) {
        console.error("Failed to load global popular destinations:", e);
      } finally {
        setLoading(false);
      }
    };
    loadDestinations();
  }, []);

  // Dynamic sorting logic
  const sortedDestinations = [...destinations].sort((a, b) => {
    if (sortBy === "rating") {
      return (b.rating || 0) - (a.rating || 0);
    }
    if (sortBy === "bookings") {
      return (b.bookings || 0) - (a.bookings || 0);
    }
    if (sortBy === "season") {
      return (a.bestSeason || "").localeCompare(b.bestSeason || "");
    }
    return 0;
  }).slice(0, 4);

  return (
    <section className="w-full py-16 px-4 sm:px-6 lg:px-8 bg-transparent">
      <div className="mx-auto max-w-7xl">
        
        {/* Section Header */}
        <motion.div 
          className="flex flex-col items-center text-center space-y-3 mb-8"
          initial={{ y: -20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-100/80 dark:bg-violet-900/30 text-violet-655 dark:text-violet-300 text-xs font-bold border border-violet-200/30">
            <LuCompass className="h-3.5 w-3.5" />
            <span>Discover the World</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-violet-955 dark:text-white">
            Trending Destinations
          </h2>
          <p className="text-sm sm:text-base text-violet-850/60 dark:text-violet-200/60 max-w-xl">
            Voted by travelers around the globe, these hotspots represent the ultimate combinations of history, nature, and adventure.
          </p>
        </motion.div>

        {/* Sorting Toggles Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10 bg-violet-50/50 dark:bg-violet-950/20 border border-violet-200/40 dark:border-violet-800/20 p-1.5 rounded-2xl w-max mx-auto shadow-sm relative">
          
          <button
            onClick={() => setSortBy("rating")}
            className="px-4 py-2 text-xs font-black rounded-xl transition-all duration-200 cursor-pointer flex items-center gap-1.5 relative focus:outline-none"
          >
            {sortBy === "rating" && (
              <motion.div
                layoutId="activePill"
                className="absolute inset-0 bg-white dark:bg-violet-950 rounded-xl border border-violet-500/20 shadow-md shadow-violet-500/5 z-0"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <span className={`relative z-10 flex items-center gap-1.5 transition-colors duration-200 ${
              sortBy === "rating"
                ? "text-violet-600 dark:text-violet-300 font-extrabold"
                : "text-violet-800/80 dark:text-violet-200/80 hover:text-violet-600 dark:hover:text-violet-300"
            }`}>
              <LuStar className="h-3.5 w-3.5" />
              <span>Top Rated</span>
            </span>
          </button>
          
          <button
            onClick={() => setSortBy("bookings")}
            className="px-4 py-2 text-xs font-black rounded-xl transition-all duration-200 cursor-pointer flex items-center gap-1.5 relative focus:outline-none"
          >
            {sortBy === "bookings" && (
              <motion.div
                layoutId="activePill"
                className="absolute inset-0 bg-white dark:bg-violet-950 rounded-xl border border-violet-500/20 shadow-md shadow-violet-500/5 z-0"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <span className={`relative z-10 flex items-center gap-1.5 transition-colors duration-200 ${
              sortBy === "bookings"
                ? "text-violet-600 dark:text-violet-300 font-extrabold"
                : "text-violet-800/80 dark:text-violet-200/80 hover:text-violet-600 dark:hover:text-violet-300"
            }`}>
              <LuFlame className="h-3.5 w-3.5" />
              <span>Most Booked</span>
            </span>
          </button>

          <button
            onClick={() => setSortBy("season")}
            className="px-4 py-2 text-xs font-black rounded-xl transition-all duration-200 cursor-pointer flex items-center gap-1.5 relative focus:outline-none"
          >
            {sortBy === "season" && (
              <motion.div
                layoutId="activePill"
                className="absolute inset-0 bg-white dark:bg-violet-950 rounded-xl border border-violet-500/20 shadow-md shadow-violet-500/5 z-0"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <span className={`relative z-10 flex items-center gap-1.5 transition-colors duration-200 ${
              sortBy === "season"
                ? "text-violet-600 dark:text-violet-300 font-extrabold"
                : "text-violet-800/80 dark:text-violet-200/80 hover:text-violet-600 dark:hover:text-violet-300"
            }`}>
              <LuCalendar className="h-3.5 w-3.5" />
              <span>Best Season</span>
            </span>
          </button>
        </div>

        {/* Cards Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex flex-col h-[380px] bg-white dark:bg-[#110326]/50 border border-violet-100/80 dark:border-violet-800/40 rounded-2xl animate-pulse p-5 gap-4">
                <div className="h-48 w-full bg-violet-100 dark:bg-violet-900/30 rounded-xl" />
                <div className="h-5 w-3/4 bg-violet-100 dark:bg-violet-900/30 rounded-lg" />
                <div className="h-4 w-1/2 bg-violet-100 dark:bg-violet-900/30 rounded-lg" />
                <div className="h-10 w-full bg-violet-100 dark:bg-violet-900/30 rounded-xl mt-auto" />
              </div>
            ))}
          </div>
        ) : (
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.1
                }
              }
            }}
          >
            {sortedDestinations.map((dest) => (
              <DestinationCard key={dest._id} dest={dest} />
            ))}
          </motion.div>
        )}

      </div>
    </section>
  );
}
