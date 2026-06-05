import { motion } from "motion/react";
import { ArrowUpRight, Github } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const projects = [
  {
    title: "RealState CRM",
    desc: "A premium, high-performance real estate CRM application built to track leads, follow-ups, inventory, and agent roles efficiently.",
    tags: ["Laravel", "PHP", "Blade", "MySQL", "Tailwind CSS"],
    grad: "from-amber-500 via-orange-600 to-red-700",
    live: "#",
    code: "https://github.com/Saurabh63-op/realstate-crm",
  },
  {
    title: "Upload Attendance System",
    desc: "A specialized PHP backend tool designed to parse, validate, and upload bulk student/employee attendance data to MySQL database.",
    tags: ["PHP", "MySQL", "HTML/CSS", "JavaScript"],
    grad: "from-cyan-500 via-teal-600 to-emerald-700",
    live: "#",
    code: "https://github.com/Saurabh63-op/upload-attendance",
  },
  {
    title: "Cinematic React Portfolio",
    desc: "A premium, brand-forward, fluid portfolio website showcasing developer skills with glassmorphic cards and interactive particle networks.",
    tags: ["React", "Motion", "Tailwind CSS", "Vite"],
    grad: "from-violet-600 via-purple-600 to-pink-600",
    live: "https://github.com/Saurabh63-op",
    code: "https://github.com/Saurabh63-op",
  },
];

export function Projects() {
  return (
    <section id="projects" className="relative z-10 mx-auto max-w-7xl px-6 py-32">
      <SectionHeading index="03" subtitle="Work" title={<>Selected <span className="text-gradient">projects.</span></>} />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
            className="group relative overflow-hidden rounded-3xl border backdrop-blur transition-all duration-500 hover:-translate-y-1"
            style={{
              borderColor: "rgba(255,255,255,0.1)",
              background: "rgba(255,255,255,0.03)",
            }}
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <div className={`absolute inset-0 bg-gradient-to-br ${p.grad} transition-transform duration-700 group-hover:scale-110`} />
              <div className="absolute inset-0" style={{ background: "radial-gradient(circle at center, transparent 30%, oklch(0.13 0.03 280 / 70%))" }} />
              <div
                className="absolute inset-0 opacity-30 mix-blend-overlay"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(255,255,255,0.08) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.08) 1px,transparent 1px)",
                  backgroundSize: "32px 32px",
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center font-display text-7xl font-black text-white/90 mix-blend-overlay">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="absolute inset-0 flex items-end justify-between p-6 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: "linear-gradient(to top, oklch(0.13 0.03 280 / 95%), oklch(0.13 0.03 280 / 40%), transparent)" }}>
                <div className="flex gap-2">
                  {p.live && p.live !== "#" && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold backdrop-blur transition"
                      style={{ background: "rgba(255,255,255,0.95)", color: "oklch(0.13 0.03 280)" }}
                    >
                      Live <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                  {p.code && p.code !== "#" && (
                    <a
                      href={p.code}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold text-white backdrop-blur transition hover:bg-white/15"
                      style={{ borderColor: "rgba(255,255,255,0.3)", background: "rgba(255,255,255,0.05)" }}
                    >
                      <Github className="h-3 w-3" /> Code
                    </a>
                  )}
                </div>
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-2xl font-semibold transition-colors group-hover:text-gradient">{p.title}</h3>
                <ArrowUpRight className="h-5 w-5 shrink-0 transition-all group-hover:rotate-45" style={{ color: "var(--muted-foreground)" }} />
              </div>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>{p.desc}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider"
                    style={{ borderColor: "rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.05)", color: "var(--muted-foreground)" }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
