"use client";
import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, MessageSquare, Clock } from "lucide-react";

export default function ContactPage() {
  return (
    <section className="relative min-h-screen bg-white py-24 px-6 md:px-12 overflow-hidden">
      {/* 1. BACKGROUND AMBIANCE */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div 
          animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-50/50 blur-[120px] rounded-full"
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          
          {/* LEFT SIDE: CONTENT & INFO */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
              <span className="text-[10px] font-bold text-blue-700 uppercase tracking-[0.2em]">Contact Us</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-black text-zinc-950 mb-8 tracking-tighter leading-[0.9]"
            >
              Let’s build <br />
              <span className="text-zinc-400">something great.</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-zinc-500 text-xl font-medium leading-relaxed max-w-md mb-12"
            >
              Have a complex software project or need high-scale hosting? Our team in Dar es Salaam is ready to help.
            </motion.p>

            {/* CONTACT CARDS */}
            <div className="space-y-8">
              <div className="flex gap-6 items-start group">
                <div className="w-12 h-12 rounded-2xl bg-zinc-950 flex items-center justify-center text-white shrink-0 shadow-lg">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-widest text-zinc-400 mb-1">Email Us</h4>
                  <p className="text-lg font-bold text-zinc-950 group-hover:text-blue-600 transition-colors">info@rhinotech.co.tz</p>
                </div>
              </div>

              <div className="flex gap-6 items-start group">
                <div className="w-12 h-12 rounded-2xl bg-zinc-950 flex items-center justify-center text-white shrink-0 shadow-lg">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-widest text-zinc-400 mb-1">Call Us</h4>
                  <p className="text-lg font-bold text-zinc-950">+255 7XX XXX XXX</p>
                </div>
              </div>

              <div className="flex gap-6 items-start group">
                <div className="w-12 h-12 rounded-2xl bg-zinc-950 flex items-center justify-center text-white shrink-0 shadow-lg">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-widest text-zinc-400 mb-1">Our HQ</h4>
                  <p className="text-lg font-bold text-zinc-950">Posta Mpya, Dar es Salaam</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: THE FORM */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-white p-8 md:p-12 rounded-[3rem] border border-zinc-100 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.05)] relative"
          >
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 ml-1">Your Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe" 
                    className="w-full px-6 py-4 rounded-2xl bg-zinc-50 border border-zinc-100 focus:border-blue-500 focus:bg-white outline-none transition-all font-medium"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 ml-1">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="john@company.com" 
                    className="w-full px-6 py-4 rounded-2xl bg-zinc-50 border border-zinc-100 focus:border-blue-500 focus:bg-white outline-none transition-all font-medium"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 ml-1">Subject</label>
                <select className="w-full px-6 py-4 rounded-2xl bg-zinc-50 border border-zinc-100 focus:border-blue-500 focus:bg-white outline-none transition-all font-medium appearance-none">
                  <option>Software Development</option>
                  <option>Web Hosting & Servers</option>
                  <option>Digital Marketing</option>
                  <option>Other Inquiry</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 ml-1">Message</label>
                <textarea 
                  rows={4} 
                  placeholder="Tell us about your project..." 
                  className="w-full px-6 py-4 rounded-2xl bg-zinc-50 border border-zinc-100 focus:border-blue-500 focus:bg-white outline-none transition-all font-medium resize-none"
                />
              </div>

              <button className="w-full py-5 bg-zinc-950 text-white rounded-2xl font-bold uppercase tracking-widest hover:bg-blue-600 transition-all flex items-center justify-center gap-3 active:scale-[0.98] shadow-xl shadow-blue-500/10">
                Send Message <Send size={18} />
              </button>
            </form>

            <div className="mt-8 pt-8 border-t border-zinc-50 flex items-center justify-center gap-6 text-zinc-400">
               <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest">
                  <Clock size={14} /> Response time: ~2 Hours
               </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}