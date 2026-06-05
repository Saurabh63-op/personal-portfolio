import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { SectionHeading } from "./SectionHeading";

const skills = [
  { name: "React.js", level: 96, color: "from-cyan-400 to-blue-500", icon: "⚛" },
  { name: "JavaScript", level: 94, color: "from-yellow-300 to-amber-500", icon: "JS" },
  { name: "Tailwind CSS", level: 95, color: "from-sky-400 to-cyan-500", icon: "≋" },
  { name: "HTML5", level: 98, color: "from-orange-400 to-red-500", icon: "◆" },
  { name: "CSS3", level: 92, color: "from-blue-400 to-indigo-500", icon: "✱" },
  { name: "Git", level: 88, color: "from-orange-500 to-pink-500", icon: "⎇" },
  { name: "PHP", level: 72, color: "from-fuchsia-400 to-purple-500", icon: "🐘" },
  { name: "Laravel", level: 90, color: "from-pink-400 to-rose-500", icon: "🔴" },
];

const marquee = ["PHP", "LARAVEL", "MYSQL", "JAVASCRIPT", "TAILWIND", "BOOTSTRAP", "REACT.JS"];

function SkillCard({ s, i }) {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-50, 50], [10, -10]), { stiffness: 200, damping: 15 });
  const ry = useSpring(useTransform(mx, [-50, 50], [-10, 10]), { stiffness: 200, damping: 15 });

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    mx.set(e.clientX - r.left - r.width / 2);
    my.set(e.clientY - r.top - r.height / 2);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.06 }}
      onMouseMove={onMove}
      onMouseLeave={() => { mx.set(0); my.set(0); }}
      style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
      className="group relative overflow-hidden rounded-3xl border p-6 backdrop-blur transition-colors"
      {...{ style: { rotateX: rx, rotateY: ry, transformStyle: "preserve-3d", borderColor: "rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.03)" } }}
    >
      <div className={`pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br ${s.color} opacity-20 blur-3xl transition-opacity group-hover:opacity-40`} />
      <div className="relative" style={{ transform: "translateZ(40px)" }}>
        <div className={`mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${s.color} font-display text-2xl font-bold text-white shadow-lg`}>
          {s.icon}
        </div>
        <div className="flex items-baseline justify-between">
          <h3 className="font-display text-xl font-semibold">{s.name}</h3>
          <span className="font-mono text-xs" style={{ color: "var(--muted-foreground)" }}>{s.level}%</span>
        </div>
        <div className="mt-3 h-1 overflow-hidden rounded-full" style={{ background: "rgba(255,255,255,0.05)" }}>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${s.level}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: i * 0.06 + 0.2 }}
            className={`h-full rounded-full bg-gradient-to-r ${s.color}`}
          />
        </div>
      </div>
    </motion.div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="relative z-10 mx-auto max-w-7xl px-6 py-32">
      <SectionHeading index="02" subtitle="Stack" title={<>Tools <span className="text-gradient">in my hands.</span></>} />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((s, i) => <SkillCard key={s.name} s={s} i={i} />)}
      </div>

      <div
        className="relative mt-20 overflow-hidden border-y py-6"
        style={{
          borderColor: "rgba(255,255,255,0.1)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
          maskImage: "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
        }}
      >
        <div className="flex animate-marquee whitespace-nowrap font-display text-6xl font-bold md:text-8xl">
          {[...marquee, ...marquee].map((w, i) => (
            <span
              key={i}
              className="mx-8 flex items-center gap-8"
              style={{
                color: "transparent",
                WebkitTextStroke: "1px oklch(0.85 0.18 200 / 70%)",
              }}
            >
              {w} <span style={{ color: "var(--neon-pink)" }}>✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
