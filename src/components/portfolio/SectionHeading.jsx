import { motion } from "motion/react";

export function SectionHeading({ index, title, subtitle, children }) {
  return (
    <div className="mb-16 flex flex-col gap-3 md:mb-20">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.25em]"
        style={{ color: "var(--accent)" }}
      >
        <span>[{index}]</span>
        <span className="h-[1px] w-8" style={{ backgroundColor: "var(--border)" }} />
        <span style={{ color: "var(--muted-foreground)" }}>{subtitle}</span>
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="font-display text-4xl sm:text-6xl md:text-7xl font-light leading-tight tracking-normal text-foreground"
      >
        {title}
      </motion.h2>
      {children}
    </div>
  );
}

