"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/Dashboard/DashboardLayout";
import TravellerOverview from "@/components/Dashboard/Traveller/TravellerOverview";
import OrganizerOverview from "@/components/Dashboard/Organizer/OrganizerOverview";
import AdminOverview from "@/components/Dashboard/Admin/AdminOverview";
import ConfirmModal from "@/components/ui/ConfirmModal";
import ItineraryPlanner from "@/components/Dashboard/Traveller/ItineraryPlanner";
import { 
  LuCalendar, 
  LuDollarSign, 
  LuMapPin, 
  LuStar, 
  LuHeart, 
  LuSparkles, 
  LuUsers, 
  LuGlobe, 
  LuMessageSquare, 
  LuTrash2, 
  LuCheck, 
  LuBan,
  LuPlus,
  LuTrendingUp,
  LuUserPlus,
  LuShield
} from "react-icons/lu";

export default function DashboardPage() {
  const { user, isPending } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("overview");

  // Live database collections
  const [dbData, setDbData] = useState({
    destinations: [],
    trips: [],
    favorites: [],
    reviews: [],
    users: []
  });
  const [loading, setLoading] = useState(true);

  // ConfirmModal states
  const [modal, setModal] = useState({ open: false, title: "", message: "", variant: "danger", onConfirm: () => {} });

  const fetchDashboardData = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/dashboard?userId=${user.id}&role=${user.role}`);
      const data = await res.json();
      if (!data.error) {
        setDbData(data);
      }
    } catch (e) {
      console.error("Failed to load dashboard dataset:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, [user]);

  React.useEffect(() => {
    setActiveTab("overview");
  }, [user?.role]);

  // Redirect unauthenticated users inside an effect to avoid calling
  // router.push() during render (which triggers a React setState-in-render warning).
  useEffect(() => {
    if (!isPending && !user) {
      router.push("/login");
    }
  }, [isPending, user, router]);

  if (isPending || !user) {
    return (
      <div className="flex-1 flex items-center justify-center py-32">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 rounded-full border-2 border-violet-500 border-t-transparent animate-spin" />
          <p className="text-xs font-bold text-violet-500/60">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const role = user.role || "user";

  const triggerModal = (title, message, variant, onConfirm) => {
    setModal({ open: true, title, message, variant, onConfirm });
  };
  const closeModal = () => setModal((m) => ({ ...m, open: false }));

  // Helper mutation triggers
  const executeMutation = async (action, collection, data = {}, id = null) => {
    try {
      const res = await fetch("/api/dashboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, collection, data, id })
      });
      const result = await res.json();
      if (result.success) {
        fetchDashboardData();
      }
    } catch (e) {
      console.error("Mutation request error:", e);
    }
  };

  // Traveller Tab Views
  const renderTravellerContent = () => {
    switch (activeTab) {
      case "trips":
        return (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-black text-violet-955 dark:text-white uppercase tracking-wider">My Travel Itineraries</h2>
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
              }} className="text-xs font-black text-white bg-violet-600 hover:bg-violet-500 px-3 py-2 rounded-xl flex items-center gap-1 cursor-pointer">
                <LuPlus className="h-4 w-4" /> Add Trip
              </button>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {dbData.trips.map((t) => (
                <div key={t._id} className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-2xl p-5 flex flex-col gap-4">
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
                </div>
              ))}
            </div>
          </div>
        );
      case "favorites":
        return (
          <div className="flex flex-col gap-4">
            <h2 className="text-sm font-black text-violet-955 dark:text-white uppercase tracking-wider">Saved Places & Destinations</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {dbData.favorites.map((f) => {
                // Find matching destination details
                const dest = dbData.destinations.find(d => d._id === f.destinationId);
                return (
                  <div key={f._id} className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-2xl p-4 flex items-center gap-4">
                    <span className="text-3xl shrink-0">📍</span>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-xs font-black text-violet-955 dark:text-white truncate">{dest?.title || "Saved Place"}</h3>
                      <p className="text-[10px] text-violet-600/50 dark:text-violet-400/50">{dest?.country || "Destination"}</p>
                    </div>
                    <button onClick={() => {
                      triggerModal("Remove Favorite", "Remove this destination from saved items?", "warning", () => {
                        executeMutation("delete", "favorites", {}, f._id);
                        closeModal();
                      });
                    }} className="h-7 w-7 rounded-lg hover:bg-rose-500/10 text-rose-500 flex items-center justify-center cursor-pointer border border-transparent hover:border-rose-500/20">
                      <LuTrash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        );
      case "itineraries":
        return <ItineraryPlanner user={user} destinations={dbData.destinations} executeMutation={executeMutation} />;
      default:
        return (
          <TravellerOverview 
            user={user} 
            destinations={dbData.destinations}
            trips={dbData.trips}
            favorites={dbData.favorites}
            reviews={dbData.reviews}
          />
        );
    }
  };

  // Organizer Tab Views
  const renderOrganizerContent = () => {
    switch (activeTab) {
      // My destinations, bookings, reviews, analytics cases...
      case "my-destinations":
        return (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-black text-violet-955 dark:text-white uppercase tracking-wider">Destination Listings</h2>
              <button onClick={() => {
                triggerModal("Add Destination", "Create a new destination package publishing proposal?", "info", () => {
                  executeMutation("insert", "destinations", {
                    title: "Langkawi Island Resort",
                    country: "Malaysia",
                    city: "Langkawi",
                    shortDescription: "A beautiful archipelago of 99 islands.",
                    budget: 1100,
                    category: "Beach",
                    bestSeason: "Winter",
                    rating: 5.0
                  });
                  closeModal();
                });
              }} className="text-xs font-black text-white bg-violet-600 hover:bg-violet-500 px-3 py-2 rounded-xl flex items-center gap-1 cursor-pointer">
                <LuPlus className="h-4 w-4" /> Add Destination
              </button>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {dbData.destinations.map((d) => (
                <div key={d._id} className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-2xl p-5 flex flex-col gap-3">
                  <div>
                    <h3 className="text-xs font-black text-violet-955 dark:text-white">{d.title}</h3>
                    <p className="text-[10px] text-violet-600/50 dark:text-violet-400/50">{d.country}</p>
                  </div>
                  <div className="flex items-center justify-between border-y border-violet-100/55 dark:border-violet-900/10 py-2">
                    <span className="text-[10px] text-violet-500/60">Rating Score: <strong>{d.rating || "N/A"}</strong></span>
                    <span className="text-[10px] text-violet-500/60">Budget: <strong className="text-emerald-500">${d.budget}</strong></span>
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-[9px] font-black px-2 py-0.5 rounded-full border bg-emerald-500/10 text-emerald-500 border-emerald-500/20">
                      active
                    </span>
                    <button onClick={() => {
                      triggerModal("Delete Listing", `Delete listing package: ${d.title}?`, "danger", () => {
                        executeMutation("delete", "destinations", {}, d._id);
                        closeModal();
                      });
                    }} className="h-6 w-6 rounded-lg text-rose-500 hover:bg-rose-500/10 flex items-center justify-center cursor-pointer">
                      <LuTrash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case "bookings":
        return (
          <div className="flex flex-col gap-4">
            <h2 className="text-sm font-black text-violet-955 dark:text-white uppercase tracking-wider">Client Bookings</h2>
            <div className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-violet-100 dark:border-violet-900/30 bg-violet-50/20">
                      {["User ID", "Destination Package", "Dates", "Status"].map((h) => (
                        <th key={h} className="text-left text-[10px] font-black text-violet-500/60 dark:text-violet-400/60 uppercase tracking-wider py-3 px-4">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {dbData.trips.map((b) => (
                      <tr key={b._id} className="border-b border-violet-100/50 dark:border-violet-900/20 last:border-0">
                        <td className="py-3 px-4 text-xs font-bold text-violet-955 dark:text-white">{b.userId}</td>
                        <td className="py-3 px-4 text-xs text-violet-850 dark:text-violet-200">{b.destination}</td>
                        <td className="py-3 px-4 text-xs text-violet-600/60 dark:text-violet-400/60">{b.dates}</td>
                        <td className="py-3 px-4">
                          <span className={`text-[9px] font-black px-2 py-1 rounded capitalize ${
                            b.status === "upcoming" ? "bg-emerald-500/10 text-emerald-600" : "bg-violet-500/10 text-violet-600"
                          }`}>{b.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );
      case "reviews":
        return (
          <div className="flex flex-col gap-4">
            <h2 className="text-sm font-black text-violet-955 dark:text-white uppercase tracking-wider">Client Reviews & Testimonials</h2>
            <div className="flex flex-col gap-3">
              {dbData.reviews.map((r) => {
                const dest = dbData.destinations.find(d => d._id === r.destinationId);
                return (
                  <div key={r._id} className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-2xl p-4 flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-xs font-black text-violet-955 dark:text-white">{r.userName || "Anonymous"}</h3>
                        <p className="text-[10px] text-violet-600/50">on {dest?.title || "Destination"}</p>
                      </div>
                      <div className="flex items-center gap-0.5 text-amber-500">
                        {Array.from({ length: r.rating || 5 }).map((_, i) => (
                          <LuStar key={i} className="h-3 w-3 fill-amber-500" />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs font-semibold text-violet-855 dark:text-violet-300 italic">“ {r.comment} ”</p>
                  </div>
                );
              })}
            </div>
          </div>
        );
      case "analytics":
        return (
          <div className="flex flex-col gap-4">
            <h2 className="text-sm font-black text-violet-955 dark:text-white uppercase tracking-wider">Business Analytics</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-2xl p-5 flex flex-col gap-3">
                <span className="text-xs font-black text-violet-500/60 uppercase">Monthly Bookings Capacity</span>
                <span className="text-2xl font-black text-violet-955 dark:text-white">+{dbData.trips.length * 15}%</span>
                <div className="h-2 w-full bg-violet-100 dark:bg-violet-900 rounded-full overflow-hidden">
                  <div className="h-full bg-violet-650 rounded-full" style={{ width: `${Math.min(dbData.trips.length * 15, 100)}%` }} />
                </div>
              </div>
              <div className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-2xl p-5 flex flex-col gap-3">
                <span className="text-xs font-black text-violet-500/60 uppercase">Total active packages</span>
                <span className="text-2xl font-black text-violet-955 dark:text-white">{dbData.destinations.length}</span>
                <div className="h-2 w-full bg-violet-100 dark:bg-violet-900 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${Math.min(dbData.destinations.length * 8, 100)}%` }} />
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return (
          <OrganizerOverview 
            user={user} 
            destinations={dbData.destinations}
            trips={dbData.trips}
            reviews={dbData.reviews}
          />
        );
    }
  };

  // Admin Tab Views
  const renderAdminContent = () => {
    switch (activeTab) {
      // Admin subtabs cases...
      case "users":
        return (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-black text-violet-955 dark:text-white uppercase tracking-wider flex items-center gap-1.5"><LuUsers className="h-4.5 w-4.5" /> Accounts Directory</h2>
              <button onClick={() => {
                triggerModal("Invite User", "Send a custom workspace invite email link?", "info", () => {
                  executeMutation("insert", "user", {
                    id: `demo-${Date.now()}`,
                    name: "Grace Hopper",
                    email: "grace@gmail.com",
                    role: "user",
                    emailVerified: true
                  });
                  closeModal();
                });
              }} className="text-xs font-black text-white bg-violet-600 hover:bg-violet-500 px-3 py-2 rounded-xl flex items-center gap-1 cursor-pointer">
                <LuUserPlus className="h-4 w-4" /> Add User
              </button>
            </div>
            <div className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px]">
                  <thead>
                    <tr className="border-b border-violet-100 dark:border-violet-900/30 bg-violet-50/20">
                      {["Name", "Role", "Email Verified", "Actions"].map((h) => (
                        <th key={h} className="text-left text-[10px] font-black text-violet-500/60 dark:text-violet-400/60 uppercase tracking-wider py-3 px-4">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {dbData.users.map((u) => (
                      <tr key={u._id} className="border-b border-violet-100/50 dark:border-violet-900/20 last:border-0 hover:bg-violet-50/20 dark:hover:bg-violet-950/10 transition-colors">
                        <td className="py-3 px-4">
                          <div>
                            <p className="text-xs font-bold text-violet-955 dark:text-white">{u.name}</p>
                            <p className="text-[10px] text-violet-600/50">{u.email}</p>
                          </div>
                        </td>

                        {/* ── Inline Role Switcher ── */}
                        <td className="py-3 px-4">
                          <div className="relative inline-flex items-center">
                            <select
                              defaultValue={u.role || "user"}
                              onChange={(e) => {
                                const newRole = e.target.value;
                                if (newRole === (u.role || "user")) return;
                                triggerModal(
                                  "Change Role",
                                  `Switch ${u.name} to "${newRole === "user" ? "Traveller" : newRole === "organizer" ? "Organizer" : "Admin"}"?`,
                                  "warning",
                                  () => {
                                    executeMutation("update-user-role", "user", { role: newRole }, u.id);
                                    closeModal();
                                  }
                                );
                              }}
                              className={`appearance-none text-[10px] font-black pl-2.5 pr-7 py-1 rounded-full border cursor-pointer focus:outline-none transition-all ${
                                (u.role || "user") === "admin"
                                  ? "bg-rose-500/10 text-rose-600 border-rose-500/20 dark:text-rose-400"
                                  : (u.role || "user") === "organizer"
                                  ? "bg-amber-500/10 text-amber-600 border-amber-500/20 dark:text-amber-400"
                                  : "bg-emerald-500/10 text-emerald-600 border-emerald-500/20 dark:text-emerald-400"
                              } hover:opacity-80`}
                            >
                              <option value="user">Traveller</option>
                              <option value="organizer">Organizer</option>
                              <option value="admin">Admin</option>
                            </select>
                            <LuShield className="pointer-events-none absolute right-1.5 h-3 w-3 opacity-50" />
                          </div>
                        </td>

                        <td className="py-3 px-4 text-xs text-violet-600/60 dark:text-violet-400/60">{u.emailVerified ? "✓ Verified" : "Unverified"}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-1.5">
                            <button onClick={() => {
                              triggerModal("Purge Record", `Delete user credentials completely: ${u.name}?`, "danger", () => {
                                executeMutation("delete", "user", {}, u._id);
                                closeModal();
                              });
                            }} className="h-6 w-6 rounded hover:bg-rose-100 dark:hover:bg-rose-900/20 flex items-center justify-center text-rose-500 cursor-pointer transition-colors">
                              <LuTrash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case "destinations":
        return (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-black text-violet-955 dark:text-white uppercase tracking-wider flex items-center gap-1.5"><LuGlobe className="h-4.5 w-4.5" /> Global Listings</h2>
              <button onClick={() => {
                triggerModal("Post Package", "Publish a global tourist destination package directly?", "info", () => {
                  executeMutation("insert", "destinations", {
                    title: "Machu Picchu Vista",
                    country: "Peru",
                    city: "Cusco",
                    budget: 1800,
                    category: "Adventure",
                    rating: 4.9
                  });
                  closeModal();
                });
              }} className="text-xs font-black text-white bg-violet-600 hover:bg-violet-500 px-3 py-2 rounded-xl flex items-center gap-1 cursor-pointer">
                <LuPlus className="h-4 w-4" /> Add Destination
              </button>
            </div>
            <div className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px]">
                  <thead>
                    <tr className="border-b border-violet-100 dark:border-violet-900/30 bg-violet-50/20">
                      {["Place", "Country", "Average Score", "Action"].map((h) => (
                        <th key={h} className="text-left text-[10px] font-black text-violet-500/60 dark:text-violet-400/60 uppercase tracking-wider py-3 px-4">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {dbData.destinations.map((d) => (
                      <tr key={d._id} className="border-b border-violet-100/50 dark:border-violet-900/20 last:border-0">
                        <td className="py-3 px-4 text-xs font-bold text-violet-955 dark:text-white">{d.title}</td>
                        <td className="py-3 px-4 text-xs text-violet-600/60 dark:text-violet-400/60">{d.country}</td>
                        <td className="py-3 px-4 text-xs font-bold text-amber-500 flex items-center gap-1"><LuStar className="h-3.5 w-3.5 fill-amber-500" /> {d.rating}</td>
                        <td className="py-3 px-4">
                          <button onClick={() => {
                            triggerModal("Delete Destination", `Remove destination: ${d.title}?`, "danger", () => {
                              executeMutation("delete", "destinations", {}, d._id);
                              closeModal();
                            });
                          }} className="h-7 w-7 rounded-lg hover:bg-rose-500/10 text-rose-500 flex items-center justify-center cursor-pointer border border-transparent hover:border-rose-500/20">
                            <LuTrash2 className="h-3.5 w-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );
      case "reviews":
        return (
          <div className="flex flex-col gap-4">
            <h2 className="text-sm font-black text-violet-955 dark:text-white uppercase tracking-wider">Platform Review Moderation</h2>
            <div className="flex flex-col gap-3">
              {dbData.reviews.map((r) => {
                const dest = dbData.destinations.find(d => d._id === r.destinationId);
                return (
                  <div key={r._id} className={`bg-white dark:bg-[#110326]/40 border rounded-2xl p-4 flex items-center gap-4 ${r.flagged ? "border-rose-400 bg-rose-50/50" : "border-violet-100 dark:border-violet-900/30"}`}>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="text-xs font-black text-violet-955 dark:text-white">{r.userName || "Anonymous"}</h3>
                        {r.flagged && <span className="text-[8px] font-black uppercase tracking-wider bg-rose-500/10 text-rose-500 px-1.5 py-0.5 rounded border border-rose-500/20">Flagged</span>}
                      </div>
                      <p className="text-[10px] text-violet-650 mt-0.5">on {dest?.title || "Destination"}</p>
                      <p className="text-xs font-semibold text-violet-855 dark:text-violet-300 mt-2 italic">“ {r.comment} ”</p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      {r.flagged && (
                        <button onClick={() => {
                          triggerModal("Approve Review", "Dismiss safety flag and publish comment?", "info", () => {
                            executeMutation("update", "reviews", { flagged: false }, r._id);
                            closeModal();
                          });
                        }} className="h-7 w-7 rounded-lg hover:bg-emerald-500/10 text-emerald-500 flex items-center justify-center cursor-pointer">
                          <LuCheck className="h-3.5 w-3.5" />
                        </button>
                      )}
                      <button onClick={() => {
                        triggerModal("Delete Review", "Delete this review content completely?", "danger", () => {
                          executeMutation("delete", "reviews", {}, r._id);
                          closeModal();
                        });
                      }} className="h-7 w-7 rounded-lg hover:bg-rose-500/10 text-rose-500 flex items-center justify-center cursor-pointer">
                        <LuTrash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      case "analytics":
        return (
          <div className="flex flex-col gap-4">
            <h2 className="text-sm font-black text-violet-955 dark:text-white uppercase tracking-wider flex items-center gap-1.5"><LuTrendingUp className="h-4.5 w-4.5" /> Platform Performance Analytics</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-2xl p-5 flex flex-col gap-2">
                <span className="text-[10px] font-black uppercase text-violet-500/60">Platform Hits Growth</span>
                <span className="text-2xl font-black text-violet-955 dark:text-white">+{dbData.users.length * 20}%</span>
              </div>
              <div className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-2xl p-5 flex flex-col gap-2">
                <span className="text-[10px] font-black uppercase text-violet-500/60">Active Users Count</span>
                <span className="text-2xl font-black text-violet-955 dark:text-white">{dbData.users.length}</span>
              </div>
              <div className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-2xl p-5 flex flex-col gap-2">
                <span className="text-[10px] font-black uppercase text-violet-500/60">Average Destination Score</span>
                <span className="text-2xl font-black text-violet-955 dark:text-white">4.78 / 5.00</span>
              </div>
            </div>
          </div>
        );
      case "trips":
        return (
          <div className="flex flex-col gap-4">
            <h2 className="text-sm font-black text-violet-955 dark:text-white uppercase tracking-wider">Manage Platform Bookings & Itineraries</h2>
            <div className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-violet-100 dark:border-violet-900/30 bg-violet-50/20">
                      {["User ID", "Destination", "Dates", "Status", "Control"].map((h) => (
                        <th key={h} className="text-left text-[10px] font-black text-violet-500/60 dark:text-violet-400/60 uppercase tracking-wider py-3 px-4">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {dbData.trips.map((b) => (
                      <tr key={b._id} className="border-b border-violet-100/50 dark:border-violet-900/20 last:border-0">
                        <td className="py-3 px-4 text-xs font-bold text-violet-955 dark:text-white">{b.userId}</td>
                        <td className="py-3 px-4 text-xs text-violet-850 dark:text-violet-200">{b.destination}</td>
                        <td className="py-3 px-4 text-xs text-violet-600/60 dark:text-violet-400/60">{b.dates}</td>
                        <td className="py-3 px-4">
                          <span className={`text-[9px] font-black px-2 py-1 rounded capitalize ${
                            b.status === "upcoming" ? "bg-emerald-500/10 text-emerald-600" : "bg-violet-500/10 text-violet-600"
                          }`}>{b.status}</span>
                        </td>
                        <td className="py-3 px-4">
                          <button onClick={() => {
                            triggerModal("Cancel Booking", `Cancel itinerary booking: ${b.destination}?`, "danger", () => {
                              executeMutation("delete", "trips", {}, b._id);
                              closeModal();
                            });
                          }} className="h-6 w-6 rounded hover:bg-rose-100 flex items-center justify-center text-rose-500 cursor-pointer">
                            <LuTrash2 className="h-3.5 w-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );
      case "favorites":
        return (
          <div className="flex flex-col gap-4">
            <h2 className="text-sm font-black text-violet-955 dark:text-white uppercase tracking-wider">All Saved Favorites</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {dbData.favorites.map((f) => {
                const dest = dbData.destinations.find(d => d._id === f.destinationId);
                return (
                  <div key={f._id} className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-2xl p-4 flex items-center gap-4">
                    <span className="text-3xl shrink-0">📍</span>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-xs font-black text-violet-955 dark:text-white truncate">{dest?.title || "Saved Place"}</h3>
                      <p className="text-[10px] text-violet-600/50 dark:text-violet-400/50">User: {f.userId}</p>
                    </div>
                    <button onClick={() => {
                      triggerModal("Delete Favorite", "Remove favorite link?", "danger", () => {
                        executeMutation("delete", "favorites", {}, f._id);
                        closeModal();
                      });
                    }} className="h-6 w-6 rounded hover:bg-rose-100 flex items-center justify-center text-rose-500 cursor-pointer">
                      <LuTrash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        );
      case "itineraries":
        return (
          <div className="flex flex-col gap-4">
            <h2 className="text-sm font-black text-violet-955 dark:text-white uppercase tracking-wider">AI Recommendations Feed</h2>
            <div className="flex flex-col gap-3">
              {dbData.destinations.slice(0, 5).map((dest) => (
                <div key={dest._id} className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-2xl p-4 flex items-center gap-4">
                  <div className="h-10 w-10 rounded-xl bg-violet-500/10 text-violet-650 flex items-center justify-center shrink-0">
                    <LuSparkles className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xs font-black text-violet-955 dark:text-white truncate">{dest.title}</h3>
                    <p className="text-[10px] text-violet-600/50">Category: {dest.category} • Budget estimate: ${dest.budget}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case "my-destinations":
        return (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-black text-violet-955 dark:text-white uppercase tracking-wider">Organizers' Active Packages</h2>
              <button onClick={() => {
                triggerModal("Post Package", "Publish a global tourist destination package directly?", "info", () => {
                  executeMutation("insert", "destinations", {
                    title: "Machu Picchu Vista",
                    country: "Peru",
                    city: "Cusco",
                    budget: 1800,
                    category: "Adventure",
                    rating: 4.9
                  });
                  closeModal();
                });
              }} className="text-xs font-black text-white bg-violet-600 hover:bg-violet-500 px-3 py-2 rounded-xl flex items-center gap-1 cursor-pointer">
                <LuPlus className="h-4 w-4" /> Add Destination
              </button>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {dbData.destinations.map((d) => (
                <div key={d._id} className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-2xl p-5 flex flex-col gap-3">
                  <div>
                    <h3 className="text-xs font-black text-violet-955 dark:text-white">{d.title}</h3>
                    <p className="text-[10px] text-violet-600/50">{d.country}</p>
                  </div>
                  <div className="flex items-center justify-between border-y border-violet-100/55 dark:border-violet-900/10 py-2">
                    <span className="text-[10px] text-violet-500/60 font-semibold">Rating Score: <strong>{d.rating || "N/A"}</strong></span>
                    <span className="text-[10px] text-violet-500/60 font-semibold">Budget: <strong className="text-emerald-500">${d.budget}</strong></span>
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-[9px] font-black px-2 py-0.5 rounded-full border bg-emerald-500/10 text-emerald-500 border-emerald-500/20">
                      active
                    </span>
                    <button onClick={() => {
                      triggerModal("Delete Listing", `Delete listing package: ${d.title}?`, "danger", () => {
                        executeMutation("delete", "destinations", {}, d._id);
                        closeModal();
                      });
                    }} className="h-6 w-6 rounded hover:bg-rose-100 flex items-center justify-center text-rose-500 cursor-pointer">
                      <LuTrash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case "bookings":
        return (
          <div className="flex flex-col gap-4">
            <h2 className="text-sm font-black text-violet-955 dark:text-white uppercase tracking-wider">All Active Platform Bookings</h2>
            <div className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-violet-100 dark:border-violet-900/30 bg-violet-50/20">
                      {["User ID", "Destination Package", "Dates", "Status", "Action"].map((h) => (
                        <th key={h} className="text-left text-[10px] font-black text-violet-500/60 dark:text-violet-400/60 uppercase tracking-wider py-3 px-4">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {dbData.trips.map((b) => (
                      <tr key={b._id} className="border-b border-violet-100/50 dark:border-violet-900/20 last:border-0">
                        <td className="py-3 px-4 text-xs font-bold text-violet-955 dark:text-white">{b.userId}</td>
                        <td className="py-3 px-4 text-xs text-violet-850 dark:text-violet-200">{b.destination}</td>
                        <td className="py-3 px-4 text-xs text-violet-600/60 dark:text-violet-400/60">{b.dates}</td>
                        <td className="py-3 px-4">
                          <span className={`text-[9px] font-black px-2 py-1 rounded capitalize ${
                            b.status === "upcoming" ? "bg-emerald-500/10 text-emerald-600" : "bg-violet-500/10 text-violet-600"
                          }`}>{b.status}</span>
                        </td>
                        <td className="py-3 px-4">
                          <button onClick={() => {
                            triggerModal("Cancel Booking", `Cancel itinerary booking: ${b.destination}?`, "danger", () => {
                              executeMutation("delete", "trips", {}, b._id);
                              closeModal();
                            });
                          }} className="h-6 w-6 rounded hover:bg-rose-100 flex items-center justify-center text-rose-500 cursor-pointer">
                            <LuTrash2 className="h-3.5 w-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );
      default:
        return (
          <AdminOverview 
            user={user} 
            destinations={dbData.destinations}
            trips={dbData.trips}
            favorites={dbData.favorites}
            reviews={dbData.reviews}
            users={dbData.users}
            onMutate={executeMutation}
          />
        );
    }
  };

  const renderContent = () => {
    if (loading) {
      return (
        <div className="flex flex-col items-center justify-center py-20 gap-3">
          <div className="h-8 w-8 rounded-full border-2 border-violet-500 border-t-transparent animate-spin" />
          <p className="text-xs font-bold text-violet-500/50">Fetching live database feeds...</p>
        </div>
      );
    }
    switch (role) {
      case "admin":
        return renderAdminContent();
      case "organizer":
        return renderOrganizerContent();
      default:
        return renderTravellerContent();
    }
  };

  return (
    <>
      <ConfirmModal
        isOpen={modal.open}
        onClose={closeModal}
        onConfirm={modal.onConfirm}
        title={modal.title}
        message={modal.message}
        variant={modal.variant}
        confirmText={modal.title.toLowerCase().includes("delete") || modal.title.toLowerCase().includes("purge") ? "Delete" : "Confirm"}
      />
      <DashboardLayout activeTab={activeTab} setActiveTab={setActiveTab}>
        {renderContent()}
      </DashboardLayout>
    </>
  );
}
