"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import SectionTitle from "./SectionTitle";

const training = [
  {
    title: "Frontend foundations",
    text: "HTML, CSS and Tailwind CSS. Built responsive pages that look right on phones and desktops.",
  },
  {
    title: "JavaScript and TypeScript",
    text: "Core language skills, async code, and typed code that is easier to keep clean.",
  },
  {
    title: "React and Redux",
    text: "Reusable components, hooks and shared state across a whole app.",
  },
  {
    title: "Next.js",
    text: "Routing, server and client components, and pages that are ready to deploy.",
  },
  {
    title: "Backend and databases",
    text: "APIs with Express, data in MongoDB and PostgreSQL, and queries with Prisma.",
  },
  {
    title: "Final project",
    text: "A complete full-stack app, built from the first screen to the database.",
  },
];

export default function Training() {
  // The bright line grows down the timeline as you scroll
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 60%"] });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="training" className="bg-forest/30 py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle>What I covered in 8 months of training</SectionTitle>

        <ol ref={listRef} className="relative max-w-2xl">
          <div className="absolute top-0 left-0 h-full w-0.5 bg-leaf/15" />
          <motion.div
            style={{ height: lineHeight }}
            className="absolute top-0 left-0 w-0.5 bg-leaf shadow-[0_0_12px] shadow-leaf"
          />

          {training.map((step) => (
            <motion.li
              key={step.title}
              className="relative pb-12 pl-10 last:pb-0"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <span className="absolute top-1.5 -left-[7px] size-4 rounded-full border-2 border-leaf bg-ink" />
              <h3 className="font-display text-2xl font-bold">{step.title}</h3>
              <p className="mt-2 text-mist/70">{step.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}