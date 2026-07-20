"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import ConfirmModal from "@/components/ui/ConfirmModal";
import {
  LuUsers,
  LuGlobe,
  LuMessageSquare,
  LuLuggage,
  LuTrendingUp,
  LuShield,
  LuBan,
  LuTrash2,
  LuPencil,
  LuStar,
  LuEye,
  LuCheck,
  LuArrowUp,
  LuArrowDown,
} from "react-icons/lu";

const MOCK_STATS = [
  { label: "Total Users", value: "1,247", icon: <LuUsers className="h-5 w-5" />, trend: "+24", color: "violet" },
  { label: "Destinations", value: "386", icon: <LuGlobe className="h-5 w-5" />, trend: "+12", color: "emerald" },
  { label: "Active Trips", value: "89", icon: <LuLuggage className="h-5 w-5" />, trend: "+7", color: "amber" },
  { label: "Reviews", value: "2,415", icon: <LuMessageSquare className="h-5 w-5" />, trend: "+52", color: "rose" },
];

const MOCK_USERS = [
  { id: "u1", name: "Sarah Mitchell", email: "sarah@gmail.com", role: "user", status: "active", joined: "Jan 2026", trips: 5 },
  { id: "u2", name: "James Park", email: "james@travel.co", role: "organizer", status: "active", joined: "Mar 2026", trips: 0 },
  { id: "u3", name: "Emily Chen", email: "emily@outlook.com", role: "user", status: "active", joined: "Feb 2026", trips: 12 },
  { id: "u4", name: "Ahmed Hassan", email: "ahmed@yahoo.com", role: "organizer", status: "banned", joined: "Dec 2025", trips: 0 },
  { id: "u5", name: "Lisa Johnson", email: "lisa@gmail.com", role: "user", status: "active", joined: "Apr 2026", trips: 3 },
];

const MOCK_DESTINATIONS = [
  { id: "d1", name: "Bali Paradise Resort", country: "Indonesia", category: "Beach", budget: "$150/day", rating: 4.8, views: 2400 },
  { id: "d2", name: "Swiss Alpine Trek", country: "Switzerland", category: "Adventure", budget: "$280/day", rating: 4.6, views: 1800 },
  { id: "d3", name: "Kyoto Temple Walk", country: "Japan", category: "Cultural", budget: "$120/day", rating: 4.9, views: 3200 },
  { id: "d4", name: "Sahara Night Camp", country: "Morocco", category: "Adventure", budget: "$90/day", rating: 4.5, views: 1500 },
];

const MOCK_REVIEWS = [
  { id: "r1", user: "Alex W.", destination: "Bali Paradise", rating: 5, comment: "Incredible sunsets and perfect vibes. Would visit again!", date: "1 day ago", flagged: false },
  { id: "r2", user: "Mark T.", destination: "Swiss Alpine", rating: 2, comment: "Very overpriced and overcrowded. Not worth the hype.", date: "2 days ago", flagged: true },
  { id: "r3", user: "Nina R.", destination: "Kyoto Temple", rating: 5, comment: "Peaceful and beautiful. A spiritual experience.", date: "3 days ago", flagged: false },
];

const colorMap = {
  violet: { bg: "bg-violet-500/10", text: "text-violet-600 dark:text-violet-400", trend: "text-violet-500" },
  rose: { bg: "bg-rose-500/10", text: "text-rose-600 dark:text-rose-400", trend: "text-rose-500" },
  emerald: { bg: "bg-emerald-500/10", text: "text-emerald-600 dark:text-emerald-400", trend: "text-emerald-500" },
  amber: { bg: "bg-amber-500/10", text: "text-amber-600 dark:text-amber-400", trend: "text-amber-500" },
};

const roleBadge = {
  admin: "bg-rose-500/10 text-rose-500 border-rose-500/20",
  organizer: "bg-amber-500/10 text-amber-500 border-amber-500/20",
  user: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
};

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
};
const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
};

