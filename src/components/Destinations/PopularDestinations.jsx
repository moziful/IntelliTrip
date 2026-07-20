"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { LuMapPin, LuStar, LuCompass, LuCalendar, LuDollarSign, LuFlame } from "react-icons/lu";
import { motion, AnimatePresence } from "framer-motion";

const MOCK_DESTINATIONS = [
  {
    id: 3,
    name: "Reykjavik",
    country: "Iceland",
    image: "https://images.unsplash.com/photo-1517760444937-f6397edcbbcd?auto=format&fit=crop&w=600&q=80",
    rating: 4.9,
    budget: 1600,
    season: "Nov - Feb",
    category: "Adventure",
    bookings: 980,
    description: "Witness the magical Northern Lights, glowing geothermal hot springs, and dramatic black sand volcanic coastlines."
  },
  {
    id: 1,
    name: "Kyoto",
    country: "Japan",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80",
    rating: 4.9,
    budget: 1200,
    season: "Oct - Apr",
    category: "Historical",
    bookings: 1420,
    description: "Experience the historic temples, sublime bamboo forests, and traditional tea houses of Japan's cultural heart."
  },
  {
    id: 2,
    name: "Bali",
    country: "Indonesia",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80",
    rating: 4.8,
    budget: 800,
    season: "Apr - Oct",
    category: "Tropical",
    bookings: 2450,
    description: "Relax on pristine sandy beaches, explore lush volcanic hillsides, and immerse yourself in vibrant spiritual culture."
  },
  {
    id: 4,
    name: "Amalfi Coast",
    country: "Italy",
    image: "https://images.unsplash.com/photo-1533900298318-6b8da08a523e?auto=format&fit=crop&w=600&q=80",
    rating: 4.7,
    budget: 1500,
    season: "May - Sep",
    category: "Romantic",
    bookings: 1850,
    description: "Explore steep cliffside lemon orchards, colorful coastal villages, and beautiful sparkling azure Mediterranean waters."
  }
];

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
  });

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
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-100/80 dark:bg-violet-900/30 text-violet-650 dark:text-violet-300 text-xs font-bold border border-violet-200/30">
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

        {/* Cards Grid with Staggered Framer Motion and Layout shifting */}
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
              <motion.div
                key={dest._id}
                layout
                variants={{
                  hidden: { y: 24, opacity: 0 },
                  visible: {
                    y: 0,
                    opacity: 1,
                    transition: { type: "spring", stiffness: 100, damping: 15 }
                  }
                }}
                transition={{
                  layout: { type: "spring", stiffness: 300, damping: 30 }
                }}
                className="flex"
              >
                <Link
                  href={`/explore/${dest._id}`}
                  className="flex flex-col w-full bg-white dark:bg-[#110326]/50 border border-violet-100/80 dark:border-violet-800/40 rounded-2xl overflow-hidden shadow-[0_8px_30px_rgba(139,92,246,0.04)] hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(139,92,246,0.12)] hover:border-violet-500/30 dark:hover:border-violet-500/20 transition-all duration-300 group cursor-pointer"
                >
                  {/* Image Container */}
                  <div className="relative w-full h-48 overflow-hidden bg-violet-50 dark:bg-violet-900/20">
                    <Image
                      src={dest.imageUrls?.[0] || "https://images.unsplash.com/photo-1506744038136-46273834b3fb"}
                      alt={dest.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    
                    {/* Floating Category Badge */}
                    <span className="absolute z-10 top-3 left-3 bg-white/95 dark:bg-[#110326]/90 backdrop-blur-md text-[10px] font-bold text-violet-600 dark:text-violet-400 px-2.5 py-0.5 rounded-full border border-violet-200/20">
                      {dest.category}
                    </span>

                    {/* Floating Bookings Badge */}
                    <div className="absolute z-10 bottom-3 left-3 flex items-center gap-1 bg-white/95 dark:bg-[#110326]/90 backdrop-blur-md text-[10px] font-extrabold text-violet-600 dark:text-violet-300 px-2.5 py-0.5 rounded-full border border-violet-200/20">
                      <LuFlame className="h-3 w-3 text-amber-500 fill-amber-500" />
                      <span>{(dest.bookings || 0).toLocaleString()} booked</span>
                    </div>

                    {/* Floating Rating Badge */}
                    <div className="absolute z-10 top-3 right-3 flex items-center gap-1 bg-white/95 dark:bg-[#110326]/90 backdrop-blur-md text-xs font-black text-amber-500 px-2 py-0.5 rounded-full border border-violet-200/20">
                      <LuStar className="h-3 w-3 fill-amber-500" />
                      <span>{dest.rating || "5.0"}</span>
                    </div>
                  </div>

                  {/* Card Details */}
                  <div className="p-5 flex flex-col flex-1 gap-4">
                    
                    {/* Location Title */}
                    <div className="flex flex-col gap-1">
                      <h3 className="text-lg font-bold text-violet-955 dark:text-white truncate">
                        {dest.title}
                      </h3>
                      <div className="flex items-center gap-1 text-xs text-violet-600 dark:text-violet-400 font-semibold">
                        <LuMapPin className="h-3.5 w-3.5 shrink-0" />
                        <span>{dest.city ? `${dest.city}, ${dest.country}` : dest.country}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-xs text-violet-800/80 dark:text-violet-200/70 leading-relaxed line-clamp-2">
                      {dest.shortDescription || dest.description}
                    </p>

                    {/* Grid Divider */}
                    <div className="h-px bg-violet-100 dark:bg-violet-900/30 w-full mt-auto" />

                    {/* Card Footer Metrics */}
                    <div className="flex items-center justify-between">
                      <div className="flex flex-col gap-0.5">
                        <span className="text-[10px] font-bold text-violet-500/80 dark:text-violet-400 uppercase tracking-wider">Est. Budget</span>
                        <div className="flex items-center text-sm font-black text-violet-855 dark:text-violet-300">
                          <LuDollarSign className="h-3.5 w-3.5 shrink-0 -mr-0.5" />
                          <span>{dest.budget}</span>
                        </div>
                      </div>

                      <div className="flex flex-col gap-0.5 items-end">
                        <span className="text-[10px] font-bold text-violet-500/80 dark:text-violet-400 uppercase tracking-wider">Best Season</span>
                        <div className="flex items-center gap-1 text-xs font-extrabold text-violet-855 dark:text-violet-200">
                          <LuCalendar className="h-3.5 w-3.5 text-violet-500" />
                          <span>{dest.bestSeason}</span>
                        </div>
                      </div>
                    </div>

                    {/* Action CTA Styled Div (Group hover transition) */}
                    <div className="w-full text-center text-xs font-bold rounded-xl bg-violet-100/70 text-violet-750 group-hover:bg-violet-600 group-hover:text-white dark:bg-violet-900/40 dark:text-violet-300 dark:group-hover:bg-violet-500 dark:group-hover:text-violet-955 py-2.5 shadow-sm transition-all duration-200">
                      View Details
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}

      </div>
    </section>
  );
}
