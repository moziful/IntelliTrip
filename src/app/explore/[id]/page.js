"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useParams, useRouter } from "next/navigation";
import { 
  LuMapPin, LuStar, LuCalendar, LuDollarSign, LuHeart, LuLuggage, LuCheck, 
  LuCompass, LuArrowLeft, LuChevronRight, LuPlus, LuTrash2 
} from "react-icons/lu";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import ConfirmModal from "@/components/ui/ConfirmModal";
import DestinationCard from "@/components/Destinations/DestinationCard";

export default function DestinationDetailsPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const router = useRouter();

  const [destination, setDestination] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);

  // User save context states
  const [isSaved, setIsSaved] = useState(false);
  const [favId, setFavId] = useState(null);
  const [isBookmarked, setIsBookmarked] = useState(false);

  // Review states
  const [newComment, setNewComment] = useState("");
  const [newRating, setNewRating] = useState(5);
  const [submittingReview, setSubmittingReview] = useState(false);

  // Modal
  const [modal, setModal] = useState({ open: false, title: "", message: "", variant: "info", onConfirm: () => {}, showConfirm: true, cancelText: "Cancel" });

  const triggerModal = (title, message, variant, onConfirm, showConfirm = true, cancelText = "Cancel") => {
    setModal({ open: true, title, message, variant, onConfirm, showConfirm, cancelText });
  };
  const closeModal = () => setModal((m) => ({ ...m, open: false }));

  const loadPageData = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/destinations/${id}`);
      const data = await res.json();
      if (!data.error) {
        setDestination(data.destination);
        setReviews(data.reviews || []);
        setRelated(data.related || []);
      }
    } catch (e) {
      console.error("Failed to load details dataset:", e);
    } finally {
      setLoading(false);
    }
  };

  const checkFavorite = async () => {
    if (!user) return;
    try {
      const res = await fetch(`/api/dashboard?userId=${user.id}&role=${user.role}`);
      const data = await res.json();
      if (data.favorites) {
        const match = data.favorites.find((f) => f.destinationId === id);
        if (match) {
          setIsSaved(true);
          setFavId(match._id);
        }
      }
    } catch (e) {
      console.error("Failed to check favorite status:", e);
    }
  };

  useEffect(() => {
    loadPageData();
  }, [id]);

  useEffect(() => {
    if (user) {
      checkFavorite();
    }
  }, [user, id]);

  const handleFavoriteToggle = async () => {
    if (!user) {
      router.push("/login");
      return;
    }
    setIsBookmarked(true);
    try {
      if (isSaved) {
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
        const res = await fetch("/api/dashboard", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "insert",
            collection: "favorites",
            data: { userId: user.id, destinationId: id }
          })
        });
        const data = await res.json();
        if (data.success) {
          setIsSaved(true);
          setFavId(data.id);
        }
      }
    } catch (e) {
      console.error("Bookmark toggle failed:", e);
    } finally {
      setIsBookmarked(false);
    }
  };

  const handleBookTrip = async () => {
    if (!user) {
      router.push("/login");
      return;
    }
    triggerModal("Book Destination", `Confirm booking trip itinerary to: ${destination.title}?`, "info", async () => {
      try {
        const res = await fetch("/api/dashboard", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "insert",
            collection: "trips",
            data: {
              userId: user.id,
              destination: destination.title,
              dates: `7 Days ${destination.category} Tour`,
              budget: `$${destination.budget}`,
              status: "upcoming"
            }
          })
        });
        if (res.ok) {
          triggerModal(
            "Trip Booked!",
            "Your trip has been booked successfully. View details in My Trips dashboard.",
            "info",
            null,
            false,
            "Ok"
          );
        } else {
          closeModal();
        }
      } catch (err) {
        console.error(err);
        closeModal();
      }
    });
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!user) {
      router.push("/login");
      return;
    }
    if (!newComment.trim() || submittingReview) return;

    setSubmittingReview(true);
    try {
      const res = await fetch("/api/dashboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "insert",
          collection: "reviews",
          data: {
            destinationId: id,
            userName: user.name || "Anonymous Traveller",
            rating: newRating,
            comment: newComment,
            flagged: false
          }
        })
      });
      const data = await res.json();
      if (data.success) {
        setReviews((prev) => [
          ...prev,
          {
            _id: data.id,
            destinationId: id,
            userName: user.name || "Anonymous Traveller",
            rating: newRating,
            comment: newComment,
            flagged: false
          }
        ]);
        setNewComment("");
        setNewRating(5);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center py-32">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 rounded-full border-2 border-violet-500 border-t-transparent animate-spin" />
          <p className="text-xs font-bold text-violet-500/60">Fetching destination profiles...</p>
        </div>
      </div>
    );
  }

  if (!destination) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center py-32 text-center gap-3">
        <span className="text-4xl">⚠️</span>
        <h3 className="text-xs font-black text-violet-955 dark:text-white uppercase tracking-wider">Destination Not Found</h3>
        <Link href="/explore" className="text-xs font-bold text-violet-650 hover:underline flex items-center gap-1">
          <LuArrowLeft className="h-4 w-4" /> Back to Explore
        </Link>
      </div>
    );
  }

  const averageRating = reviews.length > 0 
    ? (reviews.reduce((acc, r) => acc + (r.rating || 5), 0) / reviews.length).toFixed(1)
    : (destination.rating || "5.0");

  return (
    <>
      <ConfirmModal
        isOpen={modal.open}
        onClose={closeModal}
        onConfirm={modal.onConfirm}
        title={modal.title}
        message={modal.message}
        variant={modal.variant}
        confirmText="Confirm"
        cancelText={modal.cancelText || "Cancel"}
        showConfirm={modal.showConfirm !== false}
      />

      <div className="flex-1 w-full max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-bold text-violet-500/80">
          <Link href="/explore" className="hover:underline flex items-center gap-1">
            Explore
          </Link>
          <LuChevronRight className="h-3 w-3" />
          <span className="text-violet-850 dark:text-white">{destination.title}</span>
        </div>

        {/* Gallery / Detail Header Hero */}
        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Main Cover Image */}
          <div className="relative w-full h-[320px] md:h-[420px] rounded-2xl overflow-hidden bg-violet-100 dark:bg-violet-950/20 border border-violet-100 dark:border-violet-800/40">
            <Image
              src={destination.imageUrls?.[0] || "https://images.unsplash.com/photo-1506744038136-46273834b3fb"}
              alt={destination.title}
              fill
              className="object-cover"
            />
            {/* Category */}
            <span className="absolute z-10 top-4 left-4 bg-white/95 dark:bg-[#110326]/90 backdrop-blur-md text-[10px] font-bold text-violet-600 dark:text-violet-400 px-3 py-1 rounded-full border border-violet-200/20">
              {destination.category}
            </span>
          </div>

          {/* Core Info & Action CTA */}
          <div className="flex flex-col gap-6 bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-2xl p-6 shadow-sm">
            <div>
              <h1 className="text-2xl font-black text-violet-955 dark:text-white">{destination.title}</h1>
              <div className="flex items-center gap-1 text-xs text-violet-650 dark:text-violet-400 font-bold mt-1">
                <LuMapPin className="h-3.5 w-3.5" />
                <span>{destination.city ? `${destination.city}, ${destination.country}` : destination.country}</span>
              </div>
            </div>

            <p className="text-xs leading-relaxed font-semibold text-violet-855 dark:text-violet-300">
              {destination.description || destination.shortDescription}
            </p>

            <div className="grid grid-cols-3 gap-3 border-y border-violet-100 dark:border-violet-900/20 py-4 text-center">
              <div className="flex flex-col gap-0.5">
                <span className="text-[9px] font-bold text-violet-500/70 uppercase">Score Rating</span>
                <span className="text-sm font-black text-amber-500 flex items-center justify-center gap-0.5"><LuStar className="h-3.5 w-3.5 fill-amber-500" /> {averageRating}</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-[9px] font-bold text-violet-500/70 uppercase">Est. Cost</span>
                <span className="text-sm font-black text-emerald-500 flex items-center justify-center gap-0.5"><LuDollarSign className="h-3.5 w-3.5" /> {destination.budget}</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-[9px] font-bold text-violet-500/70 uppercase">Best Season</span>
                <span className="text-xs font-black text-violet-850 dark:text-violet-200 flex items-center justify-center gap-0.5"><LuCalendar className="h-3.5 w-3.5 text-violet-500" /> {destination.bestSeason}</span>
              </div>
            </div>

            {/* CTA action buttons */}
            <div className="flex gap-3">
              <button
                onClick={handleBookTrip}
                className="flex-1 py-3 text-xs font-black text-white bg-violet-600 hover:bg-violet-500 rounded-xl shadow-md flex items-center justify-center gap-1.5 cursor-pointer transition-all"
              >
                <LuLuggage className="h-4.5 w-4.5" /> Book Destination
              </button>
              <button
                disabled={isBookmarked}
                onClick={handleFavoriteToggle}
                className={`h-11 w-11 rounded-xl flex items-center justify-center border transition-all cursor-pointer ${
                  isSaved 
                    ? "bg-rose-500/10 text-rose-500 border-rose-500/20" 
                    : "border-violet-200 dark:border-violet-800 text-violet-500 hover:bg-violet-50 dark:hover:bg-violet-900/10"
                }`}
              >
                {isBookmarked ? (
                  <div className="h-3.5 w-3.5 rounded-full border border-violet-500 border-t-transparent animate-spin" />
                ) : (
                  <LuHeart className={`h-4.5 w-4.5 ${isSaved ? "fill-rose-500" : ""}`} />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="grid md:grid-cols-3 gap-8 border-t border-violet-100 dark:border-violet-900/30 pt-10">
          {/* Write Review Form */}
          <div className="md:col-span-1 flex flex-col gap-4 bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-2xl p-5 shadow-sm h-max">
            <h3 className="text-sm font-black text-violet-955 dark:text-white uppercase tracking-wider flex items-center gap-1"><LuCompass className="h-4.5 w-4.5 text-violet-650" /> Add Review</h3>
            <form onSubmit={handleSubmitReview} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-violet-500/80 uppercase tracking-wider">Score Rating</label>
                <select
                  value={newRating}
                  onChange={(e) => setNewRating(Number(e.target.value))}
                  className="px-3 py-2.5 rounded-xl border border-violet-200/50 dark:border-violet-800/40 bg-violet-50/20 dark:bg-[#070112]/40 text-xs font-bold text-violet-955 dark:text-white focus:outline-none"
                >
                  {[5, 4, 3, 2, 1].map((r) => (
                    <option key={r} value={r}>{r} Stars</option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-violet-500/80 uppercase tracking-wider">Your Message</label>
                <textarea
                  placeholder="Share details of your travel experience..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  rows="3"
                  className="px-3 py-2 rounded-xl border border-violet-200/50 dark:border-violet-800/40 bg-violet-50/20 dark:bg-[#070112]/40 text-xs font-semibold text-violet-955 dark:text-white focus:outline-none"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={submittingReview || !newComment.trim()}
                className="py-3 text-xs font-black text-white bg-violet-600 hover:bg-violet-500 rounded-xl shadow-md disabled:opacity-60 transition-all cursor-pointer"
              >
                {submittingReview ? "Submitting..." : "Submit Review"}
              </button>
            </form>
          </div>

          {/* List Reviews */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <h3 className="text-sm font-black text-violet-955 dark:text-white uppercase tracking-wider">Traveler Reviews ({reviews.length})</h3>
            <div className="flex flex-col gap-3">
              {reviews.map((r) => (
                <div key={r._id} className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-2xl p-4 flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-violet-955 dark:text-white">{r.userName}</span>
                    <span className="text-xs text-amber-500 flex items-center gap-0.5">
                      {Array.from({ length: r.rating || 5 }).map((_, i) => (
                        <LuStar key={i} className="h-3 w-3 fill-amber-500" />
                      ))}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-violet-855 dark:text-violet-300 italic">“ {r.comment} ”</p>
                </div>
              ))}
              {reviews.length === 0 && (
                <div className="text-center py-8 text-xs font-semibold text-violet-500/60 bg-violet-50/20 dark:bg-transparent rounded-2xl border border-dashed border-violet-100 dark:border-violet-900/20">
                  No reviews submitted for this destination yet. Be the first to share your thoughts!
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Related Destinations (AI Smart Recommendation Engine) */}
        {related.length > 0 && (
          <div className="border-t border-violet-100 dark:border-violet-900/30 pt-10">
            <h3 className="text-sm font-black text-violet-955 dark:text-white uppercase tracking-wider mb-6 flex items-center gap-1.5"><LuCompass className="h-4.5 w-4.5 text-violet-650" /> Related Destinations</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((dest) => (
                <DestinationCard key={dest._id} dest={dest} />
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
