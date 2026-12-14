"use client";

import { motion } from "motion/react";
import SectionTitle from "./SectionTitle";

// Edit these with the real events of your life: school, college, first code, projects...
const journey = [
  {
    period: "2026",
    title: "Started full-stack training",
    text: "Joined a 150-day full-stack web development course, beginning with HTML and CSS.",
  },
  {
    period: "2026",
    title: "Learned the modern stack",
    text: "React, Next.js, Express, MongoDB and PostgreSQL, one step at a time.",
  },
  {
    period: "2026",
    title: "Built an e-commerce project",
    text: "An online store built with Next.js and Tailwind CSS.",
  },
  {
    period: "Now",
    title: "Open for work",
    text: "Launching this portfolio and taking on client projects.",
  },
];

export default function Journey() {
  return (
    <section id="journey" className="bg-forest/30 py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle>My journey</SectionTitle>

        <ol className="relative mx-auto max-w-4xl">
          {/* The vertical line: on the left for phones, in the middle for big screens */}
          <div className="absolute top-0 left-4 h-full w-px bg-leaf/25 md:left-1/2" />

          {journey.map((item, i) => {
            const onLeft = i % 2 === 0;
            return (
              <motion.li
                key={item.title}
                className={`relative mb-14 pl-12 last:mb-0 md:w-1/2 md:pl-0 ${
                  onLeft ? "md:pr-14 md:text-right" : "md:ml-auto md:pl-14"
                }`}
                initial={{ opacity: 0, x: onLeft ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              >
                <span
                  className={`absolute top-2 left-4 size-3.5 -translate-x-1/2 rounded-full bg-leaf shadow-[0_0_18px] shadow-leaf ${
                    onLeft ? "md:right-0 md:left-auto md:translate-x-1/2" : "md:left-0"
                  }`}
                />
                <p className="font-semibold text-leaf">{item.period}</p>
                <h3 className="font-display mt-1 text-2xl font-bold">{item.title}</h3>
                <p className="mt-2 text-mist/70">{item.text}</p>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}