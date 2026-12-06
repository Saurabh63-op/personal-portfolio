import { motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Quote } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const items = [
  { name: "Maya Chen", role: "Product Lead, Aurora", text: "Saurabh translated a vague brand direction into a site that has people pausing on every scroll. Genuinely the best developer collaboration we've had.", avatar: "MC" },
  { name: "David Park", role: "Founder, Echo", text: "The motion craft is on another level. Every interaction feels intentional — like the product was designed and engineered by the same person.", avatar: "DP" },
  { name: "Sofia Reyes", role: "Design Director, Lumen", text: "Pixel-perfect, performant, and a joy to ship with. Saurabh ships fast without ever compromising on the details that matter.", avatar: "SR" },
  { name: "Alex Morgan", role: "CTO, Pulse", text: "Rare combination — engineering rigor with the eye of a designer. Our conversion went up 38% after the redesign.", avatar: "AM" },
];

const isMobile = () => window.matchMedia("(max-width: 767px)").matches;

// Mobile: a swipeable (scroll-snap) carousel that also advances by itself.
// md and up: the original 2x2 grid.
export function Testimonials() {
  const reduce = useReducedMotion();
  const trackRef = useRef(null);
  const paused = useRef(false);
  const resumeTimer = useRef(0);
  const [active, setActive] = useState(0);

  const goTo = useCallback((i) => {
    const el = trackRef.current;
    const card = el?.children[i];
    if (!card) return;
    el.scrollTo({ left: card.offsetLeft - (el.clientWidth - card.clientWidth) / 2, behavior: "smooth" });
  }, []);

  // keep the dots in sync with whatever card is centred (swipe or auto)
  const onScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const mid = el.scrollLeft + el.clientWidth / 2;
    let best = 0, dist = Infinity;
    [...el.children].forEach((c, i) => {
      const d = Math.abs(c.offsetLeft + c.clientWidth / 2 - mid);
      if (d < dist) { dist = d; best = i; }
    });
    setActive(best);
  };

  // auto-advance every 4s (mobile only), paused while the user is touching/swiping
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => {
      if (paused.current || !isMobile()) return;
      goTo((active + 1) % items.length);
    }, 4000);
    return () => clearInterval(id);
  }, [active, reduce, goTo]);

  const hold = () => { paused.current = true; clearTimeout(resumeTimer.current); };
  const release = () => { clearTimeout(resumeTimer.current); resumeTimer.current = setTimeout(() => { paused.current = false; }, 3000); };

  return (
    <section className="mx-auto max-w-[1280px] px-5 py-16 md:px-8 md:py-28">
      <SectionHeading eyebrow="Testimonials" title="Loved by" muted="our community" center>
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
          onScroll={onScroll}
          onPointerDown={hold}
          onPointerUp={release}
          onPointerCancel={release}
          onTouchStart={hold}
          onTouchEnd={release}
          onMouseEnter={hold}
          onMouseLeave={release}
          className="relative -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0"
        >
          {items.map((t) => (
            <figure
              key={t.name}
              className="flex w-[85%] shrink-0 snap-center flex-col justify-between rounded-2xl bg-card p-6 md:w-auto md:p-8"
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

        {/* dots (mobile) */}
        <div className="mt-5 flex justify-center gap-2 md:hidden" role="tablist" aria-label="Testimonials">
          {items.map((t, i) => (
            <button
              key={t.name}
              role="tab"
              aria-selected={i === active}
              aria-label={`Show testimonial ${i + 1}`}
              onClick={() => { goTo(i); hold(); release(); }}
              className={`h-2 rounded-full transition-all duration-300 ${i === active ? "w-6 bg-accent" : "w-2 bg-border"}`}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
