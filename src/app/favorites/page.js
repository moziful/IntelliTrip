"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { LuHeart, LuTrash2, LuCalendar, LuDollarSign, LuMapPin, LuStar } from "react-icons/lu";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export default function FavoritesPage() {
  const { user, isPending } = useAuth();
  const router = useRouter();
  const [favorites, setFavorites] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFavorites = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/dashboard?userId=${user.id}&role=${user.role}`);
      const data = await res.json();
      if (!data.error) {
        setFavorites(data.favorites || []);
        setDestinations(data.destinations || []);
      }
    } catch (e) {
      console.error("Failed to load favorites collection:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isPending && !user) {
      router.push("/login");
    } else if (user) {
      fetchFavorites();
    }
  }, [user, isPending]);

  const removeFavorite = async (favoriteId) => {
    try {
      const res = await fetch("/api/dashboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "delete",
          collection: "favorites",
          id: favoriteId
        })
      });
      const data = await res.json();
      if (data.success) {
        setFavorites((prev) => prev.filter((f) => f._id !== favoriteId));
      }
    } catch (e) {
      console.error("Failed to delete favorite:", e);
    }
  };

  if (isPending || loading) {
    return (
      <div className="flex-1 flex items-center justify-center py-32">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 rounded-full border-2 border-violet-500 border-t-transparent animate-spin" />
          <p className="text-xs font-bold text-violet-500/60">Fetching your favorites...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 w-full max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col items-center text-center gap-3 mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/10 text-rose-500 text-xs font-bold border border-rose-500/20">
          <LuHeart className="h-3.5 w-3.5 fill-rose-500" />
          <span>My Favorites</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-violet-955 dark:text-white">
          Saved Places & Destinations
        </h1>
        <p className="text-sm text-violet-850/60 dark:text-violet-200/60 max-w-xl">
          Quickly access and manage the properties, resorts, and wilderness trails you saved for your upcoming journeys.
        </p>
      </div>

      {/* Grid Content */}
      <AnimatePresence>
        {favorites.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-2xl p-12 text-center max-w-md mx-auto"
          >
            <span className="text-4xl block mb-4">🤍</span>
            <h3 className="text-sm font-black text-violet-955 dark:text-white mb-2">No Saved Places</h3>
            <p className="text-xs text-violet-800/60 dark:text-violet-200/50 mb-6">
              You haven't added any destinations to your favorites yet. Start exploring and click save on your favorites!
            </p>
            <Link
              href="/explore"
              className="inline-flex text-xs font-black text-white bg-gradient-to-r from-violet-650 to-indigo-500 px-4 py-2.5 rounded-xl shadow-md cursor-pointer hover:shadow-lg transition-all"
            >
              Start Exploring
            </Link>
          </motion.div>
        ) : (
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {favorites.map((fav) => {
              const dest = destinations.find((d) => d._id === fav.destinationId);
              if (!dest) return null;

              return (
                <motion.div
                  key={fav._id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col bg-white dark:bg-[#110326]/50 border border-violet-100/80 dark:border-violet-800/40 rounded-2xl overflow-hidden shadow-[0_8px_30px_rgba(139,92,246,0.04)] hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(139,92,246,0.12)] hover:border-violet-500/30 dark:hover:border-violet-500/20 transition-all duration-300 group relative"
                >
                  {/* Remove Favorite Floating Button */}
                  <button
                    onClick={() => removeFavorite(fav._id)}
                    className="absolute z-25 top-3 right-3 h-8 w-8 rounded-full bg-white/95 dark:bg-[#110326]/90 backdrop-blur-md text-rose-500 border border-rose-500/10 flex items-center justify-center cursor-pointer shadow-sm hover:bg-rose-50 transition-colors"
                    title="Remove Favorite"
                  >
                    <LuTrash2 className="h-4 w-4" />
                  </button>

                  <Link href={`/explore/${dest._id}`} className="flex flex-col h-full">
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
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
