"use client";
import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import {
  Search,
  ChevronDown,
  User,
  UserPlus,
  ShieldCheck,
  Zap,
  Globe,
} from "lucide-react";
import Image from "next/image";
import SolutionsSection from "@/components/Service";
import DomainCarousel from "@/components/Hero";
import Link from "next/link";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import TechMarquee from "@/components/Client";

export default function RhinoTechHome() {
  const marqueeRef = useRef(null);
  const mainContainer = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Smooth Fade-in for the whole page
      gsap.from(mainContainer.current, {
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
      });

      // 2. Infinite Logo Marquee Logic
      const marquee = marqueeRef.current;
      if (marquee) {
        gsap.to(marquee, {
          xPercent: -50,
          repeat: -1,
          duration: 25,
          ease: "linear",
        });
      }
    }, mainContainer);

    return () => ctx.revert();
  }, []);

  return (
    <main
      ref={mainContainer}
      className="min-h-screen bg-white text-zinc-900 font-sans selection:bg-blue-100 selection:text-blue-700"
    >
      {/* 1. NAVIGATION */}
      {/* <NavBar /> */}
      {/* 2. HERO SECTION */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden pt-20">
        {/* Subtle Tech Grid Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1.5px,transparent_1.5px)] [background-size:32px_32px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] opacity-40" />
        <DomainCarousel />
      </section>

      {/* 3. SOLUTIONS / SERVICES SECTION (Imported Component) */}
      <SolutionsSection />

      {/* 4. SOCIAL PROOF / MARQUEE SECTION */}
      <TechMarquee />

      <Footer />

     
    </main>
  );
}
