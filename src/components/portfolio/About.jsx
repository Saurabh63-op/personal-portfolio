import { motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { SectionHeading } from "./SectionHeading";
import { Button } from "./Button";
import { Briefcase, Rocket, Coffee } from "lucide-react";

function Counter({ to, suffix = "", value, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (typeof to !== "number" || !inView) return;
    const start = performance.now();
    const dur = 1400;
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
    <div ref={ref} className={className}>
      {value !== undefined ? value : `${n}${suffix}`}
    </div>
  );
}

// Same stats as before: one big headline stat plus one small supporting stat per card.
const results = [
  {
    title: "Experience",
    icon: Briefcase,
    tone: "bg-card",
    main: { value: "Fresher", label: "Experience" },
    sub: { value: "2021", label: "Started the journey" },
  },
  {
    title: "Shipped work",
    icon: Rocket,
    tone: "bg-accent text-white",
    main: { to: 3, suffix: "+", label: "Projects Shipped" },
    sub: { to: 4, label: "Core Repositories" },
  },
  {
    title: "Fuel",
    icon: Coffee,
    tone: "bg-black text-white dark:bg-[#2b2b2b] dark:ring-1 dark:ring-white/15",
    main: { to: 150, suffix: "+", label: "Cups of Coffee" },
    sub: { to: 96, suffix: "%", label: "Frontend Engineering" },
  },
];

const timeline = [
  { year: "2026", title: "Frontend Developer", company: "Freelance / Studio", desc: "Leading motion systems and design engineering for premium client web work." },
  { year: "2025", title: "Frontend Engineer", company: "SaaS Projects", desc: "Shipped 12+ React applications focused on cinematic UX and structural performance." },
  { year: "2024", title: "Backend Developer", company: "PHP & Laravel Projects", desc: "Built CRMs and data tools with Laravel, PHP and MySQL — authentication, role-based access, REST APIs and bulk data imports." },
  { year: "2022", title: "UI Developer", company: "Freelance", desc: "Crafted bespoke marketing sites for SaaS and creative businesses." },
  { year: "2021", title: "Started the journey", company: "Self-taught", desc: "Fell in love with the intersection of code, motion, and design." },
];

const bars = [
  { label: "Frontend Engineering (React & Tailwind)", v: 96 },
  { label: "PHP & Laravel Development", v: 88 },
  { label: "MySQL & Database Optimization", v: 75 },
];

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] },
});

// A line that fills with teal as you scroll, dots that light up when an entry reaches
// the middle of the screen, and entries that slide in with a drawn top border.
function TimelineItem({ t, reduce }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, margin: "-80px" });          // slide in
  const reached = useInView(ref, { once: true, margin: "-42% 0px -42% 0px" }); // dot lights up

  return (
    <motion.li
      ref={ref}
      initial={reduce ? false : { opacity: 0, x: 36 }}
      animate={seen || reduce ? { opacity: 1, x: 0 } : undefined}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="group/tl relative z-0 grid gap-1 py-6 sm:grid-cols-[5rem_1fr] sm:gap-6"
    >
      {/* top border that draws itself */}
      <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-border" />
      <motion.span
        aria-hidden
        className="absolute inset-x-0 top-0 h-px origin-left bg-accent"
        initial={reduce ? false : { scaleX: 0 }}
        animate={seen || reduce ? { scaleX: 1 } : undefined}
        transition={{ duration: 1, delay: 0.1, ease: "easeOut" }}
      />

      {/* soft highlight that sweeps in when the entry reaches the middle, and on hover */}
      <span
        aria-hidden
        className={`pointer-events-none absolute inset-y-1 -inset-x-3 -z-10 origin-left rounded-xl bg-accent-soft transition-all duration-700 ${
          reached ? "scale-x-100 opacity-60" : "scale-x-0 opacity-0"
        } group-hover/tl:scale-x-100 group-hover/tl:opacity-100`}
      />

      {/* dot on the vertical line, with a pulsing ring once reached */}
      {reached && !reduce && (
        <motion.span
          aria-hidden
          className="absolute -left-8 top-[1.95rem] h-3.5 w-3.5 rounded-full bg-accent"
          initial={{ scale: 1, opacity: 0.5 }}
          animate={{ scale: 3.2, opacity: 0 }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
        />
      )}
      <span
        aria-hidden
        className={`absolute -left-8 top-[1.95rem] h-3.5 w-3.5 rounded-full border-2 transition-all duration-500 ${
          reached ? "scale-110 border-accent bg-accent shadow-[0_0_0_6px_var(--accent-soft)]" : "border-border bg-background"
        }`}
      />

      <span className={`font-display text-lg font-medium transition-all duration-500 group-hover/tl:translate-x-1 ${reached ? "text-accent" : "text-muted-foreground"}`}>
        {t.year}
      </span>
      <div className="transition-transform duration-500 group-hover/tl:translate-x-1.5">
        <h4 className="text-xl font-medium">{t.title}</h4>
        <div className="text-sm font-medium text-muted-foreground">{t.company}</div>
        <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground">{t.desc}</p>
      </div>
    </motion.li>
  );
}

