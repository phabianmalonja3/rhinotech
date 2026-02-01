"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, Shield, Code, Cpu, Layers } from "lucide-react";
import Image from "next/image";

const slides = [
  {
    subtitle: "Web Hosting",
    title: <>Lightning-Fast Hosting for <br /> <span className="text-blue-600 italic">Tanzania&apos;s Digital Future</span></>,
    description: "Deploy your apps in seconds on high-performance infrastructure. Secure, scalable, and supported 24/7.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc51?q=80&w=2000&auto=format&fit=crop", // Server room
    icon: <Zap size={30} className="text-blue-600" />,
    accent: "bg-blue-600"
  },
  {
    subtitle: "Cloud Security",
    title: <>Military-Grade Protection <br /> <span className="text-blue-600 italic">For Your Enterprise</span></>,
    description: "DDoS protection, SSL encryption, and automated backups keeping your data safe 24/7/365.",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1740&auto=format&fit=crop", // Security/Tech
    icon: <Shield size={30} className="text-blue-600" />,
    accent: "bg-zinc-900"
  },
  {
    subtitle: "Custom Software",
    title: <>Tailored Software for <br /> <span className="text-blue-600 italic">Scaling Your Business</span></>,
    description: "We build high-performance ERPs, Mobile Apps, and Web Platforms designed for the African market.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop", // Dashboard/Software
    icon: <Code size={30} className="text-blue-600" />,
    accent: "bg-blue-700"
  }
];

const floatingVariant = (delay: number) => ({
  animate: {
    y: [0, -20, 0],
    transition: { duration: 4, repeat: Infinity, ease: "easeInOut", delay },
  },
});

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((prev) => (prev + 1) % slides.length), 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-[95vh] flex items-center justify-center px-6 md:px-20 overflow-hidden pt-10">
      {/* Background Tech Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1.5px,transparent_1.5px)] [background-size:32px_32px] opacity-40" />

      {/* Floating Background Icons */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div {...floatingVariant(0)} className="absolute top-20 left-20 opacity-10">
          <Cpu size={120} strokeWidth={0.5} className="text-blue-600" />
        </motion.div>
        <motion.div {...floatingVariant(1.5)} className="absolute bottom-20 right-20 opacity-10">
          <Layers size={140} strokeWidth={0.5} className="text-blue-600" />
        </motion.div>
      </div>

      <div className="relative z-10 w-full max-w-7xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.7, ease: "circOut" }}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            {/* LEFT SIDE: Text Content */}
            <div className="text-left">
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-2xl bg-white border border-zinc-100 shadow-sm mb-8">
                {slides[current].icon}
                <span className="text-xs font-bold uppercase tracking-widest text-zinc-500">
                  {slides[current].subtitle}
                </span>
              </div>

              <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-8 text-zinc-900 leading-[1.1]">
                {slides[current].title}
              </h1>

              <p className="text-zinc-500 text-lg md:text-xl max-w-xl mb-10 font-medium leading-relaxed">
                {slides[current].description}
              </p>

              <div className="flex flex-wrap gap-4">
                <button className={`${slides[current].accent} text-white px-10 py-4 rounded-2xl font-bold text-lg hover:brightness-110 transition-all shadow-xl shadow-blue-500/10`}>
                  Get Started Now
                </button>
                <button className="bg-white border border-zinc-200 text-zinc-900 px-10 py-4 rounded-2xl font-bold text-lg hover:bg-zinc-50 transition-colors">
                  Learn More
                </button>
              </div>
            </div>

            {/* RIGHT SIDE: Visual Content */}
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative aspect-square md:aspect-video lg:aspect-square w-full"
            >
              <div className="absolute inset-0 bg-blue-600/5 rounded-[3rem] -rotate-3 translate-x-4 translate-y-4" />
              <div className="relative h-full w-full overflow-hidden rounded-[3rem] border-8 border-white shadow-2xl shadow-zinc-200">
                <Image 
                  src={slides[current].image}
                  alt={slides[current].subtitle}
                  fill
                  className="object-cover"
                  priority
                
                />
              </div>
              
              {/* Floating "Live Data" Badge */}
              <motion.div 
                {...floatingVariant(0.5)}
                className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-2xl border border-zinc-50 hidden md:block"
              >
                <div className="flex items-center gap-4">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  <div className="text-left">
                    <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Server Status</div>
                    <div className="text-sm font-black text-zinc-900">99.9% Uptime</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Progress Navigation */}
        <div className="flex gap-4 mt-20 justify-center lg:justify-start">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className="group relative h-1 flex-1 max-w-[100px] bg-zinc-100 rounded-full overflow-hidden"
            >
              <motion.div 
                className={`absolute inset-0 ${current === idx ? 'bg-blue-600' : 'bg-transparent'}`}
                initial={false}
                animate={{ width: current === idx ? "100%" : "0%" }}
                transition={{ duration: 0.5 }}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}