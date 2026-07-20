"use client";

import React from "react";
import { motion } from "framer-motion";

export default function SectionHeader({ badgeText, badgeIcon, title, description }) {
  return (
    <motion.div 
      className="flex flex-col items-center text-center space-y-3 mb-12"
      initial={{ y: -20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {badgeText && (
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-100/80 dark:bg-violet-900/30 text-violet-650 dark:text-violet-300 text-xs font-bold border border-violet-200/30 shadow-sm shadow-violet-500/5">
          {badgeIcon && <span className="shrink-0 text-violet-500 dark:text-violet-400">{badgeIcon}</span>}
          <span>{badgeText}</span>
        </div>
      )}
      <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-violet-955 dark:text-white leading-tight">
        {title}
      </h2>
      {description && (
        <p className="text-sm sm:text-base text-violet-850/60 dark:text-violet-200/60 max-w-xl leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
