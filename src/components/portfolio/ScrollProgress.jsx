import { motion, useScroll, useSpring } from "motion/react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 200, damping: 30, mass: 0.2 });
  return (
    <motion.div
      style={{
        scaleX: x,
        backgroundColor: "var(--accent)",
      }}
      className="fixed left-0 top-0 z-[9997] h-[1.5px] w-full origin-left"
    />
  );
}

