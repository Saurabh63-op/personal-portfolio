import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";

export function Loader() {
  const [done, setDone] = useState(false);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setPct((p) => {
        const n = p + Math.random() * 15 + 5;
        if (n >= 100) {
          clearInterval(id);
          setTimeout(() => setDone(true), 300);
          return 100;
        }
        return n;
      });
    }, 85);
    return () => clearInterval(id);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ opacity: 0, transition: { duration: 0.5 } }}
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center gap-8 bg-background"
        >
          <div className="font-display text-3xl font-semibold tracking-tight">Saurabh Kumar</div>
          <div className="h-1 w-56 overflow-hidden rounded-full bg-muted">
            <div className="h-full rounded-full bg-accent transition-[width] duration-100" style={{ width: `${pct}%` }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
