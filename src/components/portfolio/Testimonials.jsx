import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import { Quote } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const items = [
  { name: "Maya Chen", role: "Product Lead, Aurora", text: "Nova translated a vague brand direction into a site that has people pausing on every scroll. Genuinely best dev collaboration we've had.", avatar: "MC", grad: "from-fuchsia-500 to-pink-500" },
  { name: "David Park", role: "Founder, Echo", text: "The motion craft is on another level. Every interaction feels intentional — like the product was designed and engineered by the same person.", avatar: "DP", grad: "from-cyan-400 to-blue-500" },
  { name: "Sofia Reyes", role: "Design Director, Lumen", text: "Pixel-perfect, performant, and a joy to ship with. Nova ships fast without ever compromising on the details that matter.", avatar: "SR", grad: "from-amber-400 to-rose-500" },
  { name: "Alex Morgan", role: "CTO, Pulse", text: "Rare combination — engineering rigor with the eye of a designer. Our conversion went up 38% after the redesign.", avatar: "AM", grad: "from-violet-500 to-indigo-500" },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((x) => (x + 1) % items.length), 5000);
    return () => clearInterval(id);
  }, []);
  const t = items[i];

  return (
    <section className="relative z-10 mx-auto max-w-7xl px-6 py-32">
      <SectionHeading index="05" subtitle="Words" title={<>Kind <span className="text-gradient">words.</span></>} />

      <div className="relative">
        <div className="glass relative overflow-hidden rounded-3xl p-10 md:p-16">
          <Quote className="absolute right-8 top-8 h-20 w-20" style={{ color: "rgba(255,255,255,0.05)" }} />

          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
            >
              <p className="font-display text-2xl leading-snug md:text-4xl">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="mt-10 flex items-center gap-4">
                <div className={`grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br ${t.grad} font-display text-lg font-bold text-white`}>
                  {t.avatar}
                </div>
                <div>
                  <div className="font-semibold">{t.name}</div>
                  <div className="font-mono text-xs" style={{ color: "var(--muted-foreground)" }}>{t.role}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 flex gap-2">
            {items.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setI(idx)}
                className="h-1 rounded-full transition-all duration-500"
                style={{
                  width: idx === i ? "2.5rem" : "1rem",
                  background: idx === i ? "var(--neon-pink)" : "rgba(255,255,255,0.15)",
                  boxShadow: idx === i ? "0 0 30px oklch(0.74 0.21 340 / 55%)" : "none",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
