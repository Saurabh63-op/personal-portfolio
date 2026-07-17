import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const items = [
  { name: "Maya Chen", role: "Product Lead, Aurora", text: "Saurabh translated a vague brand direction into a site that has people pausing on every scroll. Genuinely the best developer collaboration we've had.", avatar: "MC" },
  { name: "David Park", role: "Founder, Echo", text: "The motion craft is on another level. Every interaction feels intentional — like the product was designed and engineered by the same person.", avatar: "DP" },
  { name: "Sofia Reyes", role: "Design Director, Lumen", text: "Pixel-perfect, performant, and a joy to ship with. Saurabh ships fast without ever compromising on the details that matter.", avatar: "SR" },
  { name: "Alex Morgan", role: "CTO, Pulse", text: "Rare combination — engineering rigor with the eye of a designer. Our conversion went up 38% after the redesign.", avatar: "AM" },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  
  useEffect(() => {
    const id = setInterval(() => setI((x) => (x + 1) % items.length), 6000);
    return () => clearInterval(id);
  }, []);

  const prev = () => setI((x) => (x - 1 + items.length) % items.length);
  const next = () => setI((x) => (x + 1) % items.length);

  const t = items[i];

  return (
    <section className="relative z-10 mx-auto max-w-7xl px-6 py-32">
      <SectionHeading index="05" subtitle="Words" title={<>Kind <span className="text-gradient italic">words.</span></>} />

      <div className="relative">
        <div className="glass-card relative overflow-hidden rounded-xl p-8 md:p-16 border border-white/5 bg-white/[0.01]">
          <Quote className="absolute right-8 top-8 h-16 w-16 opacity-[0.02] text-foreground pointer-events-none" />

          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="font-display text-2xl leading-relaxed md:text-3.5xl font-light text-foreground tracking-wide">
                &ldquo;{t.text}&rdquo;
              </p>
              
              <div className="mt-12 flex items-center gap-4">
                <div className="grid h-12 w-12 place-items-center rounded-full border border-white/10 font-mono text-xs text-accent bg-white/[0.03]">
                  {t.avatar}
                </div>
                <div>
                  <div className="font-sans text-sm font-medium text-foreground">{t.name}</div>
                  <div className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground mt-0.5">{t.role}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="mt-12 flex items-center justify-between border-t pt-8" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
            {/* Monospace Indicator */}
            <div className="font-mono text-[10px] tracking-widest text-muted-foreground">
              [ 0{i + 1} / 0{items.length} ]
            </div>
            
            {/* Arrows */}
            <div className="flex gap-2">
              <button
                onClick={prev}
                className="grid h-8 w-8 place-items-center rounded-full border border-white/10 hover:border-accent hover:text-accent transition duration-300"
                style={{ background: "rgba(255,255,255,0.01)" }}
              >
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={next}
                className="grid h-8 w-8 place-items-center rounded-full border border-white/10 hover:border-accent hover:text-accent transition duration-300"
                style={{ background: "rgba(255,255,255,0.01)" }}
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

