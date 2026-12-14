"use client";

import { motion } from "motion/react";

// Title used by every section. The green line under it draws itself when it appears.
export default function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-14">
      <motion.h2
        className="font-display text-3xl font-bold md:text-5xl"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        {children}
      </motion.h2>
      <motion.span
        className="mt-5 block h-1 rounded-full bg-leaf"
        initial={{ width: 0 }}
        whileInView={{ width: 80 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
      />
    </div>
  );
}