"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { LuPlus, LuTrash2, LuCalendar, LuDollarSign, LuLuggage } from "react-icons/lu";
import { motion, AnimatePresence } from "framer-motion";
import ConfirmModal from "@/components/ui/ConfirmModal";

export default function MyTripsPage() {
  const { user, isPending } = useAuth();
  const router = useRouter();
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  // ConfirmModal states
  const [modal, setModal] = useState({ open: false, title: "", message: "", variant: "danger", onConfirm: () => {} });

  const triggerModal = (title, message, variant, onConfirm) => {
    setModal({ open: true, title, message, variant, onConfirm });
  };
  const closeModal = () => setModal((m) => ({ ...m, open: false }));

  const fetchTrips = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/dashboard?userId=${user.id}&role=${user.role}`);
      const data = await res.json();
      if (!data.error) {
        setTrips(data.trips || []);
      }
    } catch (e) {
      console.error("Failed to load user trips:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isPending && !user) {
      router.push("/login");
    } else if (user) {
      fetchTrips();
    }
  }, [user, isPending]);

  const executeMutation = async (action, collection, data = {}, id = null) => {
    try {
      const res = await fetch("/api/dashboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, collection, data, id })
      });
      const result = await res.json();
      if (result.success) {
        fetchTrips();
      }
    } catch (e) {
      console.error("Trip page mutation error:", e);
    }
  };

  if (isPending || loading) {
    return (
      <div className="flex-1 flex items-center justify-center py-32">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 rounded-full border-2 border-violet-500 border-t-transparent animate-spin" />
          <p className="text-xs font-bold text-violet-500/60">Loading your itineraries...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <ConfirmModal
        isOpen={modal.open}
        onClose={closeModal}
        onConfirm={modal.onConfirm}
        title={modal.title}
        message={modal.message}
        variant={modal.variant}
        confirmText={modal.title.toLowerCase().includes("delete") ? "Delete" : "Confirm"}
      />
      
      <div className="flex-1 w-full max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-3 mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-100/80 dark:bg-violet-900/30 text-violet-650 dark:text-violet-300 text-xs font-bold border border-violet-200/30">
            <LuLuggage className="h-3.5 w-3.5" />
            <span>My Trips</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-violet-955 dark:text-white">
            Manage Your Custom Itineraries
          </h1>
          <p className="text-sm text-violet-850/60 dark:text-violet-200/60 max-w-xl">
            Access, view, add or delete your planned excursions, flights, and sightseeing tours here.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-black text-violet-955 dark:text-white uppercase tracking-wider">My Excursions</h2>
            <button onClick={() => {
              triggerModal("Plan New Trip", "Would you like to auto-generate a new plan with IntelliTrip AI?", "info", () => {
                executeMutation("insert", "trips", {
                  userId: user.id || "demo-user-id",
                  destination: "Rome, Italy",
                  dates: "Oct 12 - Oct 18, 2026",
                  budget: "$1,900",
                  status: "planned"
                });
                closeModal();
              });
            }} className="text-xs font-black text-white bg-gradient-to-r from-violet-650 to-indigo-500 px-3.5 py-2.5 rounded-xl flex items-center gap-1 cursor-pointer">
              <LuPlus className="h-4 w-4" /> Add Trip
            </button>
          </div>

          <AnimatePresence>
            {trips.length === 0 ? (
              <div className="text-center py-16 text-xs font-semibold text-violet-500/60">
                You haven't scheduled any trips yet. Click "Add Trip" above to plan a new journey!
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {trips.map((t) => (
                  <motion.div
                    key={t._id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-2xl p-5 flex flex-col gap-4 relative"
                  >
                    <div className="flex items-start justify-between">
                      <span className="text-3xl">✈️</span>
                      <button onClick={() => {
                        triggerModal("Delete Trip", `Are you sure you want to delete your trip to ${t.destination}?`, "danger", () => {
                          executeMutation("delete", "trips", {}, t._id);
                          closeModal();
                        });
                      }} className="h-7 w-7 rounded-lg hover:bg-rose-500/10 text-rose-500 flex items-center justify-center cursor-pointer transition-colors border border-transparent hover:border-rose-500/20">
                        <LuTrash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div>
                      <h3 className="text-sm font-black text-violet-955 dark:text-white">{t.destination}</h3>
                      <p className="text-[11px] font-semibold text-violet-600/60 dark:text-violet-400/60 flex items-center gap-1 mt-1">
                        <LuCalendar className="h-3.5 w-3.5" /> {t.dates}
                      </p>
                      <p className="text-[11px] font-semibold text-violet-600/60 dark:text-violet-400/60 flex items-center gap-1 mt-0.5">
                        <LuDollarSign className="h-3.5 w-3.5" /> Budget: {t.budget}
                      </p>
                    </div>
                    <span className={`text-[10px] font-black px-2.5 py-1 rounded-full border w-max capitalize ${
                      t.status === "upcoming" ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" : t.status === "completed" ? "bg-gray-500/10 text-gray-500 border-gray-500/20" : "bg-violet-500/10 text-violet-500 border-violet-500/20"
                    }`}>
                      {t.status}
                    </span>
                  </motion.div>
                ))}
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}