function Timeline() {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.6", "end 0.6"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.3 });
  const headTop = useTransform(fill, (v) => `${Math.min(1, Math.max(0, v)) * 100}%`);

  return (
    <div className="relative mt-8 pl-8">
      {/* track + scroll-driven fill */}
      <div aria-hidden className="absolute bottom-0 left-[6px] top-0 w-0.5 rounded-full bg-border" />
      <motion.div
        aria-hidden
        style={reduce ? { scaleY: 1 } : { scaleY: fill }}
        className="absolute bottom-0 left-[6px] top-0 w-0.5 origin-top rounded-full bg-accent"
      />
      {/* glowing head that travels down the line */}
      {!reduce && (
        <motion.span
          aria-hidden
          style={{ top: headTop }}
          className="absolute left-[7px] h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_14px_4px_var(--accent)]"
        />
      )}
      <ul ref={ref}>
        {timeline.map((t) => (<TimelineItem key={t.year} t={t} reduce={reduce} />))}
      </ul>
      <div className="border-t" />
    </div>
  );
}

export function About() {
  return (
    <>
      {/* results */}
      <section className="mx-auto max-w-[1280px] px-5 pt-20 md:px-8 md:pt-28">
        <SectionHeading
          title="Built with care,"
          muted="shipped with intent"
        >
          A quick look at where I am today — what I've shipped and what keeps me going.
        </SectionHeading>

        <div className="grid gap-5 md:grid-cols-3">
          {results.map((r, i) => (
            <motion.div
              key={r.title}
              {...fade(i * 0.08)}
              className={`group relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-2xl p-6 md:min-h-[340px] md:p-8 ${r.tone}`}
            >
              {/* soft decorative ring */}
              <span aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full border-[28px] border-current opacity-[0.06] transition-transform duration-700 group-hover:scale-125" />

              <div className="relative flex items-center justify-between">
                <h3 className="text-base font-medium opacity-70">{r.title}</h3>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[color-mix(in_srgb,currentColor_12%,transparent)]">
                  <r.icon className="h-5 w-5" />
                </span>
              </div>

              <div className="relative">
                <Counter
                  to={r.main.to}
                  suffix={r.main.suffix}
                  value={r.main.value}
                  className="font-display text-[clamp(3rem,6vw,4.5rem)] font-medium leading-none tracking-tight"
                />
                <div className="mt-2 text-base opacity-70">{r.main.label}</div>

                <div className="mt-6 flex items-baseline gap-3 border-t border-[color-mix(in_srgb,currentColor_18%,transparent)] pt-5">
                  <Counter
                    to={r.sub.to}
                    suffix={r.sub.suffix}
                    value={r.sub.value}
                    className="font-display text-2xl font-medium tracking-tight"
                  />
                  <span className="text-sm opacity-70">{r.sub.label}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* about */}
      <section id="about" className="mx-auto max-w-[1280px] px-5 py-20 md:px-8 md:py-28">
        <div className="flex flex-col items-center text-center">
          <motion.p {...fade()} className="max-w-3xl text-lg text-muted-foreground md:text-xl">
            I'm Saurabh, a frontend developer obsessed with the small details that make interfaces feel alive — the easing curve on a hover, the rhythm of a reveal, the weight of a button.
          </motion.p>
          <motion.h2 {...fade(0.05)} className="mt-6 max-w-4xl text-[clamp(1.8rem,4vw,3.25rem)] font-medium leading-[1.15]">
            I work at the intersection of React, motion design, and brand —{" "}
            <span className="text-muted-foreground">building sites that don't just inform, they perform.</span>
          </motion.h2>
          <motion.div {...fade(0.1)} className="mt-8">
            <Button href="#contact">Work with me</Button>
          </motion.div>
        </div>

        <div className="mt-20 grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div>
            <h3 className="text-2xl font-medium">Focus areas</h3>
            <div className="mt-8 space-y-7">
              {bars.map((s, i) => (
                <div key={s.label}>
                  <div className="mb-2 flex justify-between gap-4 text-sm font-medium">
                    <span>{s.label}</span>
                    <span className="text-muted-foreground">{s.v}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-muted">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${s.v}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: i * 0.15, ease: "easeOut" }}
                      className="h-full rounded-full bg-accent"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-medium">Timeline</h3>
            <Timeline />

          </div>
        </div>
      </section>
    </>
  );
}
