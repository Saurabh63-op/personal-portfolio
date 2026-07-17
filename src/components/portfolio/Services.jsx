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
      <SectionHeading index="04" subtitle="Services" title={<>What I <span className="text-gradient-accent italic">deliver.</span></>} />

      <div className="grid border border-white/5 divide-y md:divide-y-0 md:grid-cols-2 lg:grid-cols-4 divide-white/5" style={{ background: "rgba(255,255,255,0.01)" }}>
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.6 }}
            className="group relative flex flex-col justify-between p-8 transition-colors duration-300 hover:bg-white/[0.02]"
          >
            <div>
              {/* Header: Service Index & Icon */}
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] text-muted-foreground">[ 0{i + 1} ]</span>
                <s.icon className="h-4 w-4 text-muted-foreground group-hover:text-accent transition-colors duration-300" />
              </div>

              {/* Title */}
              <h3 className="mt-8 font-display text-2xl font-light text-foreground group-hover:text-accent transition-colors duration-300">
                {s.title}
              </h3>

              {/* Description */}
              <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                {s.desc}
              </p>
            </div>

            {/* Capability items */}
            <ul className="mt-8 space-y-2 border-t pt-6" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
              {s.items.map((it) => (
                <li key={it} className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-wider text-muted-foreground/80">
                  <span className="h-[1px] w-2 bg-accent/60" /> {it}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

