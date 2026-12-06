import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const services = [
  {
    title: "Web Development",
    desc: "Full-stack-ready frontends built with React, modern tooling, and a strong attention to detail.",
    items: ["React + Vite", "API integration", "Performance audits"],
  },
  {
    title: "Backend Development",
    desc: "Robust server-side logic and APIs built with PHP and Laravel, backed by well-designed MySQL databases.",
    items: ["PHP & Laravel", "REST APIs", "MySQL design"],
  },
  {
    title: "Frontend Engineering",
    desc: "Pixel-perfect interfaces with reusable component systems and design-token driven theming.",
    items: ["Component libraries", "Design systems", "Accessibility"],
  },
  {
    title: "Responsive Websites",
    desc: "Beautiful sites that feel native on every device — from foldables to ultrawide displays.",
    items: ["Mobile-first", "Touch interactions", "Fluid layouts"],
  },
  {
    title: "UI / UX Design",
    desc: "From low-fi wireframes to high-fidelity prototypes — design that informs the build.",
    items: ["Figma to code", "Motion design", "Brand systems"],
  },
];

// Each card sticks to the top as you scroll; the next one slides over it while the
// one underneath shrinks slightly (stacking-cards effect).
function ServiceCard({ s, i, total, progress, reduce }) {
  const targetScale = 1 - (total - 1 - i) * 0.045;
  const scale = useTransform(progress, [i / total, 1], [1, targetScale]);
  const dim = useTransform(progress, [i / total, 1], [0, i === total - 1 ? 0 : 0.25]);

  return (
    <li className="sticky mb-6 last:mb-0 md:mb-10" style={{ top: `calc(5.5rem + ${i * 14}px)` }}>
      <motion.div
        style={reduce ? undefined : { scale, transformOrigin: "50% 0%" }}
        className="group relative overflow-hidden rounded-3xl border bg-background shadow-sm dark:border-white/15 dark:bg-[#1f1f1f]"
      >
        <div className="grid min-h-[17rem] gap-5 p-6 md:min-h-[20rem] md:grid-cols-[1.2fr_1fr_auto] md:items-center md:gap-10 md:p-10">
          <h3 className="font-display text-[clamp(1.9rem,4.2vw,3.4rem)] font-medium leading-[1.05] transition-colors group-hover:text-accent">
            <span className="mr-3 align-top text-base font-medium text-muted-foreground md:text-lg">0{i + 1}</span>
            {s.title}
          </h3>
          <div>
            <p className="max-w-md text-muted-foreground">{s.desc}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {s.items.map((it) => (<li key={it} className="chip dark:bg-[#303030]">{it}</li>))}
            </ul>
          </div>
          <a
            href="#contact"
            aria-label={`Talk about ${s.title}`}
            className="hidden h-14 w-14 place-items-center rounded-full border transition-all group-hover:border-accent group-hover:bg-accent group-hover:text-white md:grid"
          >
            <ArrowUpRight className="h-5 w-5" />
          </a>
        </div>

        {/* darkens as later cards cover this one */}
        {!reduce && (
          <motion.div aria-hidden style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-black" />
        )}
      </motion.div>
    </li>
  );
}

export function Services() {
  const reduce = useReducedMotion();
  const listRef = useRef(null);
  // 0 when the first card reaches its sticky spot, 1 when the last one has landed
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 0.25", "end 0.85"] });

  return (
    <section id="services" className="bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-[1280px] px-5 md:px-8">
        <SectionHeading title="What I deliver" muted="for modern brands">
          Ways I can help bring your product or idea to life.
        </SectionHeading>

        <ul ref={listRef}>
          {services.map((s, i) => (
            <ServiceCard key={s.title} s={s} i={i} total={services.length} progress={scrollYProgress} reduce={reduce} />
          ))}
        </ul>
      </div>
    </section>
  );
}
