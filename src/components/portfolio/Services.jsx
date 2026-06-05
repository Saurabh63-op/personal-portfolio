import { motion } from "motion/react";
import { Code2, Layout, Smartphone, Palette } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const services = [
  {
    icon: Code2,
    title: "Web Development",
    desc: "Full-stack-ready frontends built with React, modern tooling, and a strong attention to detail.",
    items: ["React + Vite", "API integration", "Performance audits"],
  },
  {
    icon: Layout,
    title: "Frontend Engineering",
    desc: "Pixel-perfect interfaces with reusable component systems and design-token driven theming.",
    items: ["Component libraries", "Design systems", "Accessibility"],
  },
  {
    icon: Smartphone,
    title: "Responsive Websites",
    desc: "Beautiful sites that feel native on every device — from foldables to ultrawide displays.",
    items: ["Mobile-first", "Touch interactions", "Fluid layouts"],
  },
  {
    icon: Palette,
    title: "UI / UX Design",
    desc: "From low-fi wireframes to high-fidelity prototypes — design that informs the build.",
    items: ["Figma to code", "Motion design", "Brand systems"],
  },
];

export function Services() {
  return (
    <section id="services" className="relative z-10 mx-auto max-w-7xl px-6 py-32">
      <SectionHeading index="04" subtitle="Services" title={<>What I <span className="text-gradient-accent">deliver.</span></>} />

      <div className="grid gap-5 md:grid-cols-2">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group relative overflow-hidden rounded-3xl border p-8 backdrop-blur transition-all duration-500 hover:-translate-y-1 md:p-10"
            style={{ borderColor: "rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.03)" }}
          >
            <div
              className="absolute -right-20 -top-20 h-60 w-60 rounded-full blur-3xl transition-all duration-700"
              style={{ background: "oklch(0.74 0.21 340 / 0%)" }}
            />
            <div className="absolute right-6 top-6 font-display text-7xl font-black" style={{ color: "rgba(255,255,255,0.04)" }}>
              0{i + 1}
            </div>
            <div className="relative">
              <div
                className="grid h-14 w-14 place-items-center rounded-2xl border transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110"
                style={{
                  borderColor: "rgba(255,255,255,0.1)",
                  background: "linear-gradient(135deg, oklch(0.65 0.25 295 / 30%), oklch(0.74 0.21 340 / 30%))",
                  color: "var(--neon-cyan)",
                }}
              >
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-6 font-display text-3xl font-semibold">{s.title}</h3>
              <p className="mt-3 leading-relaxed" style={{ color: "var(--muted-foreground)" }}>{s.desc}</p>
              <ul className="mt-6 space-y-2">
                {s.items.map((it) => (
                  <li key={it} className="flex items-center gap-3 font-mono text-xs uppercase tracking-wider" style={{ color: "oklch(0.98 0.01 280 / 70%)" }}>
                    <span className="h-1 w-1 rounded-full glow-cyan" style={{ background: "var(--neon-cyan)" }} /> {it}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
