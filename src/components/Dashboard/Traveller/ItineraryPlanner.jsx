"use client";

import React, { useState } from "react";
import { LuSparkles, LuLuggage, LuPlus, LuDollarSign, LuSettings, LuCheck, LuArrowRight } from "react-icons/lu";
import { motion, AnimatePresence } from "framer-motion";
import ConfirmModal from "@/components/ui/ConfirmModal";

export default function ItineraryPlanner({ user, destinations, executeMutation }) {
  const [destination, setDestination] = useState("");
  const [budget, setBudget] = useState(2000);
  const [days, setDays] = useState(3);
  const [style, setStyle] = useState("Adventure");
  const [interests, setInterests] = useState("Sightseeing");
  const [travelers, setTravelers] = useState(1);

  const [loading, setLoading] = useState(false);
  const [itinerary, setItinerary] = useState(null);

  const [modal, setModal] = useState({ open: false, title: "", message: "", variant: "info", showConfirm: false });
  const triggerModal = (title, message, variant = "info", showConfirm = false) => {
    setModal({ open: true, title, message, variant, showConfirm });
  };
  const closeModal = () => setModal((m) => ({ ...m, open: false }));

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!destination.trim()) return;

    setLoading(true);
    setItinerary(null);
    try {
      const res = await fetch("/api/ai/itinerary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ destination, budget, days, style, interests, travelers })
      });
      const data = await res.json();
      if (!data.error) {
        setItinerary(data);
      }
    } catch (err) {
      console.error("Itinerary generation failed:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSavePlan = async () => {
    if (!itinerary) return;
    try {
      await executeMutation("insert", "trips", {
        userId: user.id || "demo-user-id",
        destination: destination,
        dates: `${days} Days ${style} Excursion`,
        budget: `$${budget}`,
        status: "upcoming"
      });
      triggerModal("Itinerary Saved!", "Your itinerary has been successfully saved to My Trips!", "info", false);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="flex flex-col gap-6 max-w-5xl mx-auto">
      {/* Title */}
      <div>
        <h2 className="text-sm font-black text-violet-955 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
          <LuSparkles className="h-4.5 w-4.5 text-violet-600 animate-pulse" /> Smart AI Itinerary Generator
        </h2>
        <p className="text-xs text-violet-600/50 mt-1">Configure your constraints and let our AI compile dynamic hour-by-hour schedules.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 items-start">
        {/* Form Controls */}
        <form onSubmit={handleGenerate} className="lg:col-span-1 bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-2xl p-5 flex flex-col gap-4 shadow-sm">
          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-bold text-violet-500/80 uppercase tracking-wider">Destination</label>
            <input
              type="text"
              placeholder="e.g. Kyoto, Paris, Rome..."
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl border border-violet-200/50 dark:border-violet-800/40 bg-violet-50/20 dark:bg-[#070112]/40 text-xs font-semibold text-violet-955 dark:text-white focus:outline-none"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold text-violet-500/80 uppercase tracking-wider">Days Length</label>
              <input
                type="number"
                min="1"
                max="10"
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
                className="px-3.5 py-2.5 rounded-xl border border-violet-200/50 dark:border-violet-800/40 bg-violet-50/20 dark:bg-[#070112]/40 text-xs font-bold text-violet-955 dark:text-white focus:outline-none"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold text-violet-500/80 uppercase tracking-wider">Travelers</label>
              <input
                type="number"
                min="1"
                max="8"
                value={travelers}
                onChange={(e) => setTravelers(Number(e.target.value))}
                className="px-3.5 py-2.5 rounded-xl border border-violet-200/50 dark:border-violet-800/40 bg-violet-50/20 dark:bg-[#070112]/40 text-xs font-bold text-violet-955 dark:text-white focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-bold text-violet-500/80 uppercase tracking-wider">Budget Cap ($)</label>
            <input
              type="number"
              min="500"
              max="10000"
              step="100"
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              className="px-3.5 py-2.5 rounded-xl border border-violet-200/50 dark:border-violet-800/40 bg-violet-50/20 dark:bg-[#070112]/40 text-xs font-bold text-violet-955 dark:text-white focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-bold text-violet-500/80 uppercase tracking-wider">Travel Style</label>
            <select
              value={style}
              onChange={(e) => setStyle(e.target.value)}
              className="px-3 py-2.5 rounded-xl border border-violet-200/50 dark:border-violet-800/40 bg-violet-50/20 dark:bg-[#070112]/40 text-xs font-semibold text-violet-955 dark:text-white focus:outline-none"
            >
              {["Adventure", "Relaxation", "Cultural", "Romantic", "Luxury"].map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 text-xs font-black text-white bg-violet-600 hover:bg-violet-500 rounded-xl shadow-md disabled:opacity-60 transition-all cursor-pointer mt-2"
          >
            {loading ? "Generating plan..." : "Generate Itinerary"}
          </button>
        </form>

        {/* View Details Screen */}
        <div className="lg:col-span-2 flex flex-col gap-4 min-h-[300px]">
          {loading && (
            <div className="flex-1 bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-2xl p-10 flex flex-col items-center justify-center gap-3 animate-pulse shadow-sm">
              <div className="h-8 w-8 rounded-full border-2 border-violet-500 border-t-transparent animate-spin" />
              <p className="text-xs font-bold text-violet-500/60">AI is designing day schedule, dynamic budgets, and packing lists...</p>
            </div>
          )}

          {!loading && !itinerary && (
            <div className="flex-1 bg-violet-50/20 dark:bg-[#110326]/10 border border-dashed border-violet-200 dark:border-violet-800/40 rounded-2xl p-10 flex flex-col items-center justify-center text-center shadow-sm">
              <span className="text-4xl mb-3">🗺️</span>
              <h3 className="text-xs font-black text-violet-955 dark:text-white uppercase tracking-wider">No Active Plan Generated</h3>
              <p className="text-[11px] text-violet-600/50 max-w-sm mt-1">Configure your destination preferences on the left controls bar to output holiday scheduling plans.</p>
            </div>
          )}

          {itinerary && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-2xl p-6 flex flex-col gap-5 shadow-sm"
            >
              {/* Plan Header */}
              <div className="flex items-center justify-between border-b border-violet-100 dark:border-violet-900/30 pb-4">
                <div>
                  <h3 className="text-base font-black text-violet-955 dark:text-white">{itinerary.title}</h3>
                  <p className="text-xs text-violet-600/60 dark:text-violet-400/60 font-semibold mt-0.5">{itinerary.summary}</p>
                </div>
                <button
                  onClick={handleSavePlan}
                  className="px-3.5 py-2 text-xs font-black text-white bg-emerald-500 hover:bg-emerald-600 rounded-xl shadow-md cursor-pointer flex items-center gap-1 transition-all"
                >
                  <LuCheck className="h-4 w-4" /> Save Plan
                </button>
              </div>

              {/* Cost / Allocation Metrics */}
              <div>
                <h4 className="text-[10px] font-bold text-violet-500/80 uppercase tracking-wider mb-2">Dynamic Budget Allocation</h4>
                <div className="grid grid-cols-4 gap-2 text-center">
                  {Object.entries(itinerary.budgetBreakdown || {}).map(([key, val]) => (
                    <div key={key} className="bg-violet-50/40 dark:bg-[#070112]/50 border border-violet-100 dark:border-violet-900/10 p-2.5 rounded-xl flex flex-col gap-1 capitalize">
                      <span className="text-[9px] text-violet-500 font-bold">{key}</span>
                      <span className="text-xs text-violet-955 dark:text-white font-extrabold">{val}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Day schedules */}
              <div className="flex flex-col gap-3">
                <h4 className="text-[10px] font-bold text-violet-500/80 uppercase tracking-wider">Day Schedule Breakdown</h4>
                {itinerary.days?.map((d) => (
                  <div key={d.dayNumber} className="border border-violet-100/80 dark:border-violet-900/20 rounded-xl overflow-hidden bg-violet-50/20">
                    <div className="bg-violet-500/10 px-4 py-2 text-xs font-black text-violet-955 dark:text-white border-b border-violet-100 dark:border-violet-900/20">
                      Day {d.dayNumber}
                    </div>
                    <div className="p-3 divide-y divide-violet-100/55 dark:divide-violet-900/10">
                      {d.schedule?.map((item, sIdx) => (
                        <div key={sIdx} className="flex justify-between items-center py-2 text-xs">
                          <span className="font-bold text-violet-650 shrink-0 w-20">{item.time}</span>
                          <span className="flex-1 font-semibold text-violet-855 dark:text-violet-200 px-4">{item.activity}</span>
                          <span className="font-extrabold text-emerald-500 shrink-0">{item.cost}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Packing list & tips */}
              <div className="grid sm:grid-cols-2 gap-4 border-t border-violet-100 dark:border-violet-900/30 pt-4">
                <div>
                  <h4 className="text-[10px] font-bold text-violet-500/80 uppercase tracking-wider mb-2">Packing Essentials</h4>
                  <ul className="text-xs text-violet-855 dark:text-violet-200 list-disc list-inside space-y-1 font-semibold">
                    {itinerary.packingList?.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-[10px] font-bold text-violet-500/80 uppercase tracking-wider mb-2">Travel Tips</h4>
                  <ul className="text-xs text-violet-855 dark:text-violet-200 list-disc list-inside space-y-1 font-semibold">
                    {itinerary.tips?.map((tip) => (
                      <li key={tip}>{tip}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
      <ConfirmModal
        isOpen={modal.open}
        onClose={closeModal}
        title={modal.title}
        message={modal.message}
        variant={modal.variant}
        showConfirm={modal.showConfirm}
        cancelText="Ok"
      />
    </div>
  );
}
