import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { SectionHeading } from "./SectionHeading";
import { Briefcase, Code2, Coffee, Rocket } from "lucide-react";

function Counter({ to, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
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
    <div ref={ref} className="font-display text-5xl font-bold text-gradient md:text-6xl">
      {n}{suffix}
    </div>
  );
}

const stats = [
  { icon: Briefcase, label: "Years Crafting", to: 5, suffix: "+" },
  { icon: Rocket, label: "Projects Shipped", to: 48 },
  { icon: Code2, label: "Components Built", to: 320 },
  { icon: Coffee, label: "Coffees Brewed", to: 999, suffix: "+" },
];

const timeline = [
  { year: "2026", title: "Frontend Developer", company: "", desc: "Leading motion systems and design engineering for premium client work." },
  { year: "2025", title: "Frontend Engineer", company: "", desc: "Shipped 12+ React applications focused on cinematic UX and performance." },
  { year: "2022", title: "UI Developer", company: "Freelance", desc: "Crafted bespoke marketing sites for SaaS and creative studios." },
  { year: "2021", title: "Started the journey", company: "Self-taught", desc: "Fell in love with the intersection of code, motion and design." },
];

export function About() {
  return (
    <section id="about" className="relative z-10 mx-auto max-w-7xl px-6 py-32">
      <SectionHeading index="01" subtitle="About" title={<>A developer who <span className="text-gradient-accent">designs in motion.</span></>} />

      <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="glass relative overflow-hidden rounded-3xl p-8 md:p-12"
        >
          <div
            className="absolute -right-20 -top-20 h-60 w-60 rounded-full blur-3xl"
            style={{ background: "oklch(0.65 0.25 295 / 20%)" }}
          />
          <div className="relative">
            <p className="font-mono text-xs uppercase tracking-widest" style={{ color: "var(--neon-cyan)" }}>// the_story</p>
            <p className="mt-6 text-lg leading-relaxed md:text-xl" style={{ color: "oklch(0.98 0.01 280 / 90%)" }}>
              I'm <span className="text-gradient font-semibold">Saurabh</span>, a frontend developer obsessed with the small details that make interfaces feel alive — the easing curve on a hover, the rhythm of a reveal, the weight of a button under your cursor.
            </p>
            <p className="mt-5 leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
              I work at the intersection of <span style={{ color: "var(--neon-cyan)" }}>React</span>,{" "}
              <span style={{ color: "var(--neon-pink)" }}>motion design</span>, and{" "}
              <span style={{ color: "var(--foreground)" }}>brand</span>, building sites that don't just inform — they perform.
            </p>

            <div className="mt-10 space-y-5">
              {[
                { label: "Frontend Engineering", v: 96 },
                { label: "PHP & MySQL", v: 72 },
                { label: "PHP Laravel , Backend", v: 68 },
              ].map((s, i) => (
                <div key={s.label}>
                  <div className="mb-2 flex justify-between font-mono text-xs uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>
                    <span>{s.label}</span><span>{s.v}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full" style={{ background: "rgba(255,255,255,0.05)" }}>
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${s.v}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.4, delay: i * 0.15, ease: "easeOut" }}
                      className="h-full rounded-full"
                      style={{
                        background: "linear-gradient(to right, var(--neon-cyan), var(--neon-purple), var(--neon-pink))",
                        boxShadow: "0 0 12px oklch(0.74 0.21 340 / 70%)",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="rounded-2xl border p-5"
                  style={{ borderColor: "rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.02)" }}
                >
                  <s.icon className="mb-3 h-5 w-5" style={{ color: "var(--neon-cyan)" }} />
                  <Counter to={s.to} suffix={s.suffix} />
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-widest" style={{ color: "var(--muted-foreground)" }}>
                    {s.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="relative">
          <div
            className="absolute bottom-0 left-6 top-0 w-px"
            style={{ background: "linear-gradient(to bottom, var(--neon-cyan), var(--neon-purple), transparent)" }}
          />
          <p className="mb-8 font-mono text-xs uppercase tracking-widest" style={{ color: "var(--neon-pink)" }}>
            // the_timeline
          </p>
          <div className="space-y-8">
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
                  className="absolute left-3 top-2 h-6 w-6 rounded-full border-2"
                  style={{
                    borderColor: "var(--neon-cyan)",
                    background: "var(--background)",
                    boxShadow: "0 0 15px oklch(0.85 0.18 200 / 70%)",
                  }}
                />
                <div className="font-mono text-xs" style={{ color: "var(--neon-cyan)" }}>{t.year}</div>
                <h3 className="mt-1 font-display text-2xl font-semibold">{t.title}</h3>
                <div className="mt-1 text-sm" style={{ color: "var(--neon-pink)" }}>{t.company}</div>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>{t.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
