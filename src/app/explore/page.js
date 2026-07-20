"use client";

import React, { useState, useEffect } from "react";
import { LuCompass, LuSearch, LuFilter, LuSlidersHorizontal, LuTrash2, LuTrendingUp } from "react-icons/lu";
import { motion, AnimatePresence } from "framer-motion";
import DestinationCard from "@/components/Destinations/DestinationCard";
import { useSearchParams } from "next/navigation";

function ExploreContent() {
  const searchParams = useSearchParams();
  const initialSearch = searchParams.get("search") || "";

  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(initialSearch);
  const [category, setCategory] = useState("all");
  const [sortBy, setSortBy] = useState("rating"); // "rating" | "budget" | "name"
  const [isOpen, setIsOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 4;

  useEffect(() => {
    // Sync search query if params updates
    const queryVal = searchParams.get("search");
    if (queryVal !== null) {
      setSearch(queryVal);
    }
  }, [searchParams]);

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
  }, [search, category, sortBy]);

  const categories = ["all", ...new Set(destinations.map((d) => d.category).filter(Boolean))];

  const handleClearFilters = () => {
    setSearch("");
    setCategory("all");
    setSortBy("rating");
  };

  const filteredDestinations = destinations.filter((dest) => {
    const matchesSearch = dest.title.toLowerCase().includes(search.toLowerCase()) ||
      dest.country.toLowerCase().includes(search.toLowerCase()) ||
      (dest.city && dest.city.toLowerCase().includes(search.toLowerCase()));
    
    const matchesCategory = category === "all" || dest.category === category;

    return matchesSearch && matchesCategory;
  });

  // Apply Sorting
  const sortedDestinations = [...filteredDestinations].sort((a, b) => {
    if (sortBy === "rating") {
      return (b.rating || 5) - (a.rating || 5);
    }
    if (sortBy === "budget") {
      return (a.budget || 0) - (b.budget || 0); // ascending budget
    }
    if (sortBy === "name") {
      return (a.title || "").localeCompare(b.title || "");
    }
    return 0;
  });

  // Pagination bounds
  const totalPages = Math.ceil(sortedDestinations.length / ITEMS_PER_PAGE);
  const paginatedDestinations = sortedDestinations.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <div className="flex-1 w-full max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col items-center text-center gap-3 mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-100/80 dark:bg-violet-900/30 text-violet-655 dark:text-violet-300 text-xs font-bold border border-violet-200/30">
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
      <div className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-2xl p-6 mb-10 flex flex-col md:flex-row items-stretch md:items-center gap-4 shadow-sm">
        {/* Search */}
        <div className="relative flex-1">
          <LuSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-violet-500/70 h-4 w-4" />
          <input
            type="text"
            placeholder="Search country, city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-violet-200/50 dark:border-violet-800/40 bg-violet-50/20 dark:bg-[#070112]/40 text-xs font-semibold text-violet-955 dark:text-white focus:outline-none focus:border-violet-500/80 transition-all"
          />
        </div>

        {/* Category Selector (Custom Dropdown) */}
        <div className="w-full md:w-48 relative">
          <button
            onClick={() => {
              setIsOpen(!isOpen);
              setIsSortOpen(false);
            }}
            className="w-full px-4 py-3 rounded-xl border border-violet-200/50 dark:border-violet-800/40 bg-violet-50/20 dark:bg-[#070112]/40 text-xs font-black text-violet-855 dark:text-white capitalize flex items-center justify-between cursor-pointer focus:outline-none transition-all"
          >
            <span>Category: {category}</span>
            <LuFilter className="h-3.5 w-3.5 text-violet-550" />
          </button>

          <AnimatePresence>
            {isOpen && (
              <>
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

        {/* Sort Selector (Custom Dropdown) */}
        <div className="w-full md:w-48 relative">
          <button
            onClick={() => {
              setIsSortOpen(!isSortOpen);
              setIsOpen(false);
            }}
            className="w-full px-4 py-3 rounded-xl border border-violet-200/50 dark:border-violet-800/40 bg-violet-50/20 dark:bg-[#070112]/40 text-xs font-black text-violet-855 dark:text-white capitalize flex items-center justify-between cursor-pointer focus:outline-none transition-all"
          >
            <span>Sort By: {sortBy}</span>
            <LuSlidersHorizontal className="h-3.5 w-3.5 text-violet-550" />
          </button>

          <AnimatePresence>
            {isSortOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setIsSortOpen(false)} />
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.15 }}
                  className="absolute z-20 top-full left-0 right-0 mt-2 bg-white dark:bg-[#110326] border border-violet-100 dark:border-violet-800/40 rounded-xl shadow-xl overflow-hidden"
                >
                  {[
                    { id: "rating", label: "Rating (High to Low)" },
                    { id: "budget", label: "Budget (Low to High)" },
                    { id: "name", label: "Name (A to Z)" }
                  ].map((s) => (
                    <button
                      key={s.id}
                      onClick={() => {
                        setSortBy(s.id);
                        setIsSortOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2.5 text-xs font-semibold hover:bg-violet-50 dark:hover:bg-violet-900/20 transition-colors block cursor-pointer ${
                        sortBy === s.id 
                          ? "text-violet-650 dark:text-violet-300 bg-violet-50/40 dark:bg-violet-900/10 font-extrabold" 
                          : "text-violet-855 dark:text-violet-200"
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Clear Filters Button */}
        <button
          onClick={handleClearFilters}
          className="px-4 py-3 rounded-xl border border-rose-200/50 dark:border-rose-900/30 bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 text-xs font-black cursor-pointer flex items-center justify-center gap-1.5 transition-all"
        >
          <LuTrash2 className="h-4 w-4" /> Clear Filters
        </button>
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
        <div className="flex flex-col gap-8">
          <AnimatePresence mode="popLayout">
            {paginatedDestinations.length === 0 ? (
              <div className="text-center py-20 text-xs font-semibold text-violet-500/60 bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-2xl">
                No matching destinations found. Try clearing your search parameters!
              </div>
            ) : (
              <motion.div 
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
              >
                {paginatedDestinations.map((dest) => (
                  <DestinationCard key={dest._id} dest={dest} />
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-8">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                className="px-3.5 py-2 rounded-xl border border-violet-200/50 dark:border-violet-800/40 bg-white dark:bg-[#110326]/40 text-xs font-black text-violet-855 dark:text-white cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed hover:bg-violet-50 dark:hover:bg-violet-955/20 transition-all"
              >
                Prev
              </button>
              
              {Array.from({ length: totalPages }).map((_, idx) => {
                const pNum = idx + 1;
                const isActive = currentPage === pNum;
                return (
                  <button
                    key={pNum}
                    onClick={() => setCurrentPage(pNum)}
                    className={`h-9 w-9 rounded-xl text-xs font-black border transition-all cursor-pointer ${
                      isActive
                        ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white border-violet-650 shadow-md shadow-violet-500/10"
                        : "border-violet-200/50 dark:border-violet-800/40 bg-white dark:bg-[#110326]/40 text-violet-855 dark:text-white hover:bg-violet-50 dark:hover:bg-violet-955/20"
                    }`}
                  >
                    {pNum}
                  </button>
                );
              })}

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                className="px-3.5 py-2 rounded-xl border border-violet-200/50 dark:border-violet-800/40 bg-white dark:bg-[#110326]/40 text-xs font-black text-violet-855 dark:text-white cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed hover:bg-violet-50 dark:hover:bg-violet-955/20 transition-all"
              >
                Next
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function ExplorePage() {
  return (
    <React.Suspense fallback={
      <div className="flex-1 w-full max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-100/80 dark:bg-violet-900/30 text-violet-655 dark:text-violet-300 text-xs font-bold border border-violet-200/30 animate-pulse">
          <span>Loading Explore...</span>
        </div>
      </div>
    }>
      <ExploreContent />
    </React.Suspense>
  );
}
