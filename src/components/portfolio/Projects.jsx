import { motion } from "motion/react";
import { ArrowUpRight, Github } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const projects = [
  {
    title: "RealState CRM",
    desc: "A premium, high-performance real estate CRM application built to track leads, follow-ups, inventory, and agent roles efficiently.",
    tags: ["Laravel", "PHP", "Blade", "MySQL", "Tailwind CSS"],
    themeColor: "rgba(229, 208, 179, 0.3)", // champagne highlight
    live: "#",
    code: "https://github.com/Saurabh63-op/realstate-crm",
  },
  {
    title: "Upload Attendance System",
    desc: "A specialized PHP backend tool designed to parse, validate, and upload bulk student/employee attendance data to MySQL database.",
    tags: ["PHP", "MySQL", "HTML5", "JavaScript"],
    themeColor: "rgba(191, 162, 131, 0.3)", // bronze highlight
    live: "#",
    code: "https://github.com/Saurabh63-op/upload-attendance",
  },
  {
    title: "Cinematic React Portfolio",
    desc: "A premium, brand-forward, fluid portfolio website showcasing developer skills with glassmorphic cards and interactive particle networks.",
    tags: ["React", "Motion", "Tailwind CSS", "Vite"],
    themeColor: "rgba(255, 255, 255, 0.15)", // neutral highlight
    live: "https://github.com/Saurabh63-op",
    code: "https://github.com/Saurabh63-op",
  },
];

export function Projects() {
  return (
    <section id="projects" className="relative z-10 mx-auto max-w-7xl px-6 py-32">
      <SectionHeading index="03" subtitle="Work" title={<>Selected <span className="text-gradient italic">projects.</span></>} />

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: (i % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="group relative overflow-hidden rounded-xl border backdrop-blur transition-all duration-300 hover:border-accent/20"
            style={{
              borderColor: "var(--border)",
              background: "var(--card)",
            }}
          >
            {/* Visual Header / Mockup Container */}
            <div className="relative aspect-[16/10] overflow-hidden border-b" style={{ borderColor: "var(--border)" }}>
              {/* Architecture Blueprint Grid inside card */}
              <div className="absolute inset-0 grid-lines-bg opacity-30" />
              
              {/* Soft decorative visual circle */}
              <div 
                className="absolute inset-0 m-auto h-32 w-32 rounded-full blur-2xl opacity-10 transition-opacity duration-500 group-hover:opacity-20"
                style={{ backgroundColor: p.themeColor }}
              />

              {/* Serif Project Index Overlay */}
              <div className="absolute left-6 top-6 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                [ project // 0{i + 1} ]
              </div>

              {/* Graphic Title */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-display text-4xl font-light text-foreground/45 group-hover:text-foreground/80 transition-colors duration-500 tracking-wide italic">
                  {p.title.split(" ")[0]}
                </span>
              </div>

              {/* Elegant floating link card reveal */}
              <div className="absolute inset-0 flex items-end justify-between p-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-background/90 backdrop-blur-[4px]">
                <div className="font-mono text-xs uppercase tracking-wider text-accent">// explore_project</div>
                <div className="flex gap-2">
                  {p.live && p.live !== "#" && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 px-4 py-1.5 text-xs font-mono uppercase tracking-wider rounded border border-accent bg-accent text-background transition hover:bg-transparent hover:text-accent"
                    >
                      Live <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {p.code && p.code !== "#" && (
                    <a
                      href={p.code}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 px-4 py-1.5 text-xs font-mono uppercase tracking-wider rounded border border-border hover:border-accent hover:text-accent transition text-foreground"
                    >
                      <Github className="h-3.5 w-3.5" /> Code
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Project Details Description */}
            <div className="p-6">
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-2xl font-light tracking-wide text-foreground group-hover:text-accent transition-colors duration-300">
                  {p.title}
                </h3>
                <ArrowUpRight className="h-4 w-4 shrink-0 transition-all group-hover:rotate-45 text-muted-foreground" />
              </div>
              
              <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
                {p.desc}
              </p>
              
              <div className="mt-5 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded px-2.5 py-1 font-mono text-[11px] md:text-xs uppercase tracking-wider border border-border bg-muted text-muted-foreground"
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
