"use client";

import { motion } from "motion/react";
import SectionTitle from "./SectionTitle";
import Counter from "./Counter";

// Change the numbers to match how comfortable you really feel with each skill
const skills = [
  { name: "HTML", level: 90 },
  { name: "CSS", level: 85 },
  { name: "Tailwind CSS", level: 90 },
  { name: "JavaScript", level: 85 },
  { name: "TypeScript", level: 75 },
  { name: "React", level: 80 },
  { name: "Next.js", level: 80 },
  { name: "Node.js and Express", level: 75 },
  { name: "MongoDB", level: 70 },
  { name: "PostgreSQL and Prisma", level: 70 },
];

// Names for the moving strips, repeated twice so the loop has no gap
const names = skills.map((skill) => skill.name);
const strip = [...names, ...names];

export default function Skills() {
  return (
    <section id="skills" className="py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle>Skills</SectionTitle>

        <div className="grid max-w-4xl gap-x-12 gap-y-6 md:grid-cols-2">
          {skills.map((skill, i) => (
            <div key={skill.name}>
              <div className="mb-2 flex justify-content-between text-sm font-medium text-mist/70">
                <span className="font-medium">{skill.name}</span>
                <span className="text-leaf">
                  <Counter to={skill.level} suffix="%" />
                </span>
              </div>
              {/* The bar fills up when it scrolls into view, like something loading */}
              <div className="h-2.5 overflow-hidden rounded-full bg-forest">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-leaf to-mint"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 1.6, delay: (i % 2) * 0.15, ease: "easeOut" }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Two strips of skill names moving in opposite directions */}
      <div className="mt-24 space-y-4 overflow-hidden border-y border-leaf/20 py-8">
        <motion.div
          className="flex w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
        >
          {strip.map((name, i) => (
            <span key={i} className="font-display px-8 text-5xl font-extrabold whitespace-nowrap text-mist/15">
              {name}
            </span>
          ))}
        </motion.div>
        <motion.div
          className="flex w-max"
          animate={{ x: ["-50%", "0%"] }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
        >
          {strip.map((name, i) => (
            <span
              key={i}
              className="font-display px-8 text-5xl font-extrabold whitespace-nowrap text-transparent [-webkit-text-stroke:1px_var(--color-leaf)]"
            >
              {name}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}