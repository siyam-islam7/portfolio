import SectionTitle from "./SectionTitle";
import Reveal from "./Reveal";
import Counter from "./Counter";

const stats = [
  { to: 8, suffix: "", label: "months of full-stack training" },
  { to: 10, suffix: "+", label: "technologies I work with" },
  { to: 1, suffix: "", label: "complete full-stack project" },
];

export default function About() {
  return (
    <section id="about" className="bg-forest/30 py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle>About me</SectionTitle>

        <div className="grid items-start gap-14 md:grid-cols-2">
          <div className="space-y-5 text-lg leading-relaxed text-mist/80">
            <Reveal>
              <p>
                I am Siyam, a full-stack web developer. I like turning an idea into a real website that works well on
                every screen.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p>
                I work with React and Next.js on the frontend, and Express with MongoDB or PostgreSQL on the backend. I
                care about clean code, simple design and pages that load fast.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <p>If you have a project in mind, I would be glad to hear about it.</p>
            </Reveal>
          </div>

          <div className="grid gap-4">
            {stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.15}>
                <div className="flex items-center gap-6 rounded-3xl border border-leaf/20 bg-ink/60 px-8 py-6">
                  <p className="font-display text-5xl font-extrabold text-leaf">
                    <Counter to={stat.to} suffix={stat.suffix} />
                  </p>
                  <p className="text-mist/70">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}