import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";

export function Loader() {
  const [done, setDone] = useState(false);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setPct((p) => {
        const n = p + Math.random() * 12 + 4;
        if (n >= 100) {
          clearInterval(id);
          setTimeout(() => setDone(true), 350);
          return 100;
        }
        return n;
      });
    }, 90);
    return () => clearInterval(id);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.83, 0, 0.17, 1] }}
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center"
          style={{ backgroundColor: "var(--background)" }}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="font-display text-6xl md:text-8xl text-gradient animate-gradient-x"
          >
            SAURABH
          </motion.div>
          <div className="mt-8 h-px w-64 overflow-hidden" style={{ background: "oklch(0.98 0.01 280 / 10%)" }}>
            <motion.div
              className="h-full"
              style={{
                width: `${pct}%`,
                background: "linear-gradient(to right, oklch(0.85 0.18 200), oklch(0.65 0.25 295), oklch(0.74 0.21 340))",
              }}
            />
          </div>
          <div className="mt-3 font-mono text-xs" style={{ color: "var(--muted-foreground)" }}>
            {Math.floor(pct)}% — initializing experience
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
