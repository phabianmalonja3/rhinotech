"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

/**
 * Next.js Loading UI
 * This component will display automatically during route changes
 * and initial page data fetching.
 */
export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white">
      <div className="relative flex items-center justify-center">
        
        {/* 1. SPINNING BORDER ARC */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "linear",
          }}
          className="w-18 h-18 rounded-full border-t-[3px] border-r-[3px] border-transparent"
          style={{
            borderTopColor: "#2563eb", // Branding Blue
            borderRightColor: "oklch(82.8% 0.111 230.318)", // Your custom light blue
          }}
        />

        {/* 2. LOGO CONTAINER (Static center) */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ 
              scale: [0.98, 1.05, 0.98],
              opacity: 1 
            }}
            transition={{
              scale: {
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              },
              opacity: { duration: 0.4 }
            }}
            className="relative w-28 h-28 flex items-center justify-center"
          >
            <Image
              src="/logo.png" 
              alt="RhinoTech Logo"
              fill
              className="object-contain"
              priority
            />
          </motion.div>
        </div>
      </div>

      {/* 3. BRANDING & PROGRESS INDICATOR */}
      <div className="mt-12 flex flex-col items-center gap-3">
        <motion.span 
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[12px] font-black uppercase tracking-[0.5em] text-zinc-900"
        >
          RhinoTech
        </motion.span>
        
        {/* Animated Dot Sequence */}
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{ 
                scale: [1, 1.5, 1],
                opacity: [0.3, 1, 0.3] 
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: i * 0.2,
              }}
              className="w-1.5 h-1.5 rounded-full bg-blue-600"
            />
          ))}
        </div>
      </div>
    </div>
  );
}