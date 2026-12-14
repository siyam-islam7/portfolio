"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

// A big soft green glow that trails the mouse across the page (hidden on phones).
export default function CursorGlow() {
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const smoothX = useSpring(x, { stiffness: 80, damping: 20 });
  const smoothY = useSpring(y, { stiffness: 80, damping: 20 });

  useEffect(() => {
    function move(e: MouseEvent) {
      x.set(e.clientX - 200);
      y.set(e.clientY - 200);
    }
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  return (
    <motion.div
      style={{ x: smoothX, y: smoothY }}
      className="pointer-events-none fixed top-0 left-0 -z-10 hidden size-[400px] rounded-full bg-leaf/15 blur-3xl md:block"
    />
  );
}