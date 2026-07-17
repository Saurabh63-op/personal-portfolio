import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { SectionHeading } from "./SectionHeading";

const skills = [
  { name: "React.js", level: 96, code: "RE" },
  { name: "JavaScript", level: 94, code: "JS" },
  { name: "Tailwind CSS", level: 95, code: "TW" },
  { name: "HTML5 / CSS3", level: 98, code: "FE" },
  { name: "PHP Development", level: 82, code: "PH" },
  { name: "Laravel", level: 90, code: "LA" },
  { name: "MySQL / SQL", level: 80, code: "DB" },
  { name: "Git & GitHub", level: 88, code: "GT" },
];

const marquee = ["PHP", "LARAVEL", "MYSQL", "JAVASCRIPT", "TAILWIND", "REACT.JS", "API INTEGRATIONS"];

function SkillCard({ s, i }) {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-50, 50], [6, -6]), { stiffness: 250, damping: 20 });
  const ry = useSpring(useTransform(mx, [-50, 50], [-6, 6]), { stiffness: 250, damping: 20 });

  const onMove = (e) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set(e.clientX - r.left - r.width / 2);
    my.set(e.clientY - r.top - r.height / 2);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.05 }}
      onMouseMove={onMove}
      onMouseLeave={() => { mx.set(0); my.set(0); }}
      style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
      className="group relative overflow-hidden rounded-xl border p-6 backdrop-blur transition-all duration-300 hover:border-accent/30"
      {...{ style: { rotateX: rx, rotateY: ry, transformStyle: "preserve-3d", borderColor: "var(--border)", background: "var(--card)" } }}
    >
      <div className="relative" style={{ transform: "translateZ(30px)" }}>
        <div className="mb-4 flex items-center justify-between">
          <div className="font-mono text-xs font-semibold px-2.5 py-1 rounded border border-border bg-muted" style={{ color: "var(--accent)" }}>
            {s.code}
          </div>
          <span className="font-mono text-[10px]" style={{ color: "var(--muted-foreground)" }}>{s.level}%</span>
        </div>
        
        <h3 className="font-sans text-sm font-medium tracking-tight text-foreground">{s.name}</h3>
        
        <div className="mt-4 h-[2px] overflow-hidden rounded-full bg-muted">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${s.level}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: i * 0.05 + 0.1 }}
            className="h-full rounded-full"
            style={{ backgroundColor: "var(--accent)" }}
          />
        </div>
      </div>
    </motion.div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="relative z-10 mx-auto max-w-7xl px-6 py-32">
      <SectionHeading index="02" subtitle="Stack" title={<>Tools <span className="text-gradient italic">in my hands.</span></>} />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((s, i) => <SkillCard key={s.name} s={s} i={i} />)}
      </div>

      <div
        className="relative mt-24 overflow-hidden border-y py-8"
        style={{
          borderColor: "rgba(255,255,255,0.06)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
          maskImage: "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
        }}
      >
        <div className="flex animate-marquee whitespace-nowrap font-display text-5xl font-light md:text-7xl">
          {[...marquee, ...marquee].map((w, i) => (
            <span
              key={i}
              className="mx-12 flex items-center gap-10"
              style={{
                color: "transparent",
                WebkitTextStroke: "1px var(--accent)",
              }}
            >
              <span className="italic">{w}</span>
              <span style={{ color: "var(--accent-secondary)", fontSize: "0.6em" }}>✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

