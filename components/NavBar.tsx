"use client";
import React, { useState, useEffect } from "react";
import { ChevronDown, User, Mail, Instagram, Twitter, Linkedin, Facebook } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function NavBar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="w-full sticky top-0 z-50 font-sans">
      {/* 1. TOP BAR - Collapses on scroll */}
      <div 
        className={`w-full px-6 md:px-12 flex justify-between items-center bg-[#09090b] text-zinc-300 transition-all duration-300 ease-in-out overflow-hidden ${
          isScrolled ? "h-0 opacity-0" : "h-9 opacity-100"
        }`}
      >
        <div className="flex items-center gap-4 text-[11px] font-medium tracking-wide">
          <a href="mailto:info@rhinotech.co.tz" className="flex items-center gap-2 hover:text-white transition-colors">
            <Mail size={12} />
            info@rhinotech.co.tz
          </a>
        </div>

        <div className="flex items-center gap-4 text-[11px] font-medium">
          <div className="flex gap-4 border-r border-zinc-800 pr-4 mr-1">
             <span className="opacity-60">Currency: <b className="text-white">TZ TSH</b></span>
          </div>
          <div className="flex gap-3">
            <Link href="#" className="hover:text-white transition-all"><Instagram size={14} /></Link>
            <Link href="#" className="hover:text-white transition-all"><Twitter size={14} /></Link>
            <Link href="#" className="hover:text-white transition-all"><Linkedin size={14} /></Link>
          </div>
        </div>
      </div>

      {/* 2. MAIN NAVIGATION */}
      <nav className={`flex justify-between items-center px-6 md:px-12 bg-white border-b border-zinc-100 transition-all duration-300 ${
        isScrolled ? "h-16" : "h-20"
      }`}>
        <div className="flex items-center gap-12">
          {/* Brand Logo */}
          <Link href="/" className="transition-all duration-300">
            <Image 
              src="/logo.png"
              alt="RhinoTech Logo" 
              width={isScrolled ? 110 : 130} 
              height={50}
              priority
              className="object-contain"
            />
          </Link>

          {/* Primary Navigation - Refined to match image */}
          <div className="hidden lg:flex gap-8 text-[14px] font-extralight text-zinc-700 capitalize">
            <Link href="/" className="hover:text-blue-600 transition-colors text-[14px] font-semibold">Home</Link>
            <Link href="/domains" className="hover:text-blue-600 transition-colors text-[14px] font-semibold">Domains</Link>
            <Link href="/services" className="flex items-center gap-1 hover:text-blue-600 text-[14px] font-semibold transition-colors">
              Hosting & Servers <ChevronDown size={14} className="mt-0.5 opacity-70" />
            </Link>
            <Link href="/products" className="hover:text-blue-600 transition-colors text-[14px] font-semibold">Products & Services</Link>
            <Link href="/contact" className="hover:text-blue-600 transition-colors text-[14px] font-semibold">Contact us</Link>
          </div>
        </div>
        
        {/* Right Side Actions */}
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-1.5 text-[14px] font-semibold text-zinc-700 hover:text-blue-600 transition-colors px-3 py-2">
            <User size={18} strokeWidth={1.5} /> Login
          </button>
          
          
        </div>
      </nav>
    </header>
  );
}