"use client";

import React, { useState, useEffect } from "react";
import { LuCompass, LuSearch, LuFilter, LuSlidersHorizontal } from "react-icons/lu";
import { motion, AnimatePresence } from "framer-motion";
import DestinationCard from "@/components/Destinations/DestinationCard";

export default function ExplorePage() {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [budget, setBudget] = useState(5000);
  const [isOpen, setIsOpen] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 4;

  useEffect(() => {
    const loadDestinations = async () => {
      try {
        const res = await fetch("/api/dashboard");
        const data = await res.json();
        if (data.destinations) {
          setDestinations(data.destinations);
        }
      } catch (e) {
        console.error("Failed to load explore destinations:", e);
      } finally {
        setLoading(false);
      }
    };
    loadDestinations();
  }, []);

  // Reset pagination to page 1 when filter selections change
  useEffect(() => {
    setCurrentPage(1);
  }, [search, category, budget]);

  const categories = ["all", ...new Set(destinations.map((d) => d.category).filter(Boolean))];

  const filteredDestinations = destinations.filter((dest) => {
    const matchesSearch = dest.title.toLowerCase().includes(search.toLowerCase()) ||
      dest.country.toLowerCase().includes(search.toLowerCase()) ||
      (dest.city && dest.city.toLowerCase().includes(search.toLowerCase()));
    
    const matchesCategory = category === "all" || dest.category === category;
    const matchesBudget = (dest.budget || 0) <= budget;

    return matchesSearch && matchesCategory && matchesBudget;
  });

  // Pagination bounds
  const totalPages = Math.ceil(filteredDestinations.length / ITEMS_PER_PAGE);
  const paginatedDestinations = filteredDestinations.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <div className="flex-1 w-full max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col items-center text-center gap-3 mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-100/80 dark:bg-violet-900/30 text-violet-650 dark:text-violet-300 text-xs font-bold border border-violet-200/30">
          <LuCompass className="h-3.5 w-3.5" />
          <span>Explore destinations</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-violet-955 dark:text-white">
          Discover Your Next Journey
        </h1>
        <p className="text-sm text-violet-850/60 dark:text-violet-200/60 max-w-xl">
          Search and filter through premium destinations around the globe curated by expert guides and verified traveler ratings.
        </p>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-2xl p-6 mb-10 flex flex-col md:flex-row items-center gap-6 shadow-sm">
        {/* Search */}
        <div className="relative w-full md:flex-1">
          <LuSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-violet-500/70 h-4 w-4" />
          <input
            type="text"
            placeholder="Search by country, city or destination..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-violet-200/50 dark:border-violet-800/40 bg-violet-50/20 dark:bg-[#070112]/40 text-xs font-semibold text-violet-955 dark:text-white focus:outline-none focus:border-violet-500/80 focus:ring-1 focus:ring-violet-500/20 transition-all"
          />
        </div>

        {/* Category Selector (Custom Premium Dropdown) */}
        <div className="w-full md:w-48 flex flex-col gap-1.5 relative">
          <label className="text-[10px] font-bold text-violet-500/70 uppercase tracking-wider flex items-center gap-1">
            <LuFilter className="h-3 w-3" /> Category
          </label>
          
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-full px-4 py-3 rounded-xl border border-violet-200/50 dark:border-violet-800/40 bg-violet-50/20 dark:bg-[#070112]/40 text-xs font-black text-violet-855 dark:text-white capitalize flex items-center justify-between cursor-pointer focus:outline-none transition-all"
          >
            <span>{category}</span>
            <LuSlidersHorizontal className="h-3.5 w-3.5 text-violet-500/80 transform rotate-90" />
          </button>

          <AnimatePresence>
            {isOpen && (
              <>
                {/* Overlay backdrop to close dropdown */}
                <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
                
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.15 }}
                  className="absolute z-20 top-full left-0 right-0 mt-2 bg-white dark:bg-[#110326] border border-violet-100 dark:border-violet-800/40 rounded-xl shadow-xl overflow-hidden"
                >
                  {categories.map((c) => (
                    <button
                      key={c}
                      onClick={() => {
                        setCategory(c);
                        setIsOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2.5 text-xs font-semibold capitalize hover:bg-violet-50 dark:hover:bg-violet-900/20 transition-colors block cursor-pointer ${
                        category === c 
                          ? "text-violet-650 dark:text-violet-300 bg-violet-50/40 dark:bg-violet-900/10 font-extrabold" 
                          : "text-violet-855 dark:text-violet-200"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Budget Range */}
        <div className="w-full md:w-56 flex flex-col gap-1.5">
          <div className="flex items-center justify-between text-[10px] font-bold text-violet-500/70 uppercase tracking-wider">
            <span className="flex items-center gap-1"><LuSlidersHorizontal className="h-3 w-3" /> Max Budget</span>
            <span className="text-emerald-500 font-extrabold">${budget}</span>
          </div>
          <input
            type="range"
            min="500"
            max="5000"
            step="100"
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
            className="w-full h-1 bg-violet-100 dark:bg-violet-900 rounded-lg appearance-none cursor-pointer accent-violet-650"
          />
        </div>
      </div>

      {/* Grid Content */}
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
        <>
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
                  staggerChildren: 0.08
                }
              }
            }}
          >
            {paginatedDestinations.map((dest) => (
              <DestinationCard key={dest._id} dest={dest} />
            ))}
            {filteredDestinations.length === 0 && (
              <div className="col-span-full py-16 text-center text-xs font-semibold text-violet-500/60">
                No matching destinations found. Try adjusting your search query or filters.
              </div>
            )}
          </motion.div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-12">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                className="px-3.5 py-2 rounded-xl border border-violet-200 dark:border-violet-800 text-xs font-bold text-violet-850 dark:text-violet-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-violet-50 dark:hover:bg-violet-900/20 transition-colors cursor-pointer"
              >
                Previous
              </button>
              
              {Array.from({ length: totalPages }).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentPage(idx + 1)}
                  className={`h-8 w-8 rounded-xl text-xs font-black transition-all cursor-pointer ${
                    currentPage === idx + 1
                      ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-md shadow-violet-500/20"
                      : "border border-violet-200 dark:border-violet-800 text-violet-850 dark:text-violet-300 hover:bg-violet-50 dark:hover:bg-violet-900/20"
                  }`}
                >
                  {idx + 1}
                </button>
              ))}

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                className="px-3.5 py-2 rounded-xl border border-violet-200 dark:border-violet-800 text-xs font-bold text-violet-850 dark:text-violet-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-violet-50 dark:hover:bg-violet-900/20 transition-colors cursor-pointer"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
