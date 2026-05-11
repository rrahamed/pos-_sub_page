"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Package, 
  Users, 
  Settings, 
  Search, 
  Plus, 
  Trash2, 
  CreditCard, 
  CheckCircle2 
} from "lucide-react";

const products = [
  { id: 1, name: "Fresh Milk 1L", price: 450, qty: 2 },
  { id: 2, name: "Organic Eggs (12)", price: 680, qty: 1 },
  { id: 3, name: "Ceylon Tea 500g", price: 1250, qty: 1 },
];

export function POSSystemMockup() {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % 4);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full aspect-[16/10] bg-[#030712] rounded-[32px] border-[8px] border-slate-900 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.8),0_0_50px_rgba(99,102,241,0.15)] overflow-hidden ring-1 ring-white/10">
      {/* OS Bar */}
      <div className="h-10 bg-slate-900/80 backdrop-blur-md flex items-center justify-between px-6 border-b border-white/5 relative z-20">
        <div className="flex gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
        </div>
        <div className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em]">
          Point Of Dev POS <span className="text-pod-accent/60">v4.0.2</span>
        </div>
        <div className="text-[9px] font-bold text-slate-500">
          12:45 PM · MON
        </div>
      </div>

      <div className="flex h-[calc(100%-40px)] relative z-10">
        {/* Sidebar */}
        <div className="w-16 bg-slate-900/50 border-r border-white/5 flex flex-col items-center py-6 gap-6">
          <div className="p-2 rounded-xl bg-pod-accent/10 border border-pod-accent/20">
            <LayoutDashboard className="h-5 w-5 text-pod-accent" />
          </div>
          <ShoppingCart className="h-5 w-5 text-slate-600 hover:text-slate-400 transition-colors" />
          <Package className="h-5 w-5 text-slate-600 hover:text-slate-400 transition-colors" />
          <Users className="h-5 w-5 text-slate-600 hover:text-slate-400 transition-colors" />
          <div className="mt-auto pb-2">
            <Settings className="h-5 w-5 text-slate-600" />
          </div>
        </div>

        {/* Main Interface */}
        <div className="flex-1 bg-[#030712] flex overflow-hidden">
          {/* Left: Product Selection */}
          <div className="flex-1 p-5 flex flex-col min-w-0">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex-1 h-11 bg-white/5 rounded-xl border border-white/10 flex items-center px-4 gap-3">
                <Search className="h-4 w-4 text-slate-500 shrink-0" />
                <span className="text-xs text-slate-500 truncate font-medium">Search products...</span>
              </div>
              <div className="h-11 w-11 bg-gradient-to-br from-pod-primary to-pod-secondary rounded-xl flex items-center justify-center shadow-lg shadow-pod-primary/20 shrink-0">
                <Plus className="h-5 w-5 text-white" />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <motion.div 
                  key={i}
                  animate={currentStep === 1 && i === 1 ? { scale: 1.05, borderColor: "rgba(34, 211, 238, 0.5)", backgroundColor: "rgba(255,255,255,0.08)" } : { scale: 1 }}
                  className="aspect-square bg-white/[0.03] rounded-2xl border border-white/5 p-3 flex flex-col justify-between transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-white/5" />
                  <div>
                    <div className="h-1.5 w-12 bg-white/10 rounded mb-2" />
                    <div className="h-2.5 w-8 bg-pod-accent/30 rounded" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Cart */}
          <div className="w-72 bg-slate-900/30 border-l border-white/5 flex flex-col shrink-0">
            <div className="p-5 border-b border-white/5">
              <h3 className="text-sm font-bold text-white tracking-tight">Current Order</h3>
              <p className="text-[10px] text-slate-500 font-medium">#INV-2024-082</p>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {products.map((p, i) => (
                <motion.div 
                  key={p.id}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start justify-between"
                >
                  <div className="min-w-0 pr-2">
                    <p className="text-[11px] font-bold text-white truncate">{p.name}</p>
                    <p className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">{p.qty} UNIT</p>
                  </div>
                  <p className="text-[11px] font-black text-pod-accent shrink-0">LKR {p.price}</p>
                </motion.div>
              ))}
            </div>

            <div className="p-5 bg-slate-900/80 backdrop-blur-md border-t border-white/10">
              <div className="space-y-2 mb-4">
                <div className="flex justify-between">
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Subtotal</span>
                  <span className="text-[11px] font-bold text-white">LKR 2,830.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Discount</span>
                  <span className="text-[11px] font-bold text-emerald-400">- LKR 0.00</span>
                </div>
              </div>
              
              <div className="pt-4 border-t border-white/5 mb-5 flex items-end justify-between">
                <div>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">Total Amount</p>
                  <p className="text-xl font-black text-white leading-none tracking-tight">LKR 2,830.00</p>
                </div>
              </div>

              <motion.button 
                animate={currentStep === 2 ? { scale: 1.02, filter: "brightness(1.1)" } : { scale: 1 }}
                className="w-full h-12 bg-gradient-to-r from-pod-primary to-pod-secondary rounded-xl font-black text-white text-xs shadow-lg shadow-pod-primary/30 flex items-center justify-center gap-2 tracking-widest uppercase"
              >
                <CreditCard className="h-4 w-4" />
                Process Payment
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* Success Overlay */}
      <AnimatePresence>
        {currentStep === 3 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 bg-slate-950/95 backdrop-blur-2xl flex flex-col items-center justify-center text-center p-10"
          >
            <motion.div
              initial={{ scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", damping: 15 }}
              className="w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30 mb-6"
            >
              <CheckCircle2 className="h-10 w-10 text-emerald-500" />
            </motion.div>
            <h4 className="text-3xl font-black text-white mb-2 tracking-tight">Order Complete</h4>
            <p className="text-slate-400 text-sm mb-8 font-medium">Generating digital receipt...</p>
            <div className="w-40 h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/5">
               <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 3 }}
                className="h-full bg-emerald-500" 
               />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
