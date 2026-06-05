import { motion, useScroll, useSpring } from "motion/react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 200, damping: 30, mass: 0.2 });
  return (
    <motion.div
      style={{
        scaleX: x,
        background: "linear-gradient(to right, oklch(0.85 0.18 200), oklch(0.65 0.25 295), oklch(0.74 0.21 340))",
      }}
      className="fixed left-0 top-0 z-[9997] h-[2px] w-full origin-left"
    />
  );
}
