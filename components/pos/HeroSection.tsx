"use client";

import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import Link from "next/link";
import { useRef } from "react";
import {
  Barcode,
  Cloud,
  Cpu,
  Users,
  Wallet,
  Wifi,
  Sparkles,
  MousePointer2,
  ArrowRight,
} from "lucide-react";
import { POSSystemMockup } from "@/components/pos/POSSystemMockup";

const WHATSAPP = "https://wa.me/94771234567";

const badges = [
  { label: "Online & Offline", icon: Wifi },
  { label: "Barcode Support", icon: Barcode },
  { label: "Inventory Tracking", icon: Cpu },
  { label: "Cloud Backup", icon: Cloud },
  { label: "Multi-User", icon: Users },
  { label: "GST/VAT Ready", icon: Wallet },
] as const;

function DecorativeCircles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.15, 0.1],
        }}
        transition={{ duration: 15, repeat: Infinity }}
        className="absolute top-[-10%] left-[-10%] w-[50%] aspect-square rounded-full bg-pod-primary/20 blur-[120px]" 
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.3, 1],
          opacity: [0.05, 0.1, 0.05],
        }}
        transition={{ duration: 18, repeat: Infinity, delay: 2 }}
        className="absolute top-[10%] right-[-10%] w-[45%] aspect-square rounded-full bg-pod-accent/20 blur-[150px]" 
      />
    </div>
  );
}

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  return (
    <header
      ref={ref}
      className="relative min-h-screen flex flex-col justify-center pt-32 pb-20 overflow-hidden"
    >
      <DecorativeCircles />
      
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 mesh-bg opacity-30"
        style={{ y, opacity }}
      />
      
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div className="text-left">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-pod-accent/20 bg-pod-accent/5 px-4 py-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-pod-accent mb-8"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Point Of Dev · Next Gen POS
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl font-black leading-[1.1] tracking-tight text-white sm:text-6xl lg:text-[5rem]"
          >
            Smart POS for <br />
            <span className="text-gradient-pod">Modern Retail.</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-8 text-lg text-slate-400 max-w-xl leading-relaxed font-medium"
          >
            Stop fighting with slow, outdated systems. Experience the fastest billing, 
            smartest inventory, and cleanest automation built specifically for Sri Lanka.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center w-full"
          >
            <Link
              href="#lead"
              className="group relative inline-flex items-center justify-center overflow-hidden rounded-[24px] bg-gradient-to-r from-pod-primary to-pod-secondary px-8 py-4 text-center text-base font-black text-white shadow-[0_20px_50px_-15px_rgba(109,40,217,0.5)] transition hover:scale-105 active:scale-95"
            >
              <span className="relative z-10 flex items-center gap-2">
                Start Free Trial
                <ArrowRight className="h-5 w-5" />
              </span>
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
            </Link>
            <Link
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-[24px] border border-white/15 bg-white/5 px-8 py-4 text-base font-black text-white backdrop-blur-3xl transition hover:bg-white/10 hover:border-white/20 active:scale-95"
            >
              Request Demo
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-12 flex flex-wrap gap-x-8 gap-y-4"
          >
             <div className="flex flex-col">
                <span className="text-3xl font-black text-white">100+</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Outlets</span>
             </div>
             <div className="h-10 w-px bg-white/10" />
             <div className="flex flex-col">
                <span className="text-3xl font-black text-white">99.9%</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Uptime</span>
             </div>
             <div className="h-10 w-px bg-white/10" />
             <div className="flex flex-col">
                <span className="text-3xl font-black text-white">24/7</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Support</span>
             </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 40, rotateY: -10 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          className="relative perspective-2000"
        >
           {/* Decorative platform glow */}
           <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[100%] h-40 bg-pod-primary/20 blur-[100px] pointer-events-none rounded-full" />
           
           <div className="relative z-10 transition-transform">
              <POSSystemMockup />
           </div>
           
           {/* Floating elements - positioned further away to avoid overlap */}
           <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-20 top-1/3 hidden 2xl:block z-20"
           >
              <div className="glass-card p-4 rounded-2xl flex items-center gap-3 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                 <div className="h-10 w-10 rounded-full bg-emerald-500/20 flex items-center justify-center">
                    <Wifi className="h-5 w-5 text-emerald-400" />
                 </div>
                 <div className="text-left">
                    <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Status</p>
                    <p className="text-xs font-bold text-white">Cloud Syncing...</p>
                 </div>
              </div>
           </motion.div>

           <motion.div 
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -right-20 bottom-1/3 hidden 2xl:block z-20"
           >
              <div className="glass-card p-4 rounded-2xl flex items-center gap-3 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                 <div className="h-10 w-10 rounded-full bg-pod-accent/20 flex items-center justify-center">
                    <Barcode className="h-5 w-5 text-pod-accent" />
                 </div>
                 <div className="text-left">
                    <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Hardware</p>
                    <p className="text-xs font-bold text-white">Scanner Active</p>
                 </div>
              </div>
           </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 mt-20"
      >
        <div className="rounded-[32px] border border-white/5 bg-white/[0.01] p-8 backdrop-blur-2xl">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
            {badges.map(({ label, icon: Icon }) => (
              <div key={label} className="flex flex-col items-center gap-3 group">
                <div className="h-12 w-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/5 group-hover:border-pod-accent/40 group-hover:bg-pod-accent/10 transition-all duration-300">
                  <Icon className="h-5 w-5 text-slate-500 group-hover:text-pod-accent transition-colors" />
                </div>
                <span className="text-[9px] font-bold uppercase tracking-widest text-slate-500 group-hover:text-slate-300 transition-colors text-center">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </header>
  );
}
