"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

type SectionWrapperProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "section" | "div";
  "aria-labelledby"?: string;
};

export function SectionWrapper({
  id,
  children,
  className = "",
  delay = 0,
  as = "section",
  "aria-labelledby": ariaLabelledBy,
}: SectionWrapperProps) {
  const shared = {
    id,
    "aria-labelledby": ariaLabelledBy,
    initial: "hidden" as const,
    whileInView: "show" as const,
    viewport: { once: true, margin: "-10% 0px" } as const,
    variants: {
      hidden: {},
      show: {
        transition: { staggerChildren: 0.08, delayChildren: delay },
      },
    },
    className,
  };

  if (as === "div") {
    return (
      <motion.div {...shared}>
        <motion.div variants={fadeUp}>{children}</motion.div>
      </motion.div>
    );
  }

  return (
    <motion.section {...shared}>
      <motion.div variants={fadeUp}>{children}</motion.div>
    </motion.section>
  );
}
