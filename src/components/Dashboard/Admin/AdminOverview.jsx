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
  LuChevronDown,
} from "react-icons/lu";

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

export default function AdminOverview({ user, destinations = [], trips = [], favorites = [], reviews = [], users = [], onMutate }) {
  const [modal, setModal] = useState({ open: false, title: "", message: "", variant: "danger", onConfirm: () => {} });
  const [roleChanging, setRoleChanging] = useState(null); // userId being changed

  const openModal = (title, message, variant, onConfirm) => {
    setModal({ open: true, title, message, variant, onConfirm });
  };
  const closeModal = () => setModal((m) => ({ ...m, open: false }));

  const stats = [
    { label: "Total Users", value: users.length.toString(), icon: <LuUsers className="h-5 w-5" />, trend: `+${users.length}`, color: "violet" },
    { label: "Destinations", value: destinations.length.toString(), icon: <LuGlobe className="h-5 w-5" />, trend: `+${destinations.length}`, color: "emerald" },
    { label: "Active Trips", value: trips.length.toString(), icon: <LuLuggage className="h-5 w-5" />, trend: `+${trips.length}`, color: "amber" },
    { label: "Reviews", value: reviews.length.toString(), icon: <LuMessageSquare className="h-5 w-5" />, trend: `+${reviews.length}`, color: "rose" },
  ];

  // User Actions
  const handleBanUser = (targetUser) => {
    const isBanned = targetUser.status === "banned";
    openModal(
      isBanned ? "Unban User" : "Ban User",
      `Are you sure you want to ${isBanned ? "unban" : "ban"} ${targetUser.name}?`,
      isBanned ? "info" : "danger",
      () => {
        if (onMutate) onMutate("update", "user", { status: isBanned ? "active" : "banned" }, targetUser._id);
        closeModal();
      }
    );
  };

  const handleRoleChange = (targetUser, newRole) => {
    if (newRole === (targetUser.role || "user")) return;
    openModal(
      "Change User Role",
      `Switch ${targetUser.name} from "${targetUser.role || "user"}" to "${newRole}"?`,
      "warning",
      async () => {
        setRoleChanging(targetUser.id || targetUser._id?.toString());
        if (onMutate) await onMutate("update-user-role", "user", { role: newRole }, targetUser.id || targetUser._id?.toString());
        setRoleChanging(null);
        closeModal();
      }
    );
  };

  const handleDeleteUser = (targetUser) => {
    openModal(
      "Delete User",
      `Permanently delete ${targetUser.name}? This will remove all their data.`,
      "danger",
      () => {
        if (onMutate) onMutate("delete", "user", {}, targetUser._id);
        closeModal();
      }
    );
  };

  // Destination Actions
  const handleDeleteDestination = (dest) => {
    openModal(
      "Delete Destination",
      `Permanently delete "${dest.title}"?`,
      "danger",
      () => {
        if (onMutate) onMutate("delete", "destinations", {}, dest._id);
        closeModal();
      }
    );
  };

  // Review Actions
  const handleDeleteReview = (review) => {
    openModal(
      "Delete Review",
      `Delete review by ${review.userName}?`,
      "danger",
      () => {
        if (onMutate) onMutate("delete", "reviews", {}, review._id);
        closeModal();
      }
    );
  };

  const handleApproveReview = (review) => {
    openModal(
      "Approve Review",
      "Mark this review as approved and remove the flag?",
      "info",
      () => {
        if (onMutate) onMutate("update", "reviews", { flagged: false }, review._id);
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
        {stats.map((stat) => {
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
          <span className="ml-auto text-[10px] font-bold text-violet-500/60 normal-case">{users.length} total</span>
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px]">
            <thead>
              <tr className="border-b border-violet-100 dark:border-violet-900/30">
                {["User", "Role", "Status", "Actions"].map((h) => (
                  <th key={h} className="text-left text-[10px] font-black text-violet-500/60 dark:text-violet-400/60 uppercase tracking-wider pb-3 px-2">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id} className="border-b border-violet-100/50 dark:border-violet-900/20 last:border-0 hover:bg-violet-50/30 dark:hover:bg-violet-950/10 transition-colors">
                  <td className="py-3 px-2">
                    <div>
                      <p className="text-xs font-bold text-violet-955 dark:text-white">{u.name}</p>
                      <p className="text-[10px] text-violet-600/50 dark:text-violet-400/50">{u.email}</p>
                    </div>
                  </td>

                  {/* ── Inline Role Switcher ── */}
                  <td className="py-3 px-2">
                    <div className="relative inline-flex items-center">
                      <select
                        value={u.role || "user"}
                        disabled={roleChanging === (u.id || u._id?.toString())}
                        onChange={(e) => handleRoleChange(u, e.target.value)}
                        className={`appearance-none text-[10px] font-black pl-2.5 pr-7 py-1 rounded-full border cursor-pointer focus:outline-none transition-all ${
                          (u.role || "user") === "admin"
                            ? "bg-rose-500/10 text-rose-600 border-rose-500/20 dark:text-rose-400"
                            : (u.role || "user") === "organizer"
                            ? "bg-amber-500/10 text-amber-600 border-amber-500/20 dark:text-amber-400"
                            : "bg-emerald-500/10 text-emerald-600 border-emerald-500/20 dark:text-emerald-400"
                        } ${roleChanging === (u.id || u._id?.toString()) ? "opacity-50 pointer-events-none" : "hover:opacity-80"}`}
                      >
                        <option value="user">Traveller</option>
                        <option value="organizer">Organizer</option>
                        <option value="admin">Admin</option>
                      </select>
                      <LuChevronDown className="pointer-events-none absolute right-2 h-3 w-3 opacity-60" />
                      {roleChanging === (u.id || u._id?.toString()) && (
                        <span className="ml-2 h-3 w-3 rounded-full border border-violet-500 border-t-transparent animate-spin inline-block" />
                      )}
                    </div>
                  </td>

                  <td className="py-3 px-2">
                    <span className={`text-[9px] font-black px-2 py-1 rounded-full border ${u.status === "banned" ? "bg-rose-500/10 text-rose-500 border-rose-500/20" : "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"}`}>
                      {u.status || "active"}
                    </span>
                  </td>
                  <td className="py-3 px-2">
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handleBanUser(u)}
                        title={u.status === "banned" ? "Unban" : "Ban"}
                        className="h-7 w-7 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 flex items-center justify-center text-amber-500 transition-colors cursor-pointer"
                      >
                        <LuBan className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteUser(u)}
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
                {["Destination", "Category", "Budget", "Rating", "Actions"].map((h) => (
                  <th key={h} className="text-left text-[10px] font-black text-violet-500/60 dark:text-violet-400/60 uppercase tracking-wider pb-3 px-2">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {destinations.slice(0, 3).map((d) => (
                <tr key={d._id} className="border-b border-violet-100/50 dark:border-violet-900/20 last:border-0">
                  <td className="py-3 px-2">
                    <div>
                      <p className="text-xs font-bold text-violet-955 dark:text-white">{d.title}</p>
                      <p className="text-[10px] text-violet-600/50 dark:text-violet-400/50">{d.country}</p>
                    </div>
                  </td>
                  <td className="py-3 px-2">
                    <span className="text-[10px] font-black px-2 py-1 rounded-full bg-violet-500/10 text-violet-500 border border-violet-500/20">{d.category}</span>
                  </td>
                  <td className="py-3 px-2 text-xs font-bold text-violet-955 dark:text-white">${d.budget}</td>
                  <td className="py-3 px-2">
                    <span className="text-xs font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1">
                      <LuStar className="h-3 w-3" />{d.rating}
                    </span>
                  </td>
                  <td className="py-3 px-2">
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handleDeleteDestination(d)}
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
          {reviews.slice(0, 3).map((r) => {
            const dest = destinations.find(d => d._id === r.destinationId);
            return (
              <div
                key={r._id}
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
                    <p className="text-xs font-black text-violet-955 dark:text-white">{r.userName || "Anonymous"}</p>
                    <span className="text-[10px] text-violet-600/50 dark:text-violet-400/50">on {dest?.title || "Destination"}</span>
                    {r.flagged && (
                      <span className="text-[9px] font-black px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-500 border border-rose-500/20">⚠ Flagged</span>
                    )}
                  </div>
                  <div className="flex items-center gap-0.5 mt-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <LuStar key={i} className={`h-3 w-3 ${i < (r.rating || 5) ? "text-amber-500 fill-amber-500" : "text-violet-200 dark:text-violet-800"}`} />
                    ))}
                  </div>
                  <p className="text-[10px] font-semibold text-violet-800/60 dark:text-violet-300/60 mt-1">{r.comment}</p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {r.flagged && (
                    <button
                      onClick={() => handleApproveReview(r)}
                      title="Approve"
                      className="h-7 w-7 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 flex items-center justify-center text-emerald-500 transition-colors cursor-pointer"
                    >
                      <LuCheck className="h-3.5 w-3.5" />
                    </button>
                  )}
                  <button
                    onClick={() => handleDeleteReview(r)}
                    title="Delete"
                    className="h-7 w-7 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 flex items-center justify-center text-rose-500 transition-colors cursor-pointer"
                  >
                    <LuTrash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
}
