"use client";
import React from "react";
import { motion } from "framer-motion";
import { 
  Globe, 
  Search, 
  Code2, 
  Smartphone, 
  BarChart3, 
  Layers, 
  ArrowRight 
} from "lucide-react";

const solutions = [
  {
    title: "Enterprise SEO",
    icon: <Search size={22} />,
    description: "Dominating search results for Tanzanian brands. Data-driven keyword strategies and technical SEO to drive organic growth.",
    tags: ["Ranking", "Audit", "ROI"],
    gradient: "from-blue-500 to-cyan-400"
  },
  {
    title: "Custom Software",
    icon: <Code2 size={22} />,
    description: "Building the engine of your business. From custom ERPs to automated workflow systems tailored for local operations.",
    tags: ["Next.js", "Python", "Cloud"],
    gradient: "from-indigo-600 to-blue-500"
  },
  {
    title: "UI/UX Design",
    icon: <Layers size={22} />,
    description: "Modern, high-converting interfaces. We focus on user psychology to ensure your digital product is both beautiful and functional.",
    tags: ["Figma", "UX", "Web3"],
    gradient: "from-purple-500 to-indigo-500"
  },
  {
    title: "Cloud Infrastructure",
    icon: <Globe size={22} />,
    description: "Secure, scalable hosting and cloud architecture. 99.9% uptime guaranteed with local support and high-speed SSD nodes.",
    tags: ["AWS", "Security", "Uptime"],
    gradient: "from-cyan-500 to-blue-500"
  },
  {
    title: "Mobile App Dev",
    icon: <Smartphone size={22} />,
    description: "Native and cross-platform mobile experiences. Fast, reliable, and designed to perform in low-bandwidth environments.",
    tags: ["iOS", "Android", "React"],
    gradient: "from-blue-600 to-indigo-600"
  },
  {
    title: "Digital Marketing",
    icon: <BarChart3 size={22} />,
    description: "Scale your reach with precision. Managed social campaigns, PPC, and content strategies that actually convert.",
    tags: ["Growth", "PPC", "Ads"],
    gradient: "from-indigo-500 to-purple-500"
  }
];

export default function SolutionsSection() {
  return (
    <section className="py-32 bg-white px-6 md:px-12 relative overflow-hidden">
      {/* 1. PROFESSIONAL FLOATING BACKGROUND ANIMATION */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div 
          animate={{ 
            x: [0, 100, 0], 
            y: [0, -50, 0],
            scale: [1, 1.2, 1] 
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-blue-50/60 blur-[120px] rounded-full"
        />
        <motion.div 
          animate={{ 
            x: [0, -80, 0], 
            y: [0, 100, 0],
            scale: [1, 1.1, 1] 
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] bg-indigo-50/50 blur-[120px] rounded-full"
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Section */}
        <div className="max-w-3xl mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
            <span className="text-[10px] font-bold text-blue-700 uppercase tracking-[0.2em]">Our Expertise</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black text-zinc-950 mb-8 tracking-tighter leading-[0.9]"
          >
            Digital solutions <br />
            <span className="text-zinc-400">built for scale.</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-zinc-500 text-xl font-medium leading-relaxed max-w-xl"
          >
            Engineering the technical backbone for Tanzania&apos;s most ambitious 
            enterprises through modern software architecture.
          </motion.p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -12 }}
              className="group relative bg-white p-10 rounded-[3rem] border border-zinc-100 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.08)] transition-all duration-700 overflow-hidden flex flex-col"
            >
              {/* Subtle Gradient Hover Effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-[0.02] transition-opacity duration-700`} />

              {/* Icon & Tags */}
              <div className="flex justify-between items-start mb-10">
                <div className="w-14 h-14 rounded-2xl bg-zinc-950 flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-500 shadow-xl shadow-zinc-200">
                  {item.icon}
                </div>
                <div className="flex flex-col gap-1.5 items-end">
                  {item.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="text-[10px] font-bold uppercase tracking-widest text-zinc-300 group-hover:text-zinc-500 transition-colors">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <h3 className="text-2xl font-bold text-zinc-950 mb-4 tracking-tight group-hover:text-blue-600 transition-colors">
                {item.title}
              </h3>
              <p className="text-zinc-500 font-medium leading-relaxed text-sm mb-10 opacity-80 group-hover:opacity-100 transition-opacity">
                {item.description}
              </p>

              <div className="mt-auto pt-8 border-t border-zinc-50 flex items-center justify-between">
                <div className="flex items-center gap-2 group/btn cursor-pointer">
                  <span className="text-xs font-black uppercase tracking-widest text-zinc-950 group-hover:translate-x-1 transition-transform">Details</span>
                  <div className="w-8 h-8 rounded-full bg-zinc-50 flex items-center justify-center group-hover:bg-zinc-950 group-hover:text-white transition-all">
                    <ArrowRight size={14} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}