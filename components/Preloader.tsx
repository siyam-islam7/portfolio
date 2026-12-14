"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

// Full-screen loader: counts 0 to 100, then slides up and reveals the site.
export default function Preloader() {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (count < 100) {
      const timer = setTimeout(() => setCount(count + 1), 18);
      return () => clearTimeout(timer);
    }
    const timer = setTimeout(() => setDone(true), 300);
    return () => clearTimeout(timer);
  }, [count]);

  // No scrolling while the loader is on screen
  useEffect(() => {
    document.body.style.overflow = done ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [done]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <p className="font-display text-7xl font-extrabold text-leaf md:text-9xl">{count}%</p>
          <div className="mt-6 h-0.5 w-56 overflow-hidden rounded-full bg-forest">
            <div className="h-full bg-leaf" style={{ width: `${count}%` }} />
          </div>
          <p className="mt-4 text-mist/50">Siyam, portfolio</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}