"use client";

import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/Dashboard/DashboardLayout";
import TravellerOverview from "@/components/Dashboard/Traveller/TravellerOverview";
import OrganizerOverview from "@/components/Dashboard/Organizer/OrganizerOverview";
import AdminOverview from "@/components/Dashboard/Admin/AdminOverview";
import ConfirmModal from "@/components/ui/ConfirmModal";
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

// Mock Data Sets
const MOCK_TRIPS = [
  { id: 1, destination: "Santorini, Greece", dates: "Aug 15 - Aug 22", budget: "$2,400", status: "upcoming", image: "🇬🇷" },
  { id: 2, destination: "Kyoto, Japan", dates: "Sep 5 - Sep 12", budget: "$3,100", status: "planned", image: "🇯🇵" },
  { id: 3, destination: "Banff, Canada", dates: "Oct 1 - Oct 7", budget: "$1,800", status: "completed", image: "🇨🇦" },
];

const MOCK_FAVORITES = [
  { id: 1, name: "Grand Canyon", country: "USA", rating: 4.9, image: "🏜️" },
  { id: 2, name: "Eiffel Tower", country: "France", rating: 4.8, image: "🗼" },
  { id: 3, name: "Colosseum", country: "Italy", rating: 4.7, image: "🏟️" },
];

const MOCK_ITINERARIES = [
  { id: 1, title: "5-Day Bali Adventure", style: "Adventure", budget: "Moderate", days: 5 },
  { id: 2, title: "Paris Cultural Tour", style: "Cultural", budget: "Luxury", days: 7 },
  { id: 3, title: "Tokyo Budget Trip", style: "Budget", budget: "Budget", days: 4 },
];

const MOCK_DESTINATIONS = [
  { id: 1, name: "Sunrise Beach Resort", location: "Bali, Indonesia", bookings: 48, rating: 4.8, revenue: "$8,200", status: "active" },
  { id: 2, name: "Alpine Hiking Trail", location: "Zurich, Switzerland", bookings: 32, rating: 4.6, revenue: "$5,400", status: "active" },
  { id: 3, name: "Desert Safari Camp", location: "Dubai, UAE", bookings: 62, rating: 4.9, revenue: "$10,900", status: "active" },
];

const MOCK_BOOKINGS = [
  { id: "b1", user: "John Doe", destination: "Sunrise Beach Resort", date: "Jul 24, 2026", amount: "$350", status: "confirmed" },
  { id: "b2", user: "Alice Smith", destination: "Alpine Hiking Trail", date: "Jul 28, 2026", amount: "$180", status: "pending" },
  { id: "b3", user: "Bob Johnson", destination: "Desert Safari Camp", date: "Aug 02, 2026", amount: "$500", status: "confirmed" },
];

const MOCK_REVIEWS = [
  { id: 1, user: "Sarah M.", destination: "Sunrise Beach", rating: 5, comment: "Absolutely breathtaking! Best trip of my life.", date: "2 days ago", flagged: false },
  { id: 2, user: "John D.", destination: "Alpine Hiking", rating: 4, comment: "Great trails but accommodation could be better.", date: "4 days ago", flagged: true },
  { id: 3, user: "Emma K.", destination: "Desert Safari", rating: 5, comment: "Unforgettable experience. Highly recommended!", date: "1 week ago", flagged: false },
];

const MOCK_USERS = [
  { id: "u1", name: "Sarah Mitchell", email: "sarah@gmail.com", role: "user", status: "active", joined: "Jan 2026", trips: 5 },
  { id: "u2", name: "James Park", email: "james@travel.co", role: "organizer", status: "active", joined: "Mar 2026", trips: 0 },
  { id: "u3", name: "Emily Chen", email: "emily@outlook.com", role: "user", status: "active", joined: "Feb 2026", trips: 12 },
  { id: "u4", name: "Ahmed Hassan", email: "ahmed@yahoo.com", role: "organizer", status: "banned", joined: "Dec 2025", trips: 0 },
];

