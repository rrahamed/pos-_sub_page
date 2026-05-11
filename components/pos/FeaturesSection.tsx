"use client";

import { motion, type Variants } from "framer-motion";
import {
  BadgePercent,
  Barcode,
  Building2,
  CloudUpload,
  Gauge,
  Package,
  PieChart,
  Truck,
  UserCircle2,
  Users,
  WifiOff,
} from "lucide-react";
import { SectionWrapper } from "@/components/pos/SectionWrapper";

const card: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

const features = [
  {
    title: "Fast Billing",
    body: "Keyboard-first billing software flows for busy counters and peak-hour queues.",
    icon: Gauge,
  },
  {
    title: "Inventory Management",
    body: "Real-time stock with alerts, variants, and transfers across locations.",
    icon: Package,
  },
  {
    title: "Purchase Management",
    body: "GRN, supplier pricing history, and landed cost tracking in one place.",
    icon: Truck,
  },
  {
    title: "Barcode Integration",
    body: "Barcode POS checkout with label printing and shelf-ready templates.",
    icon: Barcode,
  },
  {
    title: "Customer Management",
    body: "Credit limits, loyalty notes, and purchase history for better service.",
    icon: UserCircle2,
  },
  {
    title: "Supplier Management",
    body: "Payables, statements, and negotiated price lists per supplier.",
    icon: Building2,
  },
  {
    title: "Profit Reports",
    body: "Margin by category, fast vs slow movers, and branch comparisons.",
    icon: PieChart,
  },
  {
    title: "Multi-Branch",
    body: "Central catalog with branch-level pricing and inter-store transfers.",
    icon: Building2,
  },
  {
    title: "Cloud Backup",
    body: "Cloud-based POS snapshots so your data survives device failure.",
    icon: CloudUpload,
  },
  {
    title: "Employee Roles",
    body: "Role-based permissions for cashiers, supervisors, and owners.",
    icon: Users,
  },
  {
    title: "Discount & Promotions",
    body: "Bundles, happy hours, and stackable rules without slowing checkout.",
    icon: BadgePercent,
  },
  {
    title: "Offline Mode",
    body: "Offline POS software that queues sales and syncs safely later.",
    icon: WifiOff,
  },
] as const;

export function FeaturesSection() {
  return (
    <SectionWrapper
      id="features"
      className="mx-auto max-w-7xl px-4 py-20 sm:px-6"
      aria-labelledby="features-heading"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-pod-accent">
          Platform
        </p>
        <h2
          id="features-heading"
          className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl"
        >
          Everything you expect from retail management software
        </h2>
        <p className="mt-4 text-slate-400">
          From restaurant billing system speed to pharmacy POS software compliance
          workflows—one cohesive inventory management system for modern teams.
        </p>
      </div>
      <motion.ul
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-8%" }}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.06 } },
        }}
        className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {features.map(({ title, body, icon: Icon }) => (
          <motion.li
            key={title}
            variants={card}
            className="group glass-card rounded-2xl p-5 transition-all duration-300 hover:border-pod-primary/40 hover:bg-white/[0.05] hover:-translate-y-1 hover:shadow-2xl hover:shadow-pod-primary/10"
          >
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-pod-primary/40 to-pod-secondary/30 text-white ring-1 ring-white/10 transition group-hover:scale-110 group-hover:rotate-3 group-hover:shadow-[0_0_20px_rgba(99,102,241,0.5)]">
                <Icon className="h-5 w-5 transition-transform group-hover:scale-110" aria-hidden />
              </span>
              <div>
                <h3 className="text-lg font-semibold text-white group-hover:text-pod-accent transition-colors">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400 group-hover:text-slate-300 transition-colors">{body}</p>
              </div>
            </div>
          </motion.li>
        ))}
      </motion.ul>
    </SectionWrapper>
  );
}
