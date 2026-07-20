"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";
import {
  LuLayoutDashboard,
  LuMap,
  LuHeart,
  LuLuggage,
  LuSparkles,
  LuUsers,
  LuGlobe,
  LuMessageSquare,
  LuChartBar,
  LuShield,
  LuLogOut,
  LuMenu,
  LuX,
  LuSun,
  LuMoon,
  LuChevronLeft,
} from "react-icons/lu";

const TRAVELLER_NAV = [
  { label: "Overview", tab: "overview", icon: <LuLayoutDashboard className="h-4.5 w-4.5" /> },
  { label: "My Trips", tab: "trips", icon: <LuLuggage className="h-4.5 w-4.5" /> },
  { label: "Favorites", tab: "favorites", icon: <LuHeart className="h-4.5 w-4.5" /> },
  { label: "AI Itineraries", tab: "itineraries", icon: <LuSparkles className="h-4.5 w-4.5" /> },
];

const ORGANIZER_NAV = [
  { label: "Overview", tab: "overview", icon: <LuLayoutDashboard className="h-4.5 w-4.5" /> },
  { label: "My Destinations", tab: "my-destinations", icon: <LuMap className="h-4.5 w-4.5" /> },
  { label: "Bookings", tab: "bookings", icon: <LuLuggage className="h-4.5 w-4.5" /> },
  { label: "Reviews", tab: "reviews", icon: <LuMessageSquare className="h-4.5 w-4.5" /> },
  { label: "Analytics", tab: "analytics", icon: <LuChartBar className="h-4.5 w-4.5" /> },
];

const ADMIN_NAV = [
  { label: "Overview", tab: "overview", icon: <LuLayoutDashboard className="h-4.5 w-4.5" /> },
  { label: "Manage Users", tab: "users", icon: <LuUsers className="h-4.5 w-4.5" /> },
  { label: "Manage Destinations", tab: "destinations", icon: <LuGlobe className="h-4.5 w-4.5" /> },
  { label: "Manage Reviews", tab: "reviews", icon: <LuMessageSquare className="h-4.5 w-4.5" /> },
  { label: "Platform Analytics", tab: "analytics", icon: <LuChartBar className="h-4.5 w-4.5" /> },
  // Traveller Tabs
  { label: "My Trips", tab: "trips", icon: <LuLuggage className="h-4.5 w-4.5" /> },
  { label: "Favorites", tab: "favorites", icon: <LuHeart className="h-4.5 w-4.5" /> },
  { label: "AI Itineraries", tab: "itineraries", icon: <LuSparkles className="h-4.5 w-4.5" /> },
  // Organizer Tabs
  { label: "My Destinations", tab: "my-destinations", icon: <LuMap className="h-4.5 w-4.5" /> },
  { label: "Bookings", tab: "bookings", icon: <LuLuggage className="h-4.5 w-4.5" /> },
];

function getRoleNav(role) {
  switch (role) {
    case "admin": return ADMIN_NAV;
    case "organizer": return ORGANIZER_NAV;
    default: return TRAVELLER_NAV;
  }
}

function getRoleLabel(role) {
  switch (role) {
    case "admin": return "Administrator";
    case "organizer": return "Trip Organizer";
    default: return "Traveller";
  }
}

function getRoleBadgeColor(role) {
  switch (role) {
    case "admin": return "bg-rose-500/10 text-rose-500 border-rose-500/20";
    case "organizer": return "bg-amber-500/10 text-amber-500 border-amber-500/20";
    default: return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";
  }
}

export default function DashboardLayout({ children, activeTab, setActiveTab }) {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const role = user?.role || "user";
  const navItems = getRoleNav(role);

  const getInitials = (name = "") =>
    name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();

  return (
    <div className="flex h-[calc(100vh-49px)] overflow-hidden">
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white dark:bg-[#0b021a] border-r border-violet-100 dark:border-violet-900/30 flex flex-col transition-transform duration-300 lg:translate-x-0 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Sidebar Header */}
        <div className="p-5 border-b border-violet-100 dark:border-violet-900/30 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-violet-500/10 dark:bg-violet-500/20 ring-2 ring-violet-500/30 overflow-hidden flex items-center justify-center shrink-0">
              {user?.image ? (
                <Image src={user.image} alt={user.name} width={40} height={40} className="h-full w-full object-cover" />
              ) : (
                <span className="text-xs font-black text-violet-600 dark:text-violet-300">
                  {getInitials(user?.name)}
                </span>
              )}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-black text-violet-955 dark:text-white truncate">
                {user?.name || "User"}
              </p>
              <span className={`inline-block mt-0.5 text-[9px] font-black px-2 py-0.5 rounded-full border ${getRoleBadgeColor(role)}`}>
                {getRoleLabel(role)}
              </span>
            </div>
          </div>
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="lg:hidden h-7 w-7 rounded-lg hover:bg-violet-100 dark:hover:bg-violet-900/30 flex items-center justify-center text-violet-500 cursor-pointer"
          >
            <LuX className="h-4 w-4" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-3 flex flex-col gap-1">
          {navItems.map((item) => {
            const isActive = activeTab === item.tab;
            return (
              <button
                key={item.tab}
                onClick={() => {
                  if (setActiveTab) setActiveTab(item.tab);
                  setIsSidebarOpen(false);
                }}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-150 cursor-pointer w-full text-left ${
                  isActive
                    ? "bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300 border border-violet-200/50 dark:border-violet-800/40"
                    : "text-violet-800/60 dark:text-violet-300/60 hover:bg-violet-50 dark:hover:bg-violet-900/20 hover:text-violet-700 dark:hover:text-violet-300 border border-transparent"
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-3 border-t border-violet-100 dark:border-violet-900/30 flex flex-col gap-1.5">
          <Link
            href="/"
            className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-bold text-violet-800/60 dark:text-violet-300/60 hover:bg-violet-50 dark:hover:bg-violet-900/20 transition-colors"
          >
            <LuChevronLeft className="h-4.5 w-4.5" />
            <span>Back to Home</span>
          </Link>
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-bold text-violet-800/60 dark:text-violet-300/60 hover:bg-violet-50 dark:hover:bg-violet-900/20 transition-colors cursor-pointer w-full text-left"
          >
            {theme === "dark" ? <LuSun className="h-4.5 w-4.5 text-amber-500" /> : <LuMoon className="h-4.5 w-4.5" />}
            <span>{theme === "dark" ? "Light Mode" : "Dark Mode"}</span>
          </button>
          <button
            onClick={() => logout()}
            className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-bold text-rose-500 hover:bg-rose-500/10 transition-colors cursor-pointer w-full text-left"
          >
            <LuLogOut className="h-4.5 w-4.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <div className="h-14 shrink-0 border-b border-violet-100 dark:border-violet-900/30 bg-white/80 dark:bg-[#0b021a]/80 backdrop-blur-md flex items-center justify-between px-4 lg:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden h-9 w-9 rounded-xl bg-violet-50 dark:bg-violet-900/30 flex items-center justify-center text-violet-600 dark:text-violet-300 cursor-pointer"
            >
              <LuMenu className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2">
              <LuShield className="h-4 w-4 text-violet-500" />
              <span className="text-xs font-black text-violet-955 dark:text-white uppercase tracking-wider">
                Dashboard
              </span>
            </div>
          </div>
          <span className="text-[10px] font-bold text-violet-500/60 dark:text-violet-400/60">
            {user?.email}
          </span>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-6 bg-violet-50/30 dark:bg-[#060113]">
          {children}
        </div>
      </main>
    </div>
  );
}
