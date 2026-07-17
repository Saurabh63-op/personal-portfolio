import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 600, damping: 40 });
  const sy = useSpring(y, { stiffness: 600, damping: 40 });
  const rx = useSpring(x, { stiffness: 150, damping: 25 });
  const ry = useSpring(y, { stiffness: 150, damping: 25 });
  const [hover, setHover] = useState(false);

  useEffect(() => {
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const over = (e) => {
      const t = e.target;
      setHover(!!t.closest("a, button, [role='button'], input, textarea, [data-cursor]"));
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, [x, y]);

  return (
    <>
      <motion.div
        style={{ x: sx, y: sy }}
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden md:block"
      >
        <div
          className={`-translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-300 ${
            hover ? "h-0 w-0 opacity-0" : "h-1.5 w-1.5 opacity-100"
          }`}
          style={{ backgroundColor: "var(--accent)" }}
        />
      </motion.div>
      <motion.div
        style={{ x: rx, y: ry }}
        className="pointer-events-none fixed left-0 top-0 z-[9998] hidden md:block"
      >
        <div
          className={`-translate-x-1/2 -translate-y-1/2 rounded-full border transition-all duration-500 ease-[0.16,1,0.3,1] ${
            hover ? "h-14 w-14" : "h-7 w-7"
          }`}
          style={{
            borderColor: hover ? "var(--accent)" : "rgba(255, 255, 255, 0.15)",
            borderWidth: "1px",
            backgroundColor: hover ? "rgba(229, 208, 179, 0.04)" : "transparent",
          }}
        />
      </motion.div>
    </>
  );
}

