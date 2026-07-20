"use client";

import React, { useState, useEffect } from "react";
import SearchBar from "./SearchBar";
import Button from "../ui/Button";
import Image from "next/image";
import { LuSparkles, LuGlobe, LuTrendingUp, LuUsers, LuMap, LuSend, LuCompass } from "react-icons/lu";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

export default function Hero() {
  const router = useRouter();
  const [images, setImages] = useState([
    "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=600&q=80"
  ]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const fetchHeroImages = async () => {
      try {
        const res = await fetch("/api/dashboard");
        const data = await res.json();
        if (data.destinations && data.destinations.length > 0) {
          const list = data.destinations
            .map(d => d.imageUrls?.[0])
            .filter(Boolean);
          if (list.length > 0) {
            setImages(list);
          }
        }
      } catch (err) {
        console.error("Failed to load hero images rotating set:", err);
      }
    };
    fetchHeroImages();
  }, []);

  useEffect(() => {
    if (images.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [images]);

  const handleSearch = (query) => {
    router.push(`/explore?search=${encodeURIComponent(query)}`);
  };

  return (
    <section className="relative w-full h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8">
      
      {/* Animated Lavender/Violet Gradient Blobs */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-violet-400/20 dark:bg-violet-900/10 rounded-full blur-3xl animate-pulse" style={{ animationDuration: "8s" }} />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-indigo-400/20 dark:bg-indigo-900/10 rounded-full blur-3xl animate-pulse" style={{ animationDuration: "12s" }} />
        
        {/* Soft grid overlay for a premium tech feel */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8b5cf60a_1px,transparent_1px),linear-gradient(to_bottom,#8b5cf60a_1px,transparent_1px)] bg-[size:24px_24px] dark:bg-[linear-gradient(to_right,#8b5cf603_1px,transparent_1px),linear-gradient(to_bottom,#8b5cf603_1px,transparent_1px)]" />
      </div>

      <div className="mx-auto max-w-7xl w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full py-8">
        
        {/* Left column: Headings, CTA & Search (Staggered Entrance Animation) */}
        <motion.div 
          className="lg:col-span-7 flex flex-col justify-center items-start text-left space-y-6 order-last lg:order-first"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.12
              }
            }
          }}
        >
          
          {/* Badge */}
          <motion.div 
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-100/80 dark:bg-violet-900/30 text-violet-650 dark:text-violet-300 text-xs font-bold border border-violet-200/30"
            variants={{
              hidden: { y: -10, opacity: 0 },
              visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
            }}
          >
            <LuSparkles className="h-3.5 w-3.5 animate-sparkle" />
            <span>Agentic AI Travel Planner</span>
          </motion.div>

          <motion.h1 
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-violet-955 dark:text-white leading-tight"
            variants={{
              hidden: { y: 20, opacity: 0 },
              visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100, damping: 15 } }
            }}
          >
            Plan Smarter.<br />
            Travel Better.
          </motion.h1>

          <motion.p 
            className="text-sm sm:text-base text-violet-800/70 dark:text-violet-200/70 max-w-lg leading-relaxed"
            variants={{
              hidden: { y: 15, opacity: 0 },
              visible: { y: 0, opacity: 1, transition: { duration: 0.6 } }
            }}
          >
            IntelliTrip combines Agentic AI memory and reasoning with custom travel plans. Discover destinations, design smart itineraries, and navigate with your AI travel buddy.
          </motion.p>

          <motion.div 
            className="w-full max-w-md"
            variants={{
              hidden: { y: 15, opacity: 0 },
              visible: { y: 0, opacity: 1, transition: { duration: 0.6 } }
            }}
          >
            <SearchBar onSearch={handleSearch} />
          </motion.div>

          <motion.div 
            className="flex items-center gap-4"
            variants={{
              hidden: { y: 15, opacity: 0 },
              visible: { y: 0, opacity: 1, transition: { duration: 0.6 } }
            }}
          >
            <Button variant="primary" size="lg" className="rounded-xl flex items-center gap-1">
              Start Planning <LuCompass className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="lg" className="rounded-xl">
              Learn More
            </Button>
          </motion.div>

        </motion.div>

        {/* Right column: Futuristic vector AI illustration (Scale & Fade Entrance) */}
        <motion.div 
          className="lg:col-span-5 flex items-center justify-center relative h-full order-first lg:order-last scale-50 md:scale-100 lg:scale-100 origin-center my-[-80px] md:my-0 lg:my-0"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
        >
          <div className="relative w-[500px] h-[500px] flex items-center justify-center">
            
            {/* Pulsing orbital rings (expanding dashed waves) */}
            <div className="absolute inset-0 border border-dashed border-violet-500/10 dark:border-violet-500/5 rounded-full animate-ripple-1 pointer-events-none" />
            <div className="absolute w-[400px] h-[400px] border border-dashed border-violet-500/15 dark:border-violet-500/10 rounded-full animate-ripple-2 pointer-events-none" />
            
            {/* Concentric Fading Radar Ripple Waves behind the image */}
            <div className="absolute w-80 h-80 rounded-full border-2 border-violet-500/20 dark:border-violet-400/15 animate-ripple-1 pointer-events-none" />
            <div className="absolute w-80 h-80 rounded-full border-2 border-violet-500/20 dark:border-violet-400/15 animate-ripple-3 pointer-events-none" />
            <div className="absolute w-80 h-80 rounded-full border-2 border-violet-500/20 dark:border-violet-400/15 animate-ripple-2 pointer-events-none" />
            <div className="absolute w-80 h-80 rounded-full border-2 border-violet-500/20 dark:border-violet-400/15 animate-ripple-4 pointer-events-none" />
            
            {/* Gradual fading glow aura outside the image border */}
            <div
              className="absolute w-[360px] h-[360px] rounded-full pointer-events-none opacity-40 dark:opacity-30 blur-xl animate-pulse"
              style={{
                background: "radial-gradient(circle, rgba(139, 92, 246, 0.15) 30%, rgba(139, 92, 246, 0.03) 65%, transparent 90%)",
                animationDuration: "5s"
              }}
            />
            
            {/* Center Brand Sphere (Larger + Floating Animation + Radial Fade Mask) */}
            <div 
              className="absolute w-80 h-80 rounded-full overflow-hidden group animate-float-slow"
              style={{
                maskImage: "radial-gradient(circle, black 40%, transparent 85%)",
                WebkitMaskImage: "radial-gradient(circle, black 40%, transparent 85%)"
              }}
            >
              {/* Overlay in-animation (no exit out animation mode) */}
              <AnimatePresence>
                <motion.div
                  key={currentImageIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 1 }}
                  transition={{ duration: 1.2 }}
                  className="absolute inset-0 w-full h-full"
                >
                  <Image 
                    src={images[currentImageIndex]} 
                    alt="IntelliTrip Travel AI Illustration"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700 select-none pointer-events-none"
                    priority
                  />
                  <div className="absolute inset-0 bg-violet-955/10 dark:bg-violet-955/20 mix-blend-overlay" />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Orbiting Floating Badges (Combined Orbit + Independent Floating Motion) */}
            
            {/* Badge 1: Top-Right (Starting Orbit Angle 45deg) */}
            <div className="absolute animate-orbit-1 pointer-events-none">
              <div className="flex items-center gap-2 bg-white/95 dark:bg-[#110326]/95 border border-violet-200/50 dark:border-violet-800/50 p-2.5 rounded-2xl shadow-lg animate-float-1 hover:scale-105 transition-transform duration-200 pointer-events-auto">
                <div className="p-1.5 rounded-lg bg-violet-100 dark:bg-violet-900/50 text-violet-650 dark:text-violet-300">
                  <LuTrendingUp className="h-4 w-4" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] font-bold text-violet-400">Accuracy</p>
                  <p className="text-xs font-extrabold text-violet-955 dark:text-white">99.8% AI</p>
                </div>
              </div>
            </div>

            {/* Badge 2: Bottom-Left (Starting Orbit Angle 135deg) */}
            <div className="absolute animate-orbit-2 pointer-events-none">
              <div className="flex items-center gap-2 bg-white/95 dark:bg-[#110326]/95 border border-violet-200/50 dark:border-violet-800/50 p-2.5 rounded-2xl shadow-lg animate-float-2 hover:scale-105 transition-transform duration-200 pointer-events-auto">
                <div className="p-1.5 rounded-lg bg-violet-100 dark:bg-violet-900/50 text-violet-650 dark:text-violet-300">
                  <LuUsers className="h-4 w-4" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] font-bold text-violet-400">Users</p>
                  <p className="text-xs font-extrabold text-violet-955 dark:text-white">10K+ Happy</p>
                </div>
              </div>
            </div>

            {/* Badge 3: Bottom-Right (Starting Orbit Angle 225deg) */}
            <div className="absolute animate-orbit-3 pointer-events-none">
              <div className="flex items-center gap-2 bg-white/95 dark:bg-[#110326]/95 border border-violet-200/50 dark:border-violet-800/50 p-2.5 rounded-2xl shadow-lg animate-float-3 hover:scale-105 transition-transform duration-200 pointer-events-auto">
                <div className="p-1.5 rounded-lg bg-violet-100 dark:bg-violet-900/50 text-violet-650 dark:text-violet-300">
                  <LuMap className="h-4 w-4" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] font-bold text-violet-400">Destinations</p>
                  <p className="text-xs font-extrabold text-violet-955 dark:text-white">50+ Global</p>
                </div>
              </div>
            </div>

            {/* Badge 4: Top-Left (Starting Orbit Angle 315deg) */}
            <div className="absolute animate-orbit-4 pointer-events-none">
              <div className="flex items-center gap-2 bg-white/95 dark:bg-[#110326]/95 border border-violet-200/50 dark:border-violet-800/50 p-2.5 rounded-2xl shadow-lg animate-float-4 hover:scale-105 transition-transform duration-200 pointer-events-auto">
                <div className="p-1.5 rounded-lg bg-violet-100 dark:bg-violet-900/50 text-violet-650 dark:text-violet-300">
                  <LuSend className="h-4 w-4 transform rotate-45" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] font-bold text-violet-400">Trips</p>
                  <p className="text-xs font-extrabold text-violet-955 dark:text-white">100K+ Plan</p>
                </div>
              </div>
            </div>
            
          </div>
        </motion.div>

      </div>
    </section>
  );
}
