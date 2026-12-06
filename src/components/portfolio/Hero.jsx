import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Github, Linkedin, Twitter } from "lucide-react";
import { Button } from "./Button";

const socials = [
  { Icon: Github, label: "GitHub", href: "https://github.com/Saurabh63-op" },
  { Icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/saurabh-kumar-a14643229?utm_source=share_via&utm_content=profile&utm_medium=member_android" },
  { Icon: Twitter, label: "Twitter", href: "#" },
];

const ticker = ["PHP", "Laravel", "MySQL", "JavaScript", "Tailwind CSS", "React.js", "API integrations"];
const headline = ["Crafting", "cinematic", "web", "experiences"];

// The loader covers the first ~1s, so hero motion starts after it.
const START = 1.0;

export function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const orbA = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const orbB = useTransform(scrollYProgress, [0, 1], [0, -120]);

  const rise = (delay) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: START + delay, duration: 0.7, ease: [0.16, 1, 0.3, 1] },
        };

  return (
    <>
    {/* the hero itself fills exactly one screen */}
    <section ref={ref} id="home" className="relative flex min-h-[min(100svh,60rem)] flex-col overflow-hidden bg-[#04120f] pb-8 pt-28 md:pt-32">
      {/* looping background video (a still poster when reduced motion is on) */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {reduce ? (
          <img src="/hero-poster.jpg" alt="" className="h-full w-full object-cover" />
        ) : (
          <video
            className="h-full w-full object-cover"
            src="/hero-video.mp4"
            poster="/hero-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />
        )}
        {/* dark veil keeps the light text readable in both themes */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/65" />
      </div>

      {/* drifting glow orbs (parallax on scroll + slow float) */}
      <motion.div aria-hidden style={{ y: orbA }} className="pointer-events-none absolute -left-24 top-20 h-72 w-72 md:h-96 md:w-96">
        <motion.div
          className="h-full w-full rounded-full bg-[#2bb3a3]/35 blur-3xl"
          animate={reduce ? undefined : { x: [0, 70, 0], y: [0, 50, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
      <motion.div aria-hidden style={{ y: orbB }} className="pointer-events-none absolute -right-24 top-40 h-72 w-72 md:h-[26rem] md:w-[26rem]">
        <motion.div
          className="h-full w-full rounded-full bg-[#126e6e]/30 blur-3xl"
          animate={reduce ? undefined : { x: [0, -60, 0], y: [0, -40, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      <div className="relative mx-auto flex w-full max-w-[1280px] flex-1 flex-col px-5 md:px-8">
        <div className="hero-dark my-auto flex flex-col items-start gap-5 py-6 text-foreground md:items-center md:gap-6 md:text-center">
          <motion.div {...rise(0)} className="inline-flex max-w-full items-center gap-2 rounded-full bg-white/10 py-1.5 pl-1.5 pr-4 ring-1 ring-white/25 backdrop-blur-md sm:gap-3 sm:pr-5">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-accent text-xs font-semibold text-white">SK</span>
            <span className="flex items-center gap-2 whitespace-nowrap text-[11px] font-medium uppercase tracking-wide sm:text-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
              </span>
              Freelance available — Q3 2026
            </span>
          </motion.div>

          {/* word-by-word masked reveal */}
          <h1 className="max-w-4xl text-[clamp(2.4rem,min(6.4vw,9vh),4.75rem)] font-medium leading-[1.08]" aria-label={headline.join(" ")}>
            {headline.map((w, i) => (
              <span key={w} className="mr-[0.25em] inline-block overflow-hidden pb-[0.08em] align-bottom last:mr-0" aria-hidden>
                <motion.span
                  className={`inline-block ${w === "cinematic" ? "text-shimmer" : ""}`}
                  initial={reduce ? false : { y: "110%", rotate: 4 }}
                  animate={{ y: 0, rotate: 0 }}
                  transition={{ delay: START + 0.15 + i * 0.12, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p {...rise(0.65)} className="max-w-2xl text-base text-muted-foreground md:text-lg">
            I'm <span className="font-medium text-foreground">Saurabh Kumar</span>, a creative developer with a builder's mindset. I design and engineer fluid, high-performance web systems using React, PHP, and Laravel.
          </motion.p>

          <motion.div {...rise(0.8)} className="mt-2 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            <Button href="#projects" className="w-full justify-between sm:w-auto">Selected works</Button>
            <a href="#contact" className="btn-outline w-full justify-center sm:w-auto">Get in touch</a>
          </motion.div>

          <motion.div {...rise(0.95)} className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
            {socials.map(({ Icon, label, href }) => (
              <motion.a
                key={label}
                href={href}
                target={href !== "#" ? "_blank" : undefined}
                rel={href !== "#" ? "noopener noreferrer" : undefined}
                whileHover={reduce ? undefined : { y: -3 }}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
              >
                <Icon className="h-4 w-4" /> {label}
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* ticker strip */}
        <motion.div
          {...rise(1.1)}
          className="hero-dark mt-4 overflow-hidden text-foreground"
          style={{
            WebkitMaskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
            maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          }}
          aria-hidden
        >
          <div className="flex w-max animate-marquee gap-10 whitespace-nowrap text-base font-medium">
            {[...ticker, ...ticker, ...ticker, ...ticker].map((t, i) => (
              <span key={i} className="flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-accent" /> {t}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>

    {/* code card + stat tiles sit just below the first screen */}
    <div className="mx-auto max-w-[1280px] px-5 pt-10 md:px-8 md:pt-14">
      <HeroBento reduce={reduce} />
    </div>
    </>
  );
}

function CountUp({ to, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    let raf = 0;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / 1200);
      setN(Math.round(p * to));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return <span ref={ref}>{n}{suffix}</span>;
}

/* Bento: code card (or your photo) + two stat tiles. All numbers come from the rest of the site. */
function HeroBento({ reduce }) {
  // Put your own picture at /public/hero.jpg and it replaces the code card.
  const [hasPhoto, setHasPhoto] = useState(true);

  const pop = (i) => ({
    initial: reduce ? false : { opacity: 0, y: 40, scale: 0.96 },
    whileInView: { opacity: 1, y: 0, scale: 1 },
    viewport: { once: true, margin: "-40px" },
    transition: { delay: i * 0.12, duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  });

  return (
    <div className="grid gap-4 md:grid-cols-3 md:grid-rows-2">
      <motion.div {...pop(0)} className="relative min-h-[300px] overflow-hidden rounded-2xl bg-[#0a2e2e] md:col-span-2 md:row-span-2">
        {hasPhoto && (
          <img src="/hero.jpg" alt="Saurabh Kumar" onError={() => setHasPhoto(false)} className="absolute inset-0 h-full w-full object-cover object-top" />
        )}
        {!hasPhoto && <CodeCard reduce={reduce} />}
      </motion.div>

      <motion.div {...pop(1)} className="flex flex-col justify-between rounded-2xl bg-card p-6">
        <span className="text-sm font-medium text-muted-foreground">Shipped so far</span>
        <div>
          <div className="font-display text-5xl font-medium tracking-tight md:text-6xl"><CountUp to={3} suffix="+" /></div>
          <div className="mt-1 text-sm text-muted-foreground">projects across 4 core repositories</div>
        </div>
      </motion.div>

      <motion.div {...pop(2)} className="flex flex-col justify-between gap-6 rounded-2xl bg-accent p-6 text-white">
        <span className="text-sm font-medium text-white/75">Main stack</span>
        <div className="flex flex-wrap gap-2">
          {["React", "Laravel", "PHP", "MySQL", "Tailwind"].map((s, i) => (
            <motion.span
              key={s}
              initial={reduce ? false : { opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + i * 0.08, type: "spring", stiffness: 300, damping: 18 }}
              className="rounded-full bg-white/15 px-3.5 py-1.5 text-sm font-medium backdrop-blur"
            >
              <motion.span
                className="inline-block"
                animate={reduce ? undefined : { y: [0, -3, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: i * 0.35 }}
              >
                {s}
              </motion.span>
            </motion.span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

function CodeCard({ reduce }) {
  const k = "text-[#7fd6cf]";   // keywords / keys
  const s = "text-[#f2c97d]";   // strings
  const p = "text-white/45";    // punctuation

  const lines = [
    <><span className={k}>const</span> saurabh <span className={p}>=</span> <span className={p}>{"{"}</span></>,
    <>{"  "}role<span className={p}>:</span> <span className={s}>"Frontend Developer"</span><span className={p}>,</span></>,
    <>{"  "}stack<span className={p}>:</span> <span className={p}>[</span><span className={s}>"React"</span><span className={p}>,</span> <span className={s}>"Laravel"</span><span className={p}>,</span> <span className={s}>"PHP"</span><span className={p}>],</span></>,
    <>{"  "}loves<span className={p}>:</span> <span className={s}>"pixel-perfect details"</span><span className={p}>,</span></>,
    <>{"  "}available<span className={p}>:</span> <span className={k}>true</span><span className={p}>,</span></>,
    <><span className={p}>{"}"}</span><span className={p}>;</span></>,
  ];

  return (
    <div className="absolute inset-0 flex flex-col p-5 md:p-8">
      <div className="mb-5 flex items-center gap-2">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 text-xs text-white/50">saurabh.js</span>
      </div>

      <pre className="overflow-hidden font-mono text-[13px] leading-7 text-white/90 md:text-base md:leading-8">
        <code>
          {lines.map((l, i) => (
            <motion.div
              key={i}
              className="whitespace-pre-wrap"
              initial={reduce ? false : { opacity: 0, x: -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + i * 0.28, duration: 0.45, ease: "easeOut" }}
            >
              {l}
              {i === lines.length - 1 && <span className="caret" aria-hidden />}
            </motion.div>
          ))}
        </code>
      </pre>

      <motion.div
        initial={reduce ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 + lines.length * 0.28 + 0.2 }}
        className="mt-auto pt-6 text-xs text-white/40 md:text-sm"
      >
        // let's build something together
      </motion.div>
    </div>
  );
}
