"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";

// Map routes to numerical index to calculate swipe direction
const ROUTE_INDEXES = {
  "/": 0,
  "/explore": 1,
  "/dashboard": 2,
  "/favorites": 3,
  "/my-trips": 4,
  "/ai-assistant": 5,
  "/about": 6,
  "/contact": 7,
};

export default function PageTransitionLayout({ children }) {
  const pathname = usePathname();
  const [prevPath, setPrevPath] = useState(pathname);
  const [direction, setDirection] = useState(0); 

  useEffect(() => {
    if (pathname !== prevPath) {
      const prevIdx = ROUTE_INDEXES[prevPath] ?? 0;
      const currentIdx = ROUTE_INDEXES[pathname] ?? 0;
      
      // Moving forward: next page comes from right (direction = 1)
      // Moving backward: next page comes from left (direction = -1)
      if (currentIdx > prevIdx) {
        setDirection(1);
      } else {
        setDirection(-1);
      }
      setPrevPath(pathname);
    }
  }, [pathname, prevPath]);

  const variants = {
    enter: (dir) => ({
      x: dir > 0 ? "100%" : "-100%",
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        x: { type: "spring", stiffness: 280, damping: 28 },
        opacity: { duration: 0.18 }
      }
    },
    exit: (dir) => ({
      x: dir > 0 ? "-100%" : "100%",
      opacity: 0,
      transition: {
        x: { type: "spring", stiffness: 280, damping: 28 },
        opacity: { duration: 0.18 }
      }
    }),
  };

  return (
    <div className="relative w-full flex-1 flex flex-col overflow-hidden">
      <AnimatePresence initial={false} custom={direction} mode="wait">
        <motion.div
          key={pathname}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          className="w-full flex-1 flex flex-col"
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
