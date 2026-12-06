import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { Button } from "./Button";

const projects = [
  {
    title: "RealState CRM",
    short: "CRM",
    desc: "A premium, high-performance real estate CRM application built to track leads, follow-ups, inventory, and agent roles efficiently.",
    tags: ["Laravel", "PHP", "Blade", "MySQL", "Tailwind CSS"],
    live: "#",
    code: "https://github.com/Saurabh63-op/realstate-crm",
    visual: { background: "linear-gradient(135deg, #d9f0ee 0%, #bfe3e0 55%, #9fd2d0 100%)", color: "#0b4a4a" },
  },
  {
    title: "Upload Attendance System",
    short: "PHP",
    desc: "A specialized PHP backend tool designed to parse, validate, and upload bulk student/employee attendance data to MySQL database.",
    tags: ["PHP", "MySQL", "HTML5", "JavaScript"],
    live: "#",
    code: "https://github.com/Saurabh63-op/upload-attendance",
    visual: { background: "linear-gradient(135deg, #fde7d9 0%, #f9c9b0 55%, #f3a98a 100%)", color: "#6b2a10" },
  },
  {
    title: "Cinematic React Portfolio",
    short: "UI",
    desc: "A premium, brand-forward, fluid portfolio website showcasing developer skills with interactive motion and a fluid, responsive layout.",
    tags: ["React", "Motion", "Tailwind CSS", "Vite"],
    live: "https://github.com/Saurabh63-op",
    code: "https://github.com/Saurabh63-op",
    visual: { background: "linear-gradient(135deg, #1a1a1a 0%, #0b0b0b 100%)", color: "#ffffff" },
  },
];

// 3D tilt + a soft glare that follows the cursor (hover-capable devices only).
function ProjectCard({ p, i }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const px = useMotionValue(0.5); // 0..1 across the card
  const py = useMotionValue(0.5);
  const rotateY = useSpring(useTransform(px, [0, 1], [-7, 7]), { stiffness: 200, damping: 20 });
  const rotateX = useSpring(useTransform(py, [0, 1], [7, -7]), { stiffness: 200, damping: 20 });
  const glare = useTransform([px, py], ([x, y]) => `radial-gradient(420px circle at ${x * 100}% ${y * 100}%, rgba(255,255,255,0.35), transparent 45%)`);
  const glareOpacity = useMotionValue(0);

  const onMove = (e) => {
    if (reduce || !window.matchMedia("(hover: hover)").matches) return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
    glareOpacity.set(1);
  };
  const onLeave = () => { px.set(0.5); py.set(0.5); glareOpacity.set(0); };

  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group [perspective:1100px]"
    >
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={reduce ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="flex h-full flex-col rounded-2xl bg-card p-3 will-change-transform"
      >
        <a href={p.code} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} source code`} className="block">
          <div className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-xl" style={p.visual}>
            <span
              className="select-none font-display text-[clamp(4rem,9vw,7rem)] font-semibold leading-none tracking-tight opacity-90 transition-transform duration-700 group-hover:scale-110"
              style={reduce ? undefined : { transform: "translateZ(40px)" }}
            >
              {p.short}
            </span>
            {!reduce && (
              <motion.div aria-hidden style={{ background: glare, opacity: glareOpacity }} className="pointer-events-none absolute inset-0 transition-opacity duration-300" />
            )}
            <span className="absolute bottom-3 right-3 grid h-11 w-11 place-items-center rounded-full bg-white text-black opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <ArrowUpRight className="h-5 w-5" />
            </span>
          </div>
        </a>

        <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
          <h3 className="text-xl font-semibold tracking-tight">{p.title} -</h3>
          <p className="mt-1 text-sm text-muted-foreground">{p.tags.slice(0, 2).join(", ")}</p>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {p.tags.map((t) => (<span key={t} className="chip !bg-background">{t}</span>))}
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {p.live && p.live !== "#" && (
              <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn-outline !px-4 !py-2 !text-sm">
                Live <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {p.code && p.code !== "#" && (
              <a href={p.code} target="_blank" rel="noopener noreferrer" className="btn-outline !px-4 !py-2 !text-sm">
                <Github className="h-3.5 w-3.5" /> Code
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-[1280px] px-5 py-20 md:px-8 md:py-28">
      <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
        <div className="[&>div]:mb-0">
          <SectionHeading eyebrow="Projects" title="Projects that" muted="define my work">
            Selected builds that show my range across backend systems and polished frontends.
          </SectionHeading>
        </div>
        <Button href="https://github.com/Saurabh63-op" target="_blank" rel="noopener noreferrer">View all projects</Button>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (<ProjectCard key={p.title} p={p} i={i} />))}
      </div>
    </section>
  );
}
