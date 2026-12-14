"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import Magnetic from "./Magnetic";

const roles = ["Full-Stack Developer", "Next.js Developer", "Backend Builder"];
const headline = "I build full-stack websites and web apps.".split(" ");

// Hero animations wait this many seconds so they start after the loader is gone
const START = 2.1;

export default function Hero() {
  // Change the role text every 2.5 seconds
  const [roleIndex, setRoleIndex] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setRoleIndex((i) => (i + 1) % roles.length), 2500);
    return () => clearInterval(timer);
  }, []);

  // The photo tilts in 3D toward the mouse
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-12, 12]));
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [12, -12]));

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <section id="home" className="relative isolate flex min-h-[90vh] items-center overflow-hidden pt-24">
      <div className="grid-bg absolute inset-0 -z-10" />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-6 py-16 md:grid-cols-2">
        <div>
          <motion.p
            className="inline-flex items-center gap-2 rounded-full border border-leaf/30 bg-forest/60 px-4 py-1.5 text-sm"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: START }}
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-leaf opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-leaf" />
            </span>
            Available for new projects
          </motion.p>

          <motion.p
            className="mt-6 text-lg text-mist/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: START + 0.1 }}
          >
            Hi, I am Siyam, a{" "}
            <AnimatePresence mode="wait">
              <motion.span
                key={roles[roleIndex]}
                className="text-shimmer inline-block font-semibold"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {roles[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </motion.p>

          {/* Each word slides up from behind a line */}
          <h1 className="font-display mt-4 text-5xl leading-[1.05] font-extrabold md:text-7xl">
            {headline.map((word, i) => (
              <span key={i} className="mr-3 inline-block overflow-hidden pb-2 align-bottom">
                <motion.span
                  className="inline-block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.7, delay: START + 0.15 + 0.08 * i, ease: "easeOut" }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: START + 1.1 }}
          >
            <p className="mt-6 max-w-md text-lg text-mist/70">
              From the page you see to the database behind it, I make sites that are fast, clean and easy to use.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Magnetic>
                <a
                  href="#contact"
                  className="block rounded-full bg-leaf px-8 py-3.5 font-semibold text-ink shadow-[0_0_30px] shadow-leaf/30 transition-colors hover:bg-mint"
                >
                  Hire me
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href="#skills"
                  className="block rounded-full border border-leaf/50 px-8 py-3.5 font-semibold transition-colors hover:bg-leaf/10"
                >
                  See my skills
                </a>
              </Magnetic>
            </div>
          </motion.div>
        </div>

        {/* Photo. Use a portrait photo and put it at public/me.jpg */}
        <motion.div
          className="relative mx-auto w-72 md:w-96"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: START + 0.2 }}
        >
          {/* Green light around the photo and on both sides of it */}
          <div className="glow absolute -inset-10 rounded-[3rem] bg-leaf/40 blur-3xl" />
          <div className="glow absolute top-1/2 -left-24 h-72 w-24 -translate-y-1/2 rounded-full bg-leaf/50 blur-2xl" />
          <div className="glow absolute top-1/2 -right-24 h-72 w-24 -translate-y-1/2 rounded-full bg-leaf/50 blur-2xl" />

          <motion.div
            onMouseMove={handleMove}
            onMouseLeave={handleLeave}
            style={{ rotateX, rotateY, transformPerspective: 900 }}
            className="relative"
          >
            <div className="spin-border rounded-[2rem] p-[3px]">
              <div className="float relative aspect-[4/5] overflow-hidden rounded-[calc(2rem-3px)] bg-forest">
                <Image src="/siyam.jpg" alt="Photo of Siyam" fill priority sizes="384px" className="object-cover" />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Little mouse that tells people to scroll */}
      <motion.div
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: START + 1.6 }}
      >
        <div className="flex h-10 w-6 justify-center rounded-full border border-leaf/50 pt-2">
          <motion.span
            className="h-2 w-1 rounded-full bg-leaf"
            animate={{ y: [0, 14, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}