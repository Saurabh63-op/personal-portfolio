import { motion } from "motion/react";

export function SectionHeading({ index, title, subtitle, children }) {
  return (
    <div className="mb-16 flex flex-col gap-3 md:mb-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-neon-cyan"
        style={{ color: "var(--neon-cyan)" }}
      >
        <span className="h-px w-10" style={{ background: "oklch(0.85 0.18 200 / 60%)" }} />
        {index} {subtitle}
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7 }}
        className="font-display text-5xl font-bold leading-tight tracking-tight md:text-7xl"
      >
        {title}
      </motion.h2>
      {children}
    </div>
  );
}
