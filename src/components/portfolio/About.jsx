import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { SectionHeading } from "./SectionHeading";
import { Briefcase, Code2, Coffee, Rocket } from "lucide-react";

function Counter({ to, suffix = "", value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (typeof to !== "number") return;
    if (!inView) return;
    const start = performance.now();
    const dur = 1600;
    let raf = 0;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / dur);
      setN(Math.floor(p * to));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return (
    <div ref={ref} className="font-display text-3xl font-light text-foreground sm:text-4xl md:text-5xl">
      {value !== undefined ? value : `${n}${suffix}`}
    </div>
  );
}

const stats = [
  { icon: Briefcase, label: "Experience", value: "Fresher" },
  { icon: Rocket, label: "Projects Shipped", to: 3, suffix: "+" },
  { icon: Code2, label: "Core Repositories", to: 4 },
  { icon: Coffee, label: "Cups of Coffee", to: 150, suffix: "+" },
];

const timeline = [
  { year: "2026", title: "Frontend Developer", company: "Freelance / Studio", desc: "Leading motion systems and design engineering for premium client web work." },
  { year: "2025", title: "Frontend Engineer", company: "SaaS Projects", desc: "Shipped 12+ React applications focused on cinematic UX and structural performance." },
  { year: "2022", title: "UI Developer", company: "Freelance", desc: "Crafted bespoke marketing sites for SaaS and creative businesses." },
  { year: "2021", title: "Started the journey", company: "Self-taught", desc: "Fell in love with the intersection of code, motion, and design." },
];

export function About() {
  return (
    <section id="about" className="relative z-10 mx-auto max-w-7xl px-6 py-32">
      <SectionHeading index="01" subtitle="About" title={<>A developer who <span className="text-gradient-accent italic">designs in motion.</span></>} />

      <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="glass-card relative overflow-hidden rounded-2xl p-8 md:p-12"
        >
          <div
            className="absolute -right-20 -top-20 h-60 w-60 rounded-full blur-3xl"
            style={{ background: "oklch(0.84 0.08 85 / 4%)" }}
          />
          <div className="relative">
            <p className="font-mono text-xs uppercase tracking-widest" style={{ color: "var(--accent)" }}>// the_story</p>
            <p className="mt-6 font-display text-2xl font-light leading-relaxed md:text-3xl" style={{ color: "var(--foreground)" }}>
              I'm <span className="text-gradient font-normal">Saurabh</span>, a frontend developer obsessed with the small details that make interfaces feel alive — the easing curve on a hover, the rhythm of a reveal, the weight of a button.
            </p>
            <p className="mt-5 leading-relaxed text-sm md:text-base" style={{ color: "var(--muted-foreground)" }}>
              I work at the intersection of <span style={{ color: "var(--accent)" }}>React</span>,{" "}
              <span style={{ color: "var(--accent-secondary)" }}>motion design</span>, and{" "}
              <span className="text-foreground">brand</span>, building sites that don't just inform — they perform.
            </p>

            <div className="mt-10 space-y-5">
              {[
                { label: "Frontend Engineering (React & Tailwind)", v: 96 },
                { label: "PHP & Laravel Development", v: 88 },
                { label: "MySQL & Database Optimization", v: 75 },
              ].map((s, i) => (
                <div key={s.label}>
                  <div className="mb-2 flex justify-between font-mono text-xs uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>
                    <span>{s.label}</span><span>{s.v}%</span>
                  </div>
                  <div className="h-[2px] overflow-hidden rounded-full" style={{ background: "rgba(255,255,255,0.05)" }}>
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${s.v}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.4, delay: i * 0.15, ease: "easeOut" }}
                      className="h-full rounded-full"
                      style={{
                        background: "var(--accent)",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 grid grid-cols-2 gap-4">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="rounded-xl border p-5 transition-all duration-300 hover:border-accent/20"
                  style={{ borderColor: "var(--border)", background: "var(--card)" }}
                >
                  <s.icon className="mb-3 h-4 w-4" style={{ color: "var(--accent-secondary)" }} />
                  <Counter to={s.to} suffix={s.suffix} value={s.value} />
                  <div className="mt-2 font-mono text-[11px] md:text-xs uppercase tracking-widest" style={{ color: "var(--muted-foreground)" }}>
                    {s.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="relative">
          <div
            className="absolute bottom-0 left-6 top-0 w-[1px]"
            style={{ background: "linear-gradient(to bottom, var(--accent), var(--border) 60%, transparent)" }}
          />
          <p className="mb-8 font-mono text-xs uppercase tracking-widest pl-16" style={{ color: "var(--accent-secondary)" }}>
            // the_timeline
          </p>
          <div className="space-y-10">
            {timeline.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="relative pl-16"
              >
                <span
                  className="absolute left-6 top-1.5 h-3.5 w-3.5 rounded-full border border-accent bg-background"
                  style={{
                    transform: "translateX(-50%)",
                  }}
                />
                <div className="font-mono text-xs tracking-wider font-medium" style={{ color: "var(--accent)" }}>{t.year}</div>
                <h3 className="mt-1 font-display text-xl font-normal text-foreground">{t.title}</h3>
                <div className="mt-0.5 font-mono text-xs uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>{t.company}</div>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>{t.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

