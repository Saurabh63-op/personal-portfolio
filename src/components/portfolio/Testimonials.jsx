import { motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const items = [
  { name: "Maya Chen", role: "Product Lead, Aurora", text: "Saurabh translated a vague brand direction into a site that has people pausing on every scroll. Genuinely the best developer collaboration we've had.", avatar: "MC" },
  { name: "David Park", role: "Founder, Echo", text: "The motion craft is on another level. Every interaction feels intentional — like the product was designed and engineered by the same person.", avatar: "DP" },
  { name: "Sofia Reyes", role: "Design Director, Lumen", text: "Pixel-perfect, performant, and a joy to ship with. Saurabh ships fast without ever compromising on the details that matter.", avatar: "SR" },
  { name: "Alex Morgan", role: "CTO, Pulse", text: "Rare combination — engineering rigor with the eye of a designer. Our conversion went up 38% after the redesign.", avatar: "AM" },
];

// A swipeable / draggable scroll-snap slider that also advances by itself.
// Mobile shows ~1 card, desktop shows 2; the dots count "pages", not cards.
export function Testimonials() {
  const reduce = useReducedMotion();
  const trackRef = useRef(null);
  const paused = useRef(false);
  const resumeTimer = useRef(0);
  const [active, setActive] = useState(0);
  const [pages, setPages] = useState(items.length);

  const metrics = () => {
    const el = trackRef.current;
    if (!el || el.children.length < 2) return null;
    const step = el.children[1].offsetLeft - el.children[0].offsetLeft;
    const max = el.scrollWidth - el.clientWidth;
    return { el, step, max, count: Math.max(1, Math.round(max / step) + 1) };
  };

  const goTo = useCallback((p) => {
    const m = metrics();
    if (!m) return;
    m.el.scrollTo({ left: Math.min(Math.max(p * m.step, 0), m.max), behavior: "smooth" });
  }, []);

  const sync = useCallback(() => {
    const m = metrics();
    if (!m) return;
    setPages(m.count);
    setActive(Math.min(m.count - 1, Math.max(0, Math.round(m.el.scrollLeft / m.step))));
  }, []);

  useEffect(() => {
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, [sync]);

  // auto-advance every 4s, paused while the user is touching / hovering / swiping
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => {
      if (paused.current) return;
      goTo((active + 1) % pages);
    }, 4000);
    return () => clearInterval(id);
  }, [active, pages, reduce, goTo]);

  const hold = () => { paused.current = true; clearTimeout(resumeTimer.current); };
  const release = () => { clearTimeout(resumeTimer.current); resumeTimer.current = setTimeout(() => { paused.current = false; }, 3000); };
  const go = (p) => { hold(); goTo((p + pages) % pages); release(); };

  return (
    <section className="mx-auto max-w-[1280px] px-5 py-16 md:px-8 md:py-28">
      <SectionHeading title="Loved by" muted="our community" center>
        Kind words from the people I've built with.
      </SectionHeading>

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div
          ref={trackRef}
          onScroll={sync}
          onPointerDown={hold}
          onPointerUp={release}
          onPointerCancel={release}
          onTouchStart={hold}
          onTouchEnd={release}
          onMouseEnter={hold}
          onMouseLeave={release}
          className="relative -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:gap-5 md:px-0"
        >
          {items.map((t) => (
            <figure
              key={t.name}
              className="flex w-[85%] shrink-0 snap-center flex-col justify-between rounded-2xl bg-card p-6 md:w-[calc(50%-0.625rem)] md:snap-start md:p-8"
            >
              <Quote className="h-7 w-7 text-accent" />
              <blockquote className="mt-6 font-display text-lg font-medium leading-snug tracking-tight md:text-2xl">
                &ldquo;{t.text}&rdquo;
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-accent text-sm font-semibold text-white">{t.avatar}</span>
                <span>
                  <span className="block font-medium">{t.name}</span>
                  <span className="block text-sm text-muted-foreground">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* arrows + dots */}
        <div className="mt-6 flex items-center justify-center gap-5">
          <button
            onClick={() => go(active - 1)}
            aria-label="Previous testimonial"
            className="hidden h-11 w-11 place-items-center rounded-full border transition-colors hover:bg-foreground hover:text-background md:grid"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div className="flex gap-2" role="tablist" aria-label="Testimonials">
            {Array.from({ length: pages }, (_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === active}
                aria-label={`Show testimonials page ${i + 1}`}
                onClick={() => go(i)}
                className={`h-2 rounded-full transition-all duration-300 ${i === active ? "w-6 bg-accent" : "w-2 bg-border"}`}
              />
            ))}
          </div>
          <button
            onClick={() => go(active + 1)}
            aria-label="Next testimonial"
            className="hidden h-11 w-11 place-items-center rounded-full border transition-colors hover:bg-foreground hover:text-background md:grid"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </motion.div>
    </section>
  );
}
