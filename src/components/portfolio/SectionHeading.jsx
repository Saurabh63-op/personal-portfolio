import { motion, useReducedMotion } from "motion/react";

// Splits text into words that slide up out of a mask, one after another.
function Words({ text, className = "", startDelay = 0 }) {
  const reduce = useReducedMotion();
  return text
    .split(" ")
    .filter(Boolean)
    .map((w, i) => (
      <span key={`${w}-${i}`} className="mr-[0.25em] inline-block overflow-hidden pb-[0.1em] align-bottom" aria-hidden>
        <motion.span
          className={`inline-block ${className}`}
          initial={reduce ? false : { y: "110%", rotate: 3 }}
          whileInView={{ y: 0, rotate: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ delay: startDelay + i * 0.07, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        >
          {w}
        </motion.span>
      </span>
    ));
}

// "✦ EYEBROW" + two-tone heading (dark first part, muted second part), as on Fluxen.
export function SectionHeading({ eyebrow, title, muted, center = false, children }) {
  const titleWords = title.split(" ").filter(Boolean).length;
  return (
    <div className={`mb-12 flex flex-col gap-5 md:mb-16 ${center ? "items-center text-center" : ""}`}>
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        className="eyebrow"
      >
        {eyebrow}
      </motion.span>
      <h2
        className="max-w-3xl text-[clamp(2rem,4.6vw,3.5rem)] font-medium leading-[1.1]"
        aria-label={muted ? `${title} ${muted}` : title}
      >
        <Words text={title} />
        {muted && <Words text={muted} className="text-muted-foreground" startDelay={titleWords * 0.07} />}
      </h2>
      {children && (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="max-w-xl text-muted-foreground"
        >
          {children}
        </motion.p>
      )}
    </div>
  );
}
