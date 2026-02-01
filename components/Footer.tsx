"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, Phone, MapPin, Instagram, Twitter, Linkedin, Facebook } from "lucide-react";

export default function Footer() {
  return (
    // Changed bg-[#09090b] to bg-zinc-950 for a slightly lighter, softer dark
    <footer className="bg-zinc-950 text-zinc-400 pt-20 pb-10 px-6 md:px-12 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Brand info */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <Image 
                src="/logo.png" 
                alt="RhinoTech Logo" 
                width={120} 
                height={40} 
                className="brightness-0 invert opacity-80 hover:opacity-100 transition-opacity"
              />
            </Link>
            <p className="text-sm leading-relaxed max-w-xs text-zinc-500">
              Empowering Tanzania&apos;s digital landscape with high-performance hosting, custom software, and strategic digital marketing.
            </p>
            <div className="flex gap-3">
              {[Instagram, Twitter, Linkedin, Facebook].map((Icon, idx) => (
                <Link 
                  key={idx} 
                  href="#" 
                  className="w-9 h-9 rounded-lg bg-zinc-900 flex items-center justify-center border border-zinc-800 hover:border-blue-600 hover:text-blue-500 transition-all"
                >
                  <Icon size={16} />
                </Link>
              ))}
            </div>
          </div>

          {/* Column 2: Services */}
          <div>
            <h4 className="text-zinc-100 font-semibold mb-6 text-sm uppercase tracking-widest">Services</h4>
            <ul className="space-y-4 text-sm font-medium">
              {["Shared Hosting", "VPS Servers", "Custom Software", "SEO & Marketing", "UI/UX Design"].map((item) => (
                <li key={item}>
                  <Link href="#" className="hover:text-zinc-100 transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h4 className="text-zinc-100 font-semibold mb-6 text-sm uppercase tracking-widest">Support</h4>
            <ul className="space-y-4 text-sm font-medium">
              {["Knowledge Base", "Contact Support", "SLA Guarantee", "Privacy Policy", "Terms of Service"].map((item) => (
                <li key={item}>
                  <Link href="#" className="hover:text-zinc-100 transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact info */}
          <div className="space-y-6">
            <h4 className="text-zinc-100 font-semibold mb-6 text-sm uppercase tracking-widest">Get in Touch</h4>
            <div className="space-y-4 text-sm font-medium">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-zinc-500 shrink-0" />
                <span className="text-zinc-500">Dar es Salaam, Tanzania<br />Posta Mpya, City Center</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-zinc-500 shrink-0" />
                <span className="text-zinc-500">+255 7XX XXX XXX</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-zinc-500 shrink-0" />
                <span className="text-zinc-500">info@rhinotech.co.tz</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-zinc-900/50 flex flex-col md:flex-row justify-between items-center gap-6 text-[11px] font-medium uppercase tracking-widest text-zinc-600">
          <p>
            &copy; {new Date().getFullYear()} RhinoTech Web Solutions.
          </p>
          
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline">Secure Payments:</span>
            <div className="flex gap-2">
              {["M-PESA", "VISA", "MASTERCARD"].map((pay) => (
                <div key={pay} className="bg-zinc-900 border border-zinc-800 px-2.5 py-1 rounded text-[9px] text-zinc-400 font-bold">
                  {pay}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}