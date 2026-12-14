import SectionTitle from "./SectionTitle";
import Reveal from "./Reveal";
import SpotlightCard from "./SpotlightCard";

const abilities = [
  {
    title: "Interfaces",
    text: "Responsive, accessible pages built with React, Next.js and Tailwind CSS.",
  },
  {
    title: "APIs",
    text: "Routes and servers with Express and Next.js that the frontend can rely on.",
  },
  {
    title: "Databases",
    text: "Data models and queries with MongoDB, PostgreSQL and Prisma.",
  },
  {
    title: "Whole projects",
    text: "I can take an idea from the first sketch to a working site that people can use.",
  },
];

export default function FullStack() {
  return (
    <section id="fullstack" className="mx-auto max-w-6xl px-6 py-28">
      <SectionTitle>What I can do as a full-stack developer</SectionTitle>
      <div className="grid gap-6 md:grid-cols-2">
        {abilities.map((item, i) => (
          <Reveal key={item.title} delay={(i % 2) * 0.15}>
            <SpotlightCard>
              <h3 className="font-display text-2xl font-bold">{item.title}</h3>
              <p className="mt-3 text-mist/70">{item.text}</p>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}