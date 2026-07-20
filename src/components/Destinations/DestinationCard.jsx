"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { LuMapPin, LuStar, LuCalendar, LuDollarSign, LuFlame, LuHeart } from "react-icons/lu";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";

export default function DestinationCard({ dest }) {
  const { user } = useAuth();
  const [isSaved, setIsSaved] = useState(false);
  const [favId, setFavId] = useState(null);

  const [isMutating, setIsMutating] = useState(false);

  useEffect(() => {
    const checkFavorite = async () => {
      if (!user) return;
      try {
        const res = await fetch(`/api/dashboard?userId=${user.id}&role=${user.role}`);
        const data = await res.json();
        if (data.favorites) {
          const match = data.favorites.find((f) => f.destinationId === dest._id);
          if (match) {
            setIsSaved(true);
            setFavId(match._id);
          }
        }
      } catch (e) {
        console.error("Failed to check favorite status:", e);
      }
    };
    checkFavorite();
  }, [user, dest._id]);
  return (
    <motion.div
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
      className="flex w-full"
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

          {/* Floating Bookmark Button */}
          {user && (
            <button
              disabled={isMutating}
              onClick={async (e) => {
                e.preventDefault();
                e.stopPropagation();
                setIsMutating(true);
                try {
                  if (isSaved) {
                    // Remove from favorites
                    const res = await fetch("/api/dashboard", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        action: "delete",
                        collection: "favorites",
                        id: favId
                      })
                    });
                    const data = await res.json();
                    if (data.success) {
                      setIsSaved(false);
                      setFavId(null);
                    }
                  } else {
                    // Add to favorites
                    const res = await fetch("/api/dashboard", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        action: "insert",
                        collection: "favorites",
                        data: {
                          userId: user.id,
                          destinationId: dest._id
                        }
                      })
                    });
                    const data = await res.json();
                    if (data.success) {
                      setIsSaved(true);
                      setFavId(data.id);
                    }
                  }
                } catch (err) {
                  console.error("Bookmark toggle failed:", err);
                } finally {
                  setIsMutating(false);
                }
              }}
              className="absolute z-15 bottom-3 right-3 h-8 w-8 rounded-full bg-white/95 dark:bg-[#110326]/90 backdrop-blur-md border border-violet-200/20 flex items-center justify-center cursor-pointer shadow-sm hover:scale-105 transition-all text-rose-500 disabled:opacity-80"
              title={isSaved ? "Remove Favorite" : "Save to Favorites"}
            >
              {isMutating ? (
                <div className="h-3.5 w-3.5 rounded-full border border-rose-500 border-t-transparent animate-spin" />
              ) : (
                <LuHeart className={`h-4.5 w-4.5 ${isSaved ? "fill-rose-500" : ""}`} />
              )}
            </button>
          )}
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
  );
}
