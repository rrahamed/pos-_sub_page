"use client";

import { motion, type Variants } from "framer-motion";
import {
  Cpu,
  Hammer,
  Pill,
  Shirt,
  ShoppingBag,
  Store,
  UtensilsCrossed,
  Warehouse,
} from "lucide-react";
import { SectionWrapper } from "@/components/pos/SectionWrapper";

const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

const industries = [
  {
    title: "Retail Stores",
    body: "Fast SKU lookup, returns, and cashier accountability.",
    icon: Store,
  },
  {
    title: "Supermarkets",
    body: "Weigh-scale integration patterns and high-SKU performance.",
    icon: ShoppingBag,
  },
  {
    title: "Restaurants",
    body: "Table-wise billing, split checks, and kitchen-friendly flows.",
    icon: UtensilsCrossed,
  },
  {
    title: "Pharmacies",
    body: "Batch-aware inventory with expiry alerts for regulated stock.",
    icon: Pill,
  },
  {
    title: "Hardware Shops",
    body: "Units of measure, bundles, and contractor-friendly invoices.",
    icon: Hammer,
  },
  {
    title: "Wholesale Traders",
    body: "Volume pricing, credit notes, and route-wise dispatch lists.",
    icon: Warehouse,
  },
  {
    title: "Fashion Stores",
    body: "Size and color matrices with season-wise merchandising views.",
    icon: Shirt,
  },
  {
    title: "Electronics Shops",
    body: "Serial tracking, warranties, and IMEI-aware stock cards.",
    icon: Cpu,
  },
] as const;

export function IndustriesSection() {
  return (
    <SectionWrapper
      id="industries"
      className="mx-auto max-w-7xl px-4 py-20 sm:px-6"
      aria-labelledby="industries-heading"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-pod-accent">
            Industries
          </p>
          <h2
            id="industries-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            Built for how Sri Lankan businesses actually operate
          </h2>
          <p className="mt-4 text-slate-400">
            Whether you run a compact outlet or a multi-branch chain, our POS
            software in Sri Lanka adapts to your workflows—not the other way
            around.
          </p>
        </div>
      </div>
      <motion.ul
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-8%" }}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.05 } },
        }}
        className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {industries.map(({ title, body, icon: Icon }) => (
          <motion.li
            key={title}
            variants={item}
            className="group relative glass-card flex flex-col rounded-[24px] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-pod-secondary/50 hover:bg-white/[0.04] overflow-hidden"
          >
            <div className="absolute -right-4 -top-4 h-24 w-24 bg-pod-secondary/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="h-12 w-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-pod-secondary/50 group-hover:bg-pod-secondary/10 transition-all">
              <Icon className="h-6 w-6 text-pod-secondary group-hover:scale-110 transition-transform" aria-hidden />
            </div>
            <h3 className="mt-6 text-xl font-bold text-white group-hover:text-pod-accent transition-colors">{title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 group-hover:text-slate-300 transition-colors">{body}</p>
          </motion.li>
        ))}
      </motion.ul>
    </SectionWrapper>
  );
}
