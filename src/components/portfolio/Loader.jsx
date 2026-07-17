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
          setTimeout(() => setDone(true), 650);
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
          exit={{ opacity: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-background"
        >
          {/* Architectural structural lines overlay */}
          <div className="absolute inset-0 grid-lines-bg opacity-30" />
          
          <div className="relative flex flex-col items-center z-10">
            <div className="overflow-hidden py-2">
              <motion.h1
                initial={{ y: 80 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-4xl sm:text-6xl md:text-7xl font-light tracking-[0.15em] text-foreground text-center"
              >
                SAURABH KUMAR
              </motion.h1>
            </div>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="mt-2 font-mono text-[9px] uppercase tracking-[0.25em] text-muted-foreground text-center"
            >
              Creative Developer & designer
            </motion.p>
            
            {/* Minimalist 1px champagne gold progress line */}
            <div className="mt-12 h-[1px] w-48 bg-white/5 relative">
              <motion.div
                className="h-full absolute left-0 top-0"
                style={{
                  width: `${pct}%`,
                  backgroundColor: "var(--accent)",
                }}
              />
            </div>
            
            <div className="mt-4 font-mono text-[9px] tracking-[0.2em] text-accent uppercase">
              {Math.floor(pct)}%
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