export default function DashboardPage() {
  const { user, isPending } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("overview");

  // State managed local copies for dynamic modification (CRUD simulation)
  const [trips, setTrips] = useState(MOCK_TRIPS);
  const [favorites, setFavorites] = useState(MOCK_FAVORITES);
  const [destinations, setDestinations] = useState(MOCK_DESTINATIONS);
  const [bookings, setBookings] = useState(MOCK_BOOKINGS);
  const [reviews, setReviews] = useState(MOCK_REVIEWS);
  const [users, setUsers] = useState(MOCK_USERS);

  // ConfirmModal states
  const [modal, setModal] = useState({ open: false, title: "", message: "", variant: "danger", onConfirm: () => {} });

  React.useEffect(() => {
    setActiveTab("overview");
  }, [user?.role]);

  if (isPending) {
    return (
      <div className="flex-1 flex items-center justify-center py-32">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 rounded-full border-2 border-violet-500 border-t-transparent animate-spin" />
          <p className="text-xs font-bold text-violet-500/60">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    router.push("/login");
    return null;
  }

  const role = user.role || "user";

  const triggerModal = (title, message, variant, onConfirm) => {
    setModal({ open: true, title, message, variant, onConfirm });
  };
  const closeModal = () => setModal((m) => ({ ...m, open: false }));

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
                  setTrips([...trips, { id: Date.now(), destination: "Rome, Italy", dates: "Oct 12 - Oct 18", budget: "$1,900", status: "planned", image: "🇮🇹" }]);
                  closeModal();
                });
              }} className="text-xs font-black text-white bg-gradient-to-r from-violet-650 to-indigo-500 px-3 py-2 rounded-xl flex items-center gap-1 cursor-pointer">
                <LuPlus className="h-4 w-4" /> Add Trip
              </button>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {trips.map((t) => (
                <div key={t.id} className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-2xl p-5 flex flex-col gap-4">
                  <div className="flex items-start justify-between">
                    <span className="text-3xl">{t.image}</span>
                    <button onClick={() => {
                      triggerModal("Delete Trip", `Are you sure you want to delete your trip to ${t.destination}?`, "danger", () => {
                        setTrips(trips.filter(x => x.id !== t.id));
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
              {favorites.map((f) => (
                <div key={f.id} className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-2xl p-4 flex items-center gap-4">
                  <span className="text-3xl shrink-0">{f.image}</span>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xs font-black text-violet-955 dark:text-white truncate">{f.name}</h3>
                    <p className="text-[10px] text-violet-600/50 dark:text-violet-400/50">{f.country}</p>
                    <div className="flex items-center gap-0.5 mt-1 text-amber-500">
                      <LuStar className="h-3 w-3 fill-amber-500" />
                      <span className="text-[10px] font-bold">{f.rating}</span>
                    </div>
                  </div>
                  <button onClick={() => {
                    triggerModal("Remove Favorite", `Remove ${f.name} from saved items?`, "warning", () => {
                      setFavorites(favorites.filter(x => x.id !== f.id));
                      closeModal();
                    });
                  }} className="h-7 w-7 rounded-lg hover:bg-rose-500/10 text-rose-500 flex items-center justify-center cursor-pointer border border-transparent hover:border-rose-500/20">
                    <LuTrash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        );
      case "itineraries":
        return (
          <div className="flex flex-col gap-4">
            <h2 className="text-sm font-black text-violet-955 dark:text-white uppercase tracking-wider">AI Recommendation & Travel Plans</h2>
            <div className="flex flex-col gap-3">
              {MOCK_ITINERARIES.map((it) => (
                <div key={it.id} className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-2xl p-4 flex items-center gap-4">
                  <div className="h-10 w-10 rounded-xl bg-violet-500/10 text-violet-600 dark:text-violet-400 flex items-center justify-center shrink-0">
                    <LuSparkles className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xs font-black text-violet-955 dark:text-white truncate">{it.title}</h3>
                    <p className="text-[10px] text-violet-600/50 dark:text-violet-400/50">Style: {it.style} • Plan for: {it.days} Days</p>
                  </div>
                  <button className="text-[10px] font-bold text-violet-500 border border-violet-200 dark:border-violet-800 px-3 py-1.5 rounded-lg hover:bg-violet-50 dark:hover:bg-violet-900/20 transition-colors">
                    Load Plan
                  </button>
                </div>
              ))}
            </div>
          </div>
        );
      default:
        return <TravellerOverview user={user} />;
    }
  };

  // Organizer Tab Views
  const renderOrganizerContent = () => {
    switch (activeTab) {
      case "my-destinations":
        return (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-black text-violet-955 dark:text-white uppercase tracking-wider">Destination Listings</h2>
              <button onClick={() => {
                triggerModal("Add Destination", "Create a new destination package publishing proposal?", "info", () => {
                  setDestinations([...destinations, { id: Date.now(), name: "Langkawi Island", location: "Malaysia", bookings: 0, rating: 5.0, revenue: "$0", status: "pending" }]);
                  closeModal();
                });
              }} className="text-xs font-black text-white bg-gradient-to-r from-violet-650 to-indigo-500 px-3 py-2 rounded-xl flex items-center gap-1 cursor-pointer">
                <LuPlus className="h-4 w-4" /> Add Destination
              </button>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {destinations.map((d) => (
                <div key={d.id} className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-2xl p-5 flex flex-col gap-3">
                  <div>
                    <h3 className="text-xs font-black text-violet-955 dark:text-white">{d.name}</h3>
                    <p className="text-[10px] text-violet-600/50 dark:text-violet-400/50">{d.location}</p>
                  </div>
                  <div className="flex items-center justify-between border-y border-violet-100/55 dark:border-violet-900/10 py-2">
                    <span className="text-[10px] text-violet-500/60">Bookings: <strong>{d.bookings}</strong></span>
                    <span className="text-[10px] text-violet-500/60">Revenue: <strong className="text-emerald-500">{d.revenue}</strong></span>
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <span className={`text-[9px] font-black px-2 py-0.5 rounded-full border ${d.status === "active" ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" : "bg-amber-500/10 text-amber-500 border-amber-500/20"}`}>
                      {d.status}
                    </span>
                    <button onClick={() => {
                      triggerModal("Delete Listing", `Delete listing package: ${d.name}?`, "danger", () => {
                        setDestinations(destinations.filter(x => x.id !== d.id));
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
                      {["User", "Package Name", "Booking Date", "Amount", "Actions"].map((h) => (
                        <th key={h} className="text-left text-[10px] font-black text-violet-500/60 dark:text-violet-400/60 uppercase tracking-wider py-3 px-4">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map((b) => (
                      <tr key={b.id} className="border-b border-violet-100/50 dark:border-violet-900/20 last:border-0">
                        <td className="py-3 px-4 text-xs font-bold text-violet-955 dark:text-white">{b.user}</td>
                        <td className="py-3 px-4 text-xs text-violet-850 dark:text-violet-200">{b.destination}</td>
                        <td className="py-3 px-4 text-xs text-violet-600/60 dark:text-violet-400/60">{b.date}</td>
                        <td className="py-3 px-4 text-xs font-black text-emerald-600">{b.amount}</td>
                        <td className="py-3 px-4">
                          {b.status === "pending" ? (
                            <button onClick={() => {
                              triggerModal("Confirm Reservation", "Accept payment and finalize booking request?", "info", () => {
                                setBookings(bookings.map(x => x.id === b.id ? { ...x, status: "confirmed" } : x));
                                closeModal();
                              });
                            }} className="text-[9px] font-black bg-violet-600 text-white px-2 py-1 rounded cursor-pointer">
                              Approve
                            </button>
                          ) : (
                            <span className="text-[9px] font-black text-emerald-600 bg-emerald-500/10 px-2 py-1 rounded">Confirmed</span>
                          )}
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
              {reviews.map((r) => (
                <div key={r.id} className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-2xl p-4 flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xs font-black text-violet-955 dark:text-white">{r.user}</h3>
                      <p className="text-[10px] text-violet-600/50">on {r.destination}</p>
                    </div>
                    <div className="flex items-center gap-0.5 text-amber-500">
                      {Array.from({ length: r.rating }).map((_, i) => (
                        <LuStar key={i} className="h-3 w-3 fill-amber-500" />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs font-semibold text-violet-855 dark:text-violet-300 italic">“ {r.comment} ”</p>
                </div>
              ))}
            </div>
          </div>
        );
      case "analytics":
        return (
          <div className="flex flex-col gap-4">
            <h2 className="text-sm font-black text-violet-955 dark:text-white uppercase tracking-wider">Business Analytics</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-2xl p-5 flex flex-col gap-3">
                <span className="text-xs font-black text-violet-500/60 uppercase">Monthly Reservations Growth</span>
                <span className="text-2xl font-black text-violet-955 dark:text-white">+48%</span>
                <div className="h-2 w-full bg-violet-100 dark:bg-violet-900 rounded-full overflow-hidden">
                  <div className="h-full w-[70%] bg-violet-650 rounded-full" />
                </div>
              </div>
              <div className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-2xl p-5 flex flex-col gap-3">
                <span className="text-xs font-black text-violet-500/60 uppercase">Commission Target Reach</span>
                <span className="text-2xl font-black text-violet-955 dark:text-white">92.4%</span>
                <div className="h-2 w-full bg-violet-100 dark:bg-violet-900 rounded-full overflow-hidden">
                  <div className="h-full w-[92.4%] bg-emerald-500 rounded-full" />
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return <OrganizerOverview user={user} />;
    }
  };

  // Admin Tab Views
  const renderAdminContent = () => {
    switch (activeTab) {
      case "users":
        return (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-black text-violet-955 dark:text-white uppercase tracking-wider flex items-center gap-1.5"><LuUsers className="h-4.5 w-4.5" /> Accounts Directory</h2>
              <button onClick={() => {
                triggerModal("Invite User", "Send a custom workspace invite email link?", "info", () => {
                  setUsers([...users, { id: Date.now(), name: "Grace Hopper", email: "grace@gmail.com", role: "user", status: "active", joined: "Jul 2026", trips: 0 }]);
                  closeModal();
                });
              }} className="text-xs font-black text-white bg-gradient-to-r from-violet-650 to-indigo-500 px-3 py-2 rounded-xl flex items-center gap-1 cursor-pointer">
                <LuUserPlus className="h-4 w-4" /> Add User
              </button>
            </div>
            <div className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px]">
                  <thead>
                    <tr className="border-b border-violet-100 dark:border-violet-900/30 bg-violet-50/20">
                      {["Name", "Role", "Joined Date", "trips", "Status", "Control"].map((h) => (
                        <th key={h} className="text-left text-[10px] font-black text-violet-500/60 dark:text-violet-400/60 uppercase tracking-wider py-3 px-4">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u) => (
                      <tr key={u.id} className="border-b border-violet-100/50 dark:border-violet-900/20 last:border-0">
                        <td className="py-3 px-4">
                          <div>
                            <p className="text-xs font-bold text-violet-955 dark:text-white">{u.name}</p>
                            <p className="text-[10px] text-violet-600/50">{u.email}</p>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`text-[9px] font-black px-2 py-0.5 rounded-full border capitalize ${
                            u.role === "admin" ? "bg-rose-500/10 text-rose-500 border-rose-500/20" : u.role === "organizer" ? "bg-amber-500/10 text-amber-500 border-amber-500/20" : "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                          }`}>{u.role}</span>
                        </td>
                        <td className="py-3 px-4 text-xs text-violet-600/60 dark:text-violet-400/60">{u.joined}</td>
                        <td className="py-3 px-4 text-xs font-bold text-violet-955 dark:text-white">{u.trips}</td>
                        <td className="py-3 px-4">
                          <span className={`text-[9px] font-black px-2 py-0.5 rounded-full border ${u.status === "active" ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" : "bg-rose-500/10 text-rose-500 border-rose-500/20"}`}>{u.status}</span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-1.5">
                            <button onClick={() => {
                              triggerModal("Change Role", `Promote ${u.name} role authority status?`, "warning", () => {
                                setUsers(users.map(x => x.id === u.id ? { ...x, role: x.role === "user" ? "organizer" : "admin" } : x));
                                closeModal();
                              });
                            }} className="h-6 w-6 rounded hover:bg-violet-100 flex items-center justify-center text-violet-650 cursor-pointer">
                              <LuShield className="h-3.5 w-3.5" />
                            </button>
                            <button onClick={() => {
                              triggerModal("Restrict Account", `Ban user profile: ${u.name}?`, "danger", () => {
                                setUsers(users.map(x => x.id === u.id ? { ...x, status: "banned" } : x));
                                closeModal();
                              });
                            }} className="h-6 w-6 rounded hover:bg-amber-100 flex items-center justify-center text-amber-600 cursor-pointer">
                              <LuBan className="h-3.5 w-3.5" />
                            </button>
                            <button onClick={() => {
                              triggerModal("Purge Record", `Delete user credentials completely: ${u.name}?`, "danger", () => {
                                setUsers(users.filter(x => x.id !== u.id));
                                closeModal();
                              });
                            }} className="h-6 w-6 rounded hover:bg-rose-100 flex items-center justify-center text-rose-500 cursor-pointer">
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
                  setDestinations([...destinations, { id: Date.now(), name: "Machu Picchu", location: "Peru", bookings: 120, rating: 4.9, revenue: "$18,500", status: "active" }]);
                  closeModal();
                });
              }} className="text-xs font-black text-white bg-gradient-to-r from-violet-650 to-indigo-500 px-3 py-2 rounded-xl flex items-center gap-1 cursor-pointer">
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
                    {destinations.map((d) => (
                      <tr key={d.id} className="border-b border-violet-100/50 dark:border-violet-900/20 last:border-0">
                        <td className="py-3 px-4 text-xs font-bold text-violet-955 dark:text-white">{d.name}</td>
                        <td className="py-3 px-4 text-xs text-violet-600/60 dark:text-violet-400/60">{d.location}</td>
                        <td className="py-3 px-4 text-xs font-bold text-amber-500 flex items-center gap-1"><LuStar className="h-3.5 w-3.5 fill-amber-500" /> {d.rating}</td>
                        <td className="py-3 px-4">
                          <button onClick={() => {
                            triggerModal("Delete Destination", `Remove destination: ${d.name}?`, "danger", () => {
                              setDestinations(destinations.filter(x => x.id !== d.id));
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
              {reviews.map((r) => (
                <div key={r.id} className={`bg-white dark:bg-[#110326]/40 border rounded-2xl p-4 flex items-center gap-4 ${r.flagged ? "border-rose-400 bg-rose-50/50" : "border-violet-100 dark:border-violet-900/30"}`}>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-xs font-black text-violet-955 dark:text-white">{r.user}</h3>
                      {r.flagged && <span className="text-[8px] font-black uppercase tracking-wider bg-rose-500/10 text-rose-500 px-1.5 py-0.5 rounded border border-rose-500/20">Flagged</span>}
                    </div>
                    <p className="text-[10px] text-violet-650 mt-0.5">on {r.destination}</p>
                    <p className="text-xs font-semibold text-violet-855 dark:text-violet-300 mt-2 italic">“ {r.comment} ”</p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    {r.flagged && (
                      <button onClick={() => {
                        triggerModal("Approve Review", "Dismiss safety flag and publish comment?", "info", () => {
                          setReviews(reviews.map(x => x.id === r.id ? { ...x, flagged: false } : x));
                          closeModal();
                        });
                      }} className="h-7 w-7 rounded-lg hover:bg-emerald-500/10 text-emerald-500 flex items-center justify-center cursor-pointer">
                        <LuCheck className="h-3.5 w-3.5" />
                      </button>
                    )}
                    <button onClick={() => {
                      triggerModal("Delete Review", "Delete this review content completely?", "danger", () => {
                        setReviews(reviews.filter(x => x.id !== r.id));
                        closeModal();
                      });
                    }} className="h-7 w-7 rounded-lg hover:bg-rose-500/10 text-rose-500 flex items-center justify-center cursor-pointer">
                      <LuTrash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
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
                <span className="text-2xl font-black text-violet-955 dark:text-white">+118.4%</span>
              </div>
              <div className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-2xl p-5 flex flex-col gap-2">
                <span className="text-[10px] font-black uppercase text-violet-500/60">Active Users Retention</span>
                <span className="text-2xl font-black text-violet-955 dark:text-white">88.2%</span>
              </div>
              <div className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-2xl p-5 flex flex-col gap-2">
                <span className="text-[10px] font-black uppercase text-violet-500/60">Refund Request Rates</span>
                <span className="text-2xl font-black text-rose-500">0.82%</span>
              </div>
            </div>
          </div>
        );
      default:
        return <AdminOverview user={user} />;
    }
  };

  const renderContent = () => {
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
