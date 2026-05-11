"use client";

import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";

type AnimatedCounterProps = {
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  label: string;
};

function formatValue(n: number, decimals: number) {
  if (decimals > 0) return n.toFixed(decimals);
  return Math.round(n).toLocaleString("en-LK");
}

export function AnimatedCounter({
  value,
  suffix = "",
  prefix = "",
  decimals = 0,
  label,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, {
    damping: 26,
    stiffness: 120,
    mass: 0.8,
  });
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    const unsub = spring.on("change", (v) => {
      setDisplay(formatValue(v, decimals));
    });
    return () => unsub();
  }, [spring, decimals]);

  useEffect(() => {
    if (inView) {
      motionValue.set(0);
      motionValue.set(value);
    }
  }, [inView, motionValue, value]);

  return (
    <div ref={ref} className="glass-card rounded-2xl px-5 py-4 text-center">
      <p className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
        <span className="text-gradient-pod">
          {prefix}
          {display}
          {suffix}
        </span>
      </p>
      <p className="mt-1 text-sm text-slate-400">{label}</p>
    </div>
  );
}
