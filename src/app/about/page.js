"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { 
  LuSparkles, LuCompass, LuGlobe, LuShieldCheck, 
  LuUsers, LuTrendingUp, LuArrowRight 
} from "react-icons/lu";

export default function AboutPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
  };

  const stats = [
    { value: "50k+", label: "Active Travellers" },
    { value: "120+", label: "Countries Covered" },
    { value: "99.4%", label: "Satisfaction Rate" },
    { value: "2M+", label: "Itineraries Generated" },
  ];

  const features = [
    {
      icon: <LuSparkles className="h-6 w-6 text-violet-600 dark:text-violet-400" />,
      title: "AI-Powered Generation",
      desc: "Our smart algorithms dynamically compile schedules based on your specific style, budget, and time constraints.",
    },
    {
      icon: <LuCompass className="h-6 w-6 text-violet-600 dark:text-violet-400" />,
      title: "Interactive Exploration",
      desc: "Discover hidden gems, trending destinations, and local highlights complete with user reviews and ratings.",
    },
    {
      icon: <LuShieldCheck className="h-6 w-6 text-violet-600 dark:text-violet-400" />,
      title: "Trusted & Secure",
      desc: "Save itineraries, bookmark favorite spots, and book with absolute confidence under a safe authentication system.",
    },
  ];

  return (
    <div className="flex-1 w-full bg-slate-50/50 dark:bg-transparent">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-28 border-b border-violet-100 dark:border-violet-900/30">
        <div className="absolute inset-0 bg-violet-50/20 dark:bg-violet-950/5" />
        
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-100/60 dark:bg-violet-900/40 text-violet-750 dark:text-violet-300 text-[10px] font-black uppercase tracking-wider mb-6 border border-violet-250/20"
          >
            <LuSparkles className="h-3 w-3 text-violet-600 dark:text-violet-400 animate-pulse" />
            Empowering Journeys
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-black text-violet-955 dark:text-white tracking-tight leading-none max-w-3xl"
          >
            Redefining Travel Planning through <span className="text-violet-650 dark:text-violet-400">AI Intelligence</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-xs sm:text-sm font-semibold text-violet-800/70 dark:text-violet-300/70 max-w-xl leading-relaxed animate-fade-in"
          >
            IntelliTrip is built for modern adventurers. We believe that planning a journey should be as exciting and seamless as the trip itself.
          </motion.p>
        </div>
      </section>

      {/* Mission and Content */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-12 gap-8 items-center"
        >
          {/* Mission Text */}
          <motion.div variants={itemVariants} className="md:col-span-7 flex flex-col gap-5">
            <h2 className="text-xs font-black text-violet-955 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
              <LuGlobe className="h-4.5 w-4.5 text-violet-650" /> Our Mission
            </h2>
            <h3 className="text-xl sm:text-2xl font-extrabold text-violet-900 dark:text-violet-100 leading-tight">
              To eliminate constraints, enabling personalised, fluid, and delightful trips for everyone.
            </h3>
            <p className="text-xs font-semibold text-violet-850/70 dark:text-violet-300/60 leading-relaxed">
              Traditional itinerary planning can take hours or even days, shuffling between maps, reviews, blogs, and budget sheets. IntelliTrip combines state-of-the-art AI with local datasets to bring you a fast, reliable, and beautifully personalized planner.
            </p>
            <p className="text-xs font-semibold text-violet-850/70 dark:text-violet-300/60 leading-relaxed">
              Whether you are planning a fast-paced weekend dash, a deep-dive historic excursion, or a budget-conscious retreat, our platform scales with your preferences.
            </p>
          </motion.div>

          {/* Graphical Feature Showcase Card */}
          <motion.div variants={itemVariants} className="md:col-span-5">
            <div className="bg-violet-600 dark:bg-[#110326]/40 p-8 rounded-3xl border border-violet-500/20 shadow-xl relative overflow-hidden group">
              <div className="absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-white/5 blur-2xl group-hover:scale-125 transition-transform duration-500" />
              
              <div className="flex flex-col gap-4 relative z-10 text-white">
                <div className="h-10 w-10 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/15">
                  <LuUsers className="h-5 w-5" />
                </div>
                <h4 className="text-sm font-black uppercase tracking-wider">A Global Community</h4>
                <p className="text-xs font-medium text-white/80 leading-relaxed">
                  Join thousands of travel enthusiasts sharing reviews, adding saved favorites, and mapping the future of AI-assisted expeditions.
                </p>
                <div className="mt-2">
                  <Link 
                    href="/explore" 
                    className="inline-flex items-center gap-1.5 text-[11px] font-bold bg-white text-violet-955 hover:bg-violet-50 px-4 py-2 rounded-xl transition-all shadow-md cursor-pointer"
                  >
                    Explore Destinations <LuArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white/40 dark:bg-violet-955/10 border-y border-violet-100 dark:border-violet-900/30 py-16">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-xs font-black text-violet-955 dark:text-white uppercase tracking-wider flex items-center justify-center gap-1.5">
              <LuTrendingUp className="h-4.5 w-4.5 text-violet-650" /> Why IntelliTrip
            </h2>
            <p className="text-xs text-violet-600/50 mt-1">Harnessing advanced technologies to shape your itineraries.</p>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-3 gap-6"
          >
            {features.map((f, i) => (
              <motion.div 
                key={i} 
                variants={itemVariants}
                className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/20 p-6 rounded-2xl shadow-sm hover:shadow-md hover:border-violet-350/20 transition-all flex flex-col gap-3 group"
              >
                <div className="h-12 w-12 rounded-xl bg-violet-50 dark:bg-violet-900/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-350">
                  {f.icon}
                </div>
                <h4 className="text-xs font-black text-violet-950 dark:text-white uppercase tracking-wide">{f.title}</h4>
                <p className="text-xs font-semibold text-violet-850/60 dark:text-violet-300/50 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Counter Section */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-white dark:bg-[#110326]/30 border border-violet-100 dark:border-violet-900/20 rounded-3xl p-8 shadow-sm divide-y md:divide-y-0 md:divide-x divide-violet-100 dark:divide-violet-900/20"
        >
          {stats.map((s, i) => (
            <motion.div 
              key={i} 
              variants={itemVariants}
              className={`flex flex-col items-center justify-center text-center p-4 ${i >= 2 ? "pt-6 md:pt-4" : "p-4"}`}
            >
              <span className="text-2xl md:text-3xl font-black text-violet-650 dark:text-violet-400">
                {s.value}
              </span>
              <span className="text-[10px] font-bold text-violet-800/60 dark:text-violet-300/50 uppercase tracking-widest mt-1">
                {s.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
}