export default function AdminOverview({ user }) {
  const [modal, setModal] = useState({ open: false, title: "", message: "", variant: "danger", onConfirm: () => {} });
  const [users, setUsers] = useState(MOCK_USERS);
  const [destinations, setDestinations] = useState(MOCK_DESTINATIONS);
  const [reviews, setReviews] = useState(MOCK_REVIEWS);

  const openModal = (title, message, variant, onConfirm) => {
    setModal({ open: true, title, message, variant, onConfirm });
  };
  const closeModal = () => setModal((m) => ({ ...m, open: false }));

  // User Actions
  const handleBanUser = (userId) => {
    const u = users.find((x) => x.id === userId);
    const isBanned = u?.status === "banned";
    openModal(
      isBanned ? "Unban User" : "Ban User",
      `Are you sure you want to ${isBanned ? "unban" : "ban"} ${u?.name}? ${isBanned ? "They will regain access to the platform." : "They will lose access immediately."}`,
      isBanned ? "info" : "danger",
      () => {
        setUsers((prev) => prev.map((x) => x.id === userId ? { ...x, status: isBanned ? "active" : "banned" } : x));
        closeModal();
      }
    );
  };

  const handlePromoteUser = (userId) => {
    const u = users.find((x) => x.id === userId);
    const nextRole = u?.role === "user" ? "organizer" : u?.role === "organizer" ? "admin" : "user";
    openModal(
      "Change User Role",
      `Promote ${u?.name} from "${u?.role}" to "${nextRole}"? This changes their permissions.`,
      "warning",
      () => {
        setUsers((prev) => prev.map((x) => x.id === userId ? { ...x, role: nextRole } : x));
        closeModal();
      }
    );
  };

  const handleDeleteUser = (userId) => {
    const u = users.find((x) => x.id === userId);
    openModal(
      "Delete User",
      `Permanently delete ${u?.name}? This will remove all their data, trips, and reviews. This action cannot be undone.`,
      "danger",
      () => {
        setUsers((prev) => prev.filter((x) => x.id !== userId));
        closeModal();
      }
    );
  };

  // Destination Actions
  const handleDeleteDestination = (destId) => {
    const d = destinations.find((x) => x.id === destId);
    openModal(
      "Delete Destination",
      `Permanently delete "${d?.name}"? All associated trips and reviews will also be removed.`,
      "danger",
      () => {
        setDestinations((prev) => prev.filter((x) => x.id !== destId));
        closeModal();
      }
    );
  };

  // Review Actions
  const handleDeleteReview = (reviewId) => {
    const r = reviews.find((x) => x.id === reviewId);
    openModal(
      "Delete Review",
      `Delete this review by ${r?.user}? "${r?.comment?.slice(0, 60)}..."`,
      "danger",
      () => {
        setReviews((prev) => prev.filter((x) => x.id !== reviewId));
        closeModal();
      }
    );
  };

  const handleApproveReview = (reviewId) => {
    openModal(
      "Approve Review",
      "Mark this review as approved and remove the flag?",
      "info",
      () => {
        setReviews((prev) => prev.map((x) => x.id === reviewId ? { ...x, flagged: false } : x));
        closeModal();
      }
    );
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="flex flex-col gap-6">
      {/* Confirm Modal */}
      <ConfirmModal
        isOpen={modal.open}
        onClose={closeModal}
        onConfirm={modal.onConfirm}
        title={modal.title}
        message={modal.message}
        variant={modal.variant}
        confirmText={modal.title?.includes("Delete") ? "Delete" : modal.title?.includes("Ban") ? "Ban" : "Confirm"}
      />

      {/* Welcome */}
      <motion.div variants={item}>
        <h1 className="text-lg font-black text-violet-955 dark:text-white">
          Admin Control Panel <span className="text-rose-500">🛡️</span>
        </h1>
        <p className="text-xs font-semibold text-violet-800/50 dark:text-violet-300/50 mt-1">
          Full platform oversight. Manage users, destinations, and content.
        </p>
      </motion.div>

      {/* Stats */}
      <motion.div variants={item} className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {MOCK_STATS.map((stat) => {
          const c = colorMap[stat.color];
          return (
            <div key={stat.label} className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-xl p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className={`h-9 w-9 rounded-xl ${c.bg} flex items-center justify-center ${c.text}`}>{stat.icon}</div>
                <span className={`text-[10px] font-black flex items-center gap-0.5 ${c.trend}`}>
                  <LuTrendingUp className="h-3 w-3" />{stat.trend}
                </span>
              </div>
              <div>
                <p className="text-xl font-black text-violet-955 dark:text-white">{stat.value}</p>
                <p className="text-[10px] font-bold text-violet-800/50 dark:text-violet-300/50 uppercase tracking-wider">{stat.label}</p>
              </div>
            </div>
          );
        })}
      </motion.div>

      {/* Manage Users */}
      <motion.div variants={item} className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-xl p-5">
        <h2 className="text-xs font-black text-violet-955 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-2">
          <LuUsers className="h-4 w-4 text-violet-500" /> Manage Users
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px]">
            <thead>
              <tr className="border-b border-violet-100 dark:border-violet-900/30">
                {["User", "Role", "Status", "Joined", "Trips", "Actions"].map((h) => (
                  <th key={h} className="text-left text-[10px] font-black text-violet-500/60 dark:text-violet-400/60 uppercase tracking-wider pb-3 px-2">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-b border-violet-100/50 dark:border-violet-900/20 last:border-0">
                  <td className="py-3 px-2">
                    <div>
                      <p className="text-xs font-bold text-violet-955 dark:text-white">{u.name}</p>
                      <p className="text-[10px] text-violet-600/50 dark:text-violet-400/50">{u.email}</p>
                    </div>
                  </td>
                  <td className="py-3 px-2">
                    <span className={`text-[9px] font-black px-2 py-1 rounded-full border capitalize ${roleBadge[u.role]}`}>{u.role}</span>
                  </td>
                  <td className="py-3 px-2">
                    <span className={`text-[9px] font-black px-2 py-1 rounded-full border ${u.status === "active" ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" : "bg-rose-500/10 text-rose-500 border-rose-500/20"}`}>
                      {u.status}
                    </span>
                  </td>
                  <td className="py-3 px-2 text-[10px] font-semibold text-violet-600/60 dark:text-violet-400/60">{u.joined}</td>
                  <td className="py-3 px-2 text-xs font-bold text-violet-955 dark:text-white">{u.trips}</td>
                  <td className="py-3 px-2">
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handlePromoteUser(u.id)}
                        title="Change Role"
                        className="h-7 w-7 rounded-lg bg-violet-500/10 hover:bg-violet-500/20 flex items-center justify-center text-violet-500 transition-colors cursor-pointer"
                      >
                        <LuArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => handleBanUser(u.id)}
                        title={u.status === "banned" ? "Unban" : "Ban"}
                        className="h-7 w-7 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 flex items-center justify-center text-amber-500 transition-colors cursor-pointer"
                      >
                        <LuBan className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteUser(u.id)}
                        title="Delete"
                        className="h-7 w-7 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 flex items-center justify-center text-rose-500 transition-colors cursor-pointer"
                      >
                        <LuTrash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Manage Destinations */}
      <motion.div variants={item} className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-xl p-5">
        <h2 className="text-xs font-black text-violet-955 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-2">
          <LuGlobe className="h-4 w-4 text-violet-500" /> Manage Destinations
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px]">
            <thead>
              <tr className="border-b border-violet-100 dark:border-violet-900/30">
                {["Destination", "Category", "Budget", "Rating", "Views", "Actions"].map((h) => (
                  <th key={h} className="text-left text-[10px] font-black text-violet-500/60 dark:text-violet-400/60 uppercase tracking-wider pb-3 px-2">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {destinations.map((d) => (
                <tr key={d.id} className="border-b border-violet-100/50 dark:border-violet-900/20 last:border-0">
                  <td className="py-3 px-2">
                    <div>
                      <p className="text-xs font-bold text-violet-955 dark:text-white">{d.name}</p>
                      <p className="text-[10px] text-violet-600/50 dark:text-violet-400/50">{d.country}</p>
                    </div>
                  </td>
                  <td className="py-3 px-2">
                    <span className="text-[10px] font-black px-2 py-1 rounded-full bg-violet-500/10 text-violet-500 border border-violet-500/20">{d.category}</span>
                  </td>
                  <td className="py-3 px-2 text-xs font-bold text-violet-955 dark:text-white">{d.budget}</td>
                  <td className="py-3 px-2">
                    <span className="text-xs font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1">
                      <LuStar className="h-3 w-3" />{d.rating}
                    </span>
                  </td>
                  <td className="py-3 px-2">
                    <span className="text-xs font-semibold text-violet-600/60 dark:text-violet-400/60 flex items-center gap-1">
                      <LuEye className="h-3 w-3" />{d.views.toLocaleString()}
                    </span>
                  </td>
                  <td className="py-3 px-2">
                    <div className="flex items-center gap-1.5">
                      <button title="Edit" className="h-7 w-7 rounded-lg bg-violet-500/10 hover:bg-violet-500/20 flex items-center justify-center text-violet-500 transition-colors cursor-pointer">
                        <LuPencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteDestination(d.id)}
                        title="Delete"
                        className="h-7 w-7 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 flex items-center justify-center text-rose-500 transition-colors cursor-pointer"
                      >
                        <LuTrash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Manage Reviews */}
      <motion.div variants={item} className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-xl p-5">
        <h2 className="text-xs font-black text-violet-955 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-2">
          <LuMessageSquare className="h-4 w-4 text-violet-500" /> Review Moderation
        </h2>
        <div className="flex flex-col gap-3">
          {reviews.map((r) => (
            <div
              key={r.id}
              className={`flex items-start gap-3 p-4 rounded-xl border ${
                r.flagged
                  ? "bg-rose-50/50 dark:bg-rose-950/10 border-rose-200/50 dark:border-rose-900/30"
                  : "bg-violet-50/50 dark:bg-violet-950/20 border-violet-100/50 dark:border-violet-900/20"
              }`}
            >
              <div className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 ${r.flagged ? "bg-rose-500/10" : "bg-violet-500/10"}`}>
                <LuMessageSquare className={`h-3.5 w-3.5 ${r.flagged ? "text-rose-500" : "text-violet-500"}`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="text-xs font-black text-violet-955 dark:text-white">{r.user}</p>
                  <span className="text-[10px] text-violet-600/50 dark:text-violet-400/50">on {r.destination}</span>
                  {r.flagged && (
                    <span className="text-[9px] font-black px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-500 border border-rose-500/20">⚠ Flagged</span>
                  )}
                </div>
                <div className="flex items-center gap-0.5 mt-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <LuStar key={i} className={`h-3 w-3 ${i < r.rating ? "text-amber-500 fill-amber-500" : "text-violet-200 dark:text-violet-800"}`} />
                  ))}
                </div>
                <p className="text-[10px] font-semibold text-violet-800/60 dark:text-violet-300/60 mt-1">{r.comment}</p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                {r.flagged && (
                  <button
                    onClick={() => handleApproveReview(r.id)}
                    title="Approve"
                    className="h-7 w-7 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 flex items-center justify-center text-emerald-500 transition-colors cursor-pointer"
                  >
                    <LuCheck className="h-3.5 w-3.5" />
                  </button>
                )}
                <button
                  onClick={() => handleDeleteReview(r.id)}
                  title="Delete"
                  className="h-7 w-7 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 flex items-center justify-center text-rose-500 transition-colors cursor-pointer"
                >
                  <LuTrash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
