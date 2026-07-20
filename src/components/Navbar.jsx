"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "@/context/ThemeContext";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  LuHouse,
  LuCompass,
  LuInfo,
  LuMail,
  LuLayoutDashboard,
  LuHeart,
  LuLuggage,
  LuSparkles,
  LuLogOut,
  LuSun,
  LuMoon,
  LuMenu,
  LuX,
  LuSend,
  LuUser
} from "react-icons/lu";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const { user, logout, updateRole } = useAuth();
  const isLoggedIn = !!user;

  // START: DEMO ROLE SWITCHER EVENT BINDING (Delete this block to clean app)
  React.useEffect(() => {
    const handleSwitch = (e) => {
      if (updateRole) {
        updateRole(e.detail);
      }
    };
    window.addEventListener("switch-role", handleSwitch);
    return () => window.removeEventListener("switch-role", handleSwitch);
  }, [updateRole]);
  // END: DEMO ROLE SWITCHER EVENT BINDING

  const guestLinks = [
    { label: "Home", path: "/", icon: <LuHouse className="text-base" />, priority: "low" },
    { label: "Explore", path: "/explore", icon: <LuCompass className="text-base" />, priority: "high" },
    { label: "About", path: "/about", icon: <LuInfo className="text-base" />, priority: "low" },
    { label: "Contact", path: "/contact", icon: <LuMail className="text-base" />, priority: "low" },
  ];

  const authLinks = [
    { label: "Home", path: "/", icon: <LuHouse className="text-base" />, priority: "low" },
    { label: "Explore", path: "/explore", icon: <LuCompass className="text-base" />, priority: "low" },
    { label: "Dashboard", path: "/dashboard", icon: <LuLayoutDashboard className="text-base" />, priority: "high" },
    { label: "Favorites", path: "/favorites", icon: <LuHeart className="text-base" />, priority: "high" },
    { label: "My Trips", path: "/my-trips", icon: <LuLuggage className="text-base" />, priority: "low" },
    { label: "AI Assistant", path: "/ai-assistant", icon: <LuSparkles className="text-base animate-sparkle" />, priority: "high" },
  ];

  const navItems = isLoggedIn ? authLinks : guestLinks;

  const linkClass = (path) => `
    px-3 py-2 text-xs font-bold rounded-lg transition-all duration-200 flex items-center gap-2 border border-transparent relative focus:outline-none
  `;

  // Specific class for header-outside hot links on tablets
  const tabletHotLinkClass = (path) => `
    px-2.5 py-1.5 text-xs font-bold rounded-lg transition-all duration-150 flex items-center gap-1.5 border border-transparent
    ${pathname === path
      ? "bg-violet-100/60 dark:bg-violet-900/40 text-violet-650 dark:text-violet-300 border-violet-500/10"
      : "text-violet-800/80 dark:text-violet-200/80 hover:bg-violet-100/30 dark:hover:bg-violet-900/20 hover:text-violet-650 dark:hover:text-violet-300"
    }
  `;

  const getInitials = (name = "") =>
    name
      .split(" ")
      .map((w) => w[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();

  return (
    <>
    <nav className="sticky top-0 z-50 w-full border-b border-violet-200/40 bg-white/90 dark:border-violet-900/40 dark:bg-[#110326]/95 backdrop-blur-md px-4 py-2 sm:px-6 lg:px-8 transition-colors duration-150">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        
        {/* Logo Section */}
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-extrabold tracking-tight transition-opacity hover:opacity-90"
        >
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-100 dark:bg-violet-900/50 shadow-md shadow-violet-500/10 overflow-hidden p-1 shrink-0">
              <Image
                src="/icon.svg"
                alt="IntelliTrip Logo"
                width={20}
                height={20}
                className="h-5 w-5 object-contain"
              />
            </div>
            <span className="text-violet-955 dark:text-white">
              <span className="text-violet-600 dark:text-violet-400">Intelli</span>
              Trip
            </span>
          </div>
        </Link>

        {/* Combined Desktop-Only Wrapper - Visible from LG up */}
        <div className="hidden lg:flex items-center bg-violet-50 dark:bg-violet-900/30 p-1 rounded-xl gap-3 border border-violet-200/20 dark:border-violet-900/10">
          <div className="flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`px-3 py-2 text-xs font-bold rounded-lg transition-all duration-200 flex items-center gap-2 border border-transparent relative focus:outline-none`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 bg-white dark:bg-[#110326] rounded-lg border border-violet-500/15 shadow-sm shadow-violet-500/5 z-0"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className={`relative z-10 flex items-center gap-2 transition-colors duration-200 ${
                    isActive
                      ? "text-violet-650 dark:text-violet-300"
                      : "text-violet-850/80 dark:text-violet-200/80 hover:text-violet-600 dark:hover:text-violet-300"
                  }`}>
                    {item.icon}
                    <span>{item.label}</span>
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="w-px h-6 bg-violet-200 dark:bg-violet-800" />
          
          <div className="flex items-center gap-3 pl-1">
            {/* Theme Toggle Button */}
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-violet-200 dark:border-violet-800 text-violet-755 dark:text-violet-300 transition-all hover:bg-violet-100 dark:hover:bg-violet-900 hover:text-violet-655 dark:hover:text-violet-300 focus:outline-none"
              aria-label="Toggle Dark Mode"
            >
              {theme === "dark" ? (
                <LuSun className="text-lg text-amber-500" />
              ) : (
                <LuMoon className="text-lg" />
              )}
            </button>

            {/* Profile Dropdown Section / Get Started Button */}
            {isLoggedIn ? (
              <div className="flex items-center gap-2 group relative mr-2">
                <button className="flex items-center gap-2 focus:outline-none">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-500/10 dark:bg-violet-500/20 ring-2 ring-violet-500/30 overflow-hidden">
                    {user.image ? (
                      <Image
                        src={user.image}
                        alt={user.name}
                        width={32}
                        height={32}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="text-xs font-black text-violet-600 dark:text-violet-300">
                        {getInitials(user.name)}
                      </span>
                    )}
                  </div>
                  <span className="max-w-25 truncate text-xs font-bold text-violet-855 dark:text-violet-200">
                    {user.name}
                  </span>
                </button>
                
                {/* Hover Dropdown Menu */}
                <div className="absolute top-full right-0 mt-2 w-56 rounded-xl border border-violet-200 dark:border-violet-800 bg-white dark:bg-[#110326] p-3 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 flex flex-col gap-3">
                  <div className="flex flex-col border-b border-violet-200 dark:border-violet-900/50 pb-2">
                    <span className="text-sm font-bold text-violet-955 dark:text-white truncate">
                      {user.name}
                    </span>
                    <span className="text-xs text-violet-600 dark:text-violet-400 truncate">
                      {user.email}
                    </span>
                    <div className="mt-2 text-[10px] font-bold text-violet-500 bg-violet-50 dark:bg-violet-900/30 px-2 py-0.5 rounded-full w-max border border-violet-200/30">
                      {user.role || "Explorer"}
                    </div>
                  </div>
                  <button
                    onClick={() => logout()}
                    className="flex w-full items-center justify-center gap-2 rounded-lg border border-red-500/20 bg-red-500/10 px-2 py-2 text-xs font-bold text-red-600 dark:text-red-400 transition-all duration-200 hover:bg-red-500/20 cursor-pointer"
                  >
                    <LuLogOut className="text-sm" /> Sign Out
                  </button>
                </div>
              </div>
            ) : (
              <Link
                href="/login"
                className="px-4 mx-1 py-2 text-xs font-black rounded-lg bg-violet-600 dark:bg-violet-500 text-white dark:text-violet-955 hover:bg-violet-500 dark:hover:bg-violet-400 transition-all duration-200 shadow-lg shadow-violet-500/10 flex items-center gap-2"
              >
                <LuUser className="text-sm" />
                <span>Sign In</span>
              </Link>
            )}

          </div>
        </div>

        {/* Mobile & Tablet Control Buttons - Visible below LG */}
        <div className="flex items-center gap-2 lg:hidden">
          
          {/* Tablet Hot Links Container - Only visible on Tablet width (md:flex lg:hidden) */}
          <div className="hidden md:flex items-center gap-1 bg-violet-100/40 dark:bg-violet-900/20 p-1 rounded-xl mr-2 border border-violet-200/10">
            {navItems
              .filter((item) => item.priority === "high")
              .map((item) => {
                const isActive = pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    className="px-2.5 py-1.5 text-xs font-bold rounded-lg transition-all duration-150 flex items-center gap-1.5 border border-transparent relative focus:outline-none"
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeTabletHotNav"
                        className="absolute inset-0 bg-white dark:bg-[#110326] rounded-lg border border-violet-500/15 shadow-sm shadow-violet-500/5 z-0"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className={`relative z-10 flex items-center gap-1.5 transition-colors duration-150 ${
                      isActive
                        ? "text-violet-600 dark:text-violet-300 font-extrabold"
                        : "text-violet-850/80 dark:text-violet-200/80 hover:text-violet-650 dark:hover:text-violet-300"
                    }`}>
                      {item.icon}
                      <span className="hidden sm:inline">{item.label}</span>
                    </span>
                  </Link>
                );
              })}
          </div>

          {/* Theme Toggle Button */}
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-violet-200 dark:border-violet-800 text-violet-755 dark:text-violet-300 transition-all hover:bg-violet-100 dark:hover:bg-violet-900 focus:outline-none"
            aria-label="Toggle Dark Mode"
          >
            {theme === "dark" ? (
              <LuSun className="text-lg text-amber-500" />
            ) : (
              <LuMoon className="text-lg" />
            )}
          </button>
          
          {/* Hamburger Menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="flex items-center justify-center rounded-xl p-2 text-violet-755 dark:text-violet-300 hover:bg-violet-50 dark:hover:bg-violet-900 transition-colors border border-transparent hover:border-violet-200 dark:hover:border-violet-800"
            aria-label="Toggle Navigation Drawer"
          >
            {isMobileMenuOpen ? (
              <LuX className="text-2xl" />
            ) : (
              <LuMenu className="text-2xl" />
            )}
          </button>
        </div>

      </div>

      {/* Mobile/Tablet Menu Drawer - Visible below LG */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
            className="absolute left-0 right-0 top-full border-b border-violet-200/50 dark:border-violet-900/50 bg-white dark:bg-[#110326]/98 px-4 py-6 shadow-2xl lg:hidden z-50 overflow-hidden"
          >
            <div className="flex flex-col gap-3 bg-violet-50/50 dark:bg-violet-900/20 border border-violet-200/50 dark:border-violet-900/30 p-2 rounded-xl">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  href={item.path}
                  // Hides high priority links inside the drawer on tablets (md:hidden) since they are already outside in the header
                  className={`${linkClass(item.path)} w-full py-3 ${item.priority === "high" ? "md:hidden" : ""}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              ))}

              <div className="h-px bg-violet-200 dark:bg-violet-900/50 my-1" />

              {/* Mobile/Tablet Auth / Profile Section */}
              {isLoggedIn ? (
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-3 rounded-xl border border-violet-200 dark:border-violet-800 bg-white dark:bg-[#110326] px-4 py-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-violet-500/10 dark:bg-violet-500/20 ring-2 ring-violet-500/30 overflow-hidden">
                      {user.image ? (
                        <Image
                          src={user.image}
                          alt={user.name}
                          width={36}
                          height={36}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span className="text-xs font-black text-violet-600 dark:text-violet-300">
                          {getInitials(user.name)}
                        </span>
                      )}
                    </div>
                    <div className="min-w-0 flex flex-col items-start">
                      <p className="truncate text-sm font-bold text-violet-955 dark:text-violet-200">
                        {user.name}
                      </p>
                      <p className="truncate text-xs text-violet-600 dark:text-violet-400">
                        {user.email}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      logout();
                      setIsMobileMenuOpen(false);
                    }}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 py-2.5 text-sm font-black text-red-600 dark:text-red-400 transition-all duration-200 hover:bg-red-500/20"
                  >
                    <LuLogOut className="text-lg" />
                    <span>Sign Out</span>
                  </button>
                </div>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 dark:bg-violet-500 py-3 text-sm font-black text-white dark:text-violet-955 hover:bg-violet-500 dark:hover:bg-violet-400 transition-all duration-200 shadow-md"
                >
                  <LuUser className="text-lg" />
                  <span>Sign In</span>
                </Link>
              )}

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>

    {/* START: FLOATING DEMO ROLE SWITCHER (Delete this block to clean app) */}
    <div className="fixed bottom-6 left-6 z-[9999] bg-rose-600 dark:bg-rose-700 text-white rounded-xl p-2 shadow-2xl flex items-center gap-1.5 border border-rose-500/30">
      <span className="text-[9px] font-black uppercase text-rose-100 px-1 shrink-0">
        Demo Role:
      </span>
      {["user", "organizer", "admin"].map((r) => (
        <button
          key={r}
          onClick={() => {
            if (updateRole) updateRole(r);
          }}
          className={`text-[9px] font-black px-2 py-1 rounded-lg capitalize transition-all cursor-pointer ${
            (user?.role === r || (!user?.role && r === "user"))
              ? "bg-white text-rose-600 shadow-md"
              : "text-rose-100 hover:bg-rose-500/40"
          }`}
        >
          {r}
        </button>
      ))}
    </div>
    {/* END: FLOATING DEMO ROLE SWITCHER */}
    </>
  );
}
