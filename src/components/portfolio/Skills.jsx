import { motion } from "motion/react";
import { Layers, Server, Database, GitBranch } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { CountUp } from "./CountUp";

// Same eight skills and levels as before, grouped into feature cards.
const groups = [
  {
    icon: Layers,
    title: "Front-End Development",
    desc: "Building engaging and user-friendly web interfaces using modern frameworks and technologies with expertise.",
    skills: [
      { name: "React.js", level: 96 },
      { name: "JavaScript", level: 94 },
      { name: "Tailwind CSS", level: 95 },
      { name: "HTML5 / CSS3", level: 98 },
    ],
  },
  {
    icon: Server,
    title: "Back-End Development",
    desc: "Developing robust server-side logic and APIs to power dynamic and scalable web applications.",
    skills: [
      { name: "PHP Development", level: 82 },
      { name: "Laravel", level: 90 },
    ],
  },
  {
    icon: Database,
    title: "Database Management",
    desc: "Designing and managing databases to ensure secure and efficient data storage and retrieval.",
    skills: [{ name: "MySQL / SQL", level: 80 }],
  },
  {
    icon: GitBranch,
    title: "Version Control & Collaboration",
    desc: "Effectively managing code and collaborating on projects to ensure seamless teamwork.",
    skills: [{ name: "Git & GitHub", level: 88 }],
  },
];

export function Skills() {
  return (
    <section id="skills" className="bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-[1280px] px-5 md:px-8">
        <SectionHeading title="Skills that fuel" muted="my passion">
          The tools I reach for every day, and how comfortable I am with each.
        </SectionHeading>

        <div className="grid gap-5 md:grid-cols-2">
          {groups.map((g, i) => (
            <motion.div
              key={g.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl border bg-background p-6 dark:border-white/15 dark:bg-card md:p-8"
            >
              <span className="grid h-12 w-12 place-items-center rounded-full bg-accent-soft text-accent">
                <g.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-6 text-2xl font-medium">{g.title}</h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">{g.desc}</p>

              <div className="mt-6 space-y-4">
                {g.skills.map((s, j) => (
                  <div key={s.name}>
                    <div className="mb-1.5 flex justify-between text-sm font-medium">
                      <span>{s.name}</span>
                      <span className="text-muted-foreground"><CountUp to={s.level} suffix="%" /></span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${s.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.1, delay: 0.1 + j * 0.08, ease: "easeOut" }}
                        className="h-full rounded-full bg-accent"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
