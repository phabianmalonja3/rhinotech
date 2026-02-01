"use client";
import React from "react";
import { motion } from "framer-motion";
import { 
  SiNextdotjs, 
  SiTailwindcss, 
//   SiMicrosoftazure, 
  SiAmazonwebservices, 
  SiDocker, 
  SiStripe, 
  SiFramer, 
  SiTypescript 
} from "react-icons/si";

const techStack = [
  { name: "Next.js", icon: <SiNextdotjs size={32} /> },
  { name: "Tailwind", icon: <SiTailwindcss size={32} /> },
//   { name: "Azure", icon: <SiMicrosoftazure size={32} /> },
  { name: "AWS", icon: <SiAmazonwebservices size={32} /> },
  { name: "Docker", icon: <SiDocker size={32} /> },
  { name: "Stripe", icon: <SiStripe size={32} /> },
  { name: "Framer", icon: <SiFramer size={32} /> },
  { name: "TypeScript", icon: <SiTypescript size={32} /> },
];

export default function TechMarquee() {
  // We duplicate the array to ensure a seamless infinite loop
  const duplicatedStack = [...techStack, ...techStack];

  return (
    <section className="py-24 bg-white border-t border-zinc-100 overflow-hidden relative">
      {/* 1. Header Section */}
      <div className="text-center text-zinc-400 font-bold text-[11px] uppercase tracking-[0.4em] mb-16">
        Powering Innovators Across East Africa
      </div>

      {/* 2. Gradient Overlays (Fade edges) */}
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white to-transparent z-10" />

      {/* 3. Infinite Marquee Container */}
      <div className="flex whitespace-nowrap">
        <motion.div
          className="flex gap-20 items-center"
          animate={{
            x: ["0%", "-50%"], // Move half the width of the duplicated container
          }}
          transition={{
            duration: 30, // Adjust speed here (higher = slower)
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {duplicatedStack.map((tech, i) => (
            <div
              key={i}
              className="flex items-center gap-4 group cursor-default"
            >
              {/* SVG Icon with Hover Animation */}
              <div className="text-zinc-300 group-hover:text-blue-600 transition-all duration-500 transform group-hover:scale-110">
                {tech.icon}
              </div>
              
              {/* Tech Name */}
              <span className="text-2xl font-black text-zinc-200 group-hover:text-zinc-900 transition-colors duration-500 tracking-tighter">
                {tech.name.toUpperCase()}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}