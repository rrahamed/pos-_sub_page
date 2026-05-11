"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Monitor, Printer, Scan, Laptop, Smartphone, Cpu, CreditCard, Layers } from "lucide-react";
import { SectionWrapper } from "@/components/pos/SectionWrapper";

const hardwareItems = [
  {
    title: "POS Terminals",
    description: "Industrial-grade touch terminals with dual-screen options for customer display.",
    icon: Monitor,
    color: "from-indigo-600/30 to-pod-primary/20",
    glowColor: "rgba(99,102,241,0.35)",
    tags: ["IP54 Rated", "Dual Core", "SSD"],
    image: "/hardware-terminal.png",
  },
  {
    title: "Thermal Printers",
    description: "High-speed 80mm printers with auto-cutter and kitchen-bell support.",
    icon: Printer,
    color: "from-cyan-600/30 to-blue-500/20",
    glowColor: "rgba(34,211,238,0.35)",
    tags: ["USB/LAN", "250mm/s", "80mm"],
    image: "/hardware-printer.png",
  },
  {
    title: "Barcode Scanners",
    description: "Omni-directional 2D scanners for fast-paced retail and pharmacy environments.",
    icon: Scan,
    color: "from-purple-600/30 to-pod-accent/20",
    glowColor: "rgba(168,85,247,0.35)",
    tags: ["1D/2D", "Wireless", "Stand Included"],
    image: "/hardware-scanner.png",
  },
  {
    title: "Handheld Devices",
    description: "Mobile POS devices for table-side ordering and queue-busting.",
    icon: Smartphone,
    color: "from-violet-600/30 to-purple-500/20",
    glowColor: "rgba(139,92,246,0.35)",
    tags: ["Android", "Battery", "4G/WiFi"],
    image: "/hardware-handheld.png",
  },
];

export function HardwareSection() {
  return (
    <SectionWrapper
      id="hardware"
      className="mx-auto max-w-7xl px-4 py-24 sm:px-6"
      aria-labelledby="hardware-heading"
    >
      <div className="flex flex-col items-center text-center mb-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-pod-accent/30 bg-pod-accent/10 text-pod-accent text-xs font-bold uppercase tracking-widest mb-4"
        >
          <Layers className="h-3 w-3" />
          Certified Hardware
        </motion.div>
        <motion.h2
          id="hardware-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl font-black tracking-tight text-white sm:text-5xl"
        >
          Rock-Solid Hardware for{" "}
          <span className="text-gradient-pod">Real-World POS</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-4 max-w-2xl text-slate-400 text-lg leading-relaxed"
        >
          We don't just provide software. We supply and support the most reliable POS
          hardware in Sri Lanka, tested for 24/7 operations.
        </motion.p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {hardwareItems.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            whileHover={{ y: -10, transition: { duration: 0.25 } }}
            className="group relative glass-card flex flex-col rounded-3xl overflow-hidden border border-white/5 hover:border-white/20 transition-all duration-300"
          >
            {/* Product Image Area */}
            <div
              className={`relative h-52 w-full overflow-hidden bg-gradient-to-br ${item.color}`}
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"
                style={{
                  background: `radial-gradient(circle at 50% 60%, ${item.glowColor} 0%, transparent 65%)`,
                }}
              />

              {/* Image with zoom on hover */}
              <motion.div
                className="absolute inset-0"
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                <Image
                  src={item.image}
                  alt={`${item.title} product photo`}
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </motion.div>

              {/* Bottom fade-to-card */}
              <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[rgba(3,7,18,0.85)] to-transparent z-20 pointer-events-none" />
            </div>

            {/* Text Content */}
            <div className="p-6 flex flex-col flex-1">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-pod-accent/50 group-hover:bg-pod-accent/10 transition-all duration-300 shrink-0">
                  <item.icon className="h-5 w-5 text-white group-hover:text-pod-accent transition-colors" />
                </div>
                <h3 className="text-base font-bold text-white group-hover:text-pod-accent transition-colors leading-snug">
                  {item.title}
                </h3>
              </div>

              <p className="text-sm text-slate-400 leading-relaxed flex-1">
                {item.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] font-bold text-slate-300 uppercase tracking-wider group-hover:border-pod-accent/25 group-hover:text-pod-accent/80 transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Feature highlight strip */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="mt-16 grid gap-8 lg:grid-cols-3 p-8 rounded-3xl border border-white/5 bg-white/[0.01]"
      >
        <div className="flex gap-4 items-start">
          <div className="h-10 w-10 shrink-0 rounded-full bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
            <CreditCard className="h-5 w-5 text-emerald-400" />
          </div>
          <div>
            <h4 className="font-semibold text-white">Payment Ready</h4>
            <p className="mt-1 text-sm text-slate-400">
              Integration with local bank terminals and card readers available.
            </p>
          </div>
        </div>
        <div className="flex gap-4 items-start">
          <div className="h-10 w-10 shrink-0 rounded-full bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
            <Cpu className="h-5 w-5 text-blue-400" />
          </div>
          <div>
            <h4 className="font-semibold text-white">Tested Stability</h4>
            <p className="mt-1 text-sm text-slate-400">
              Low-latency drivers ensure your receipt prints instantly every time.
            </p>
          </div>
        </div>
        <div className="flex gap-4 items-start">
          <div className="h-10 w-10 shrink-0 rounded-full bg-amber-500/10 flex items-center justify-center border border-amber-500/20">
            <Laptop className="h-5 w-5 text-amber-400" />
          </div>
          <div>
            <h4 className="font-semibold text-white">Remote Setup</h4>
            <p className="mt-1 text-sm text-slate-400">
              Our engineers assist with remote hardware configuration island-wide.
            </p>
          </div>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
