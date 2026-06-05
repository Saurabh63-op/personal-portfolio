import { motion, AnimatePresence } from "motion/react";
import { Music2, MicVocal, Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [music, setMusic] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.1, duration: 0.6 }}
      className="fixed inset-x-0 top-4 z-50 mx-auto w-[min(1200px,94%)]"
    >
      <div className="glass flex items-center justify-between rounded-full px-5 py-3">
        <a href="#home" className="font-display text-xl font-bold tracking-tight">
          <span className="text-gradient">Saurabh</span>  
          <span
            className="ml-1 inline-block h-1.5 w-1.5 rounded-full align-middle glow-cyan"
            style={{ background: "var(--neon-cyan)" }}
          />
        </a>
        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative font-mono text-xs uppercase tracking-widest transition-colors hover:text-foreground"
              style={{ color: "var(--muted-foreground)" }}
            >
              {l.label}
              <span
                className="absolute -bottom-1 left-0 h-px w-0 transition-all duration-300 group-hover:w-full"
                style={{ background: "linear-gradient(to right, var(--neon-cyan), var(--neon-pink))" }}
              />
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setMusic((m) => !m)}
            className="grid h-9 w-9 place-items-center rounded-full border transition hover:border-[var(--neon-cyan)] hover:text-[var(--neon-cyan)]"
            style={{ borderColor: "oklch(0.98 0.01 280 / 10%)", color: "var(--muted-foreground)" }}
          >
            {music ? (
              <Music2 className="h-4 w-4 animate-pulse" />
            ) : (
              <MicVocal className="h-4 w-4 opacity-60" />
            )}
          </button>
          <a
            href="#contact"
            className="hidden rounded-full px-4 py-2 text-xs font-semibold text-white transition md:inline-block"
            style={{
              background: "linear-gradient(to right, var(--neon-purple), var(--neon-pink))",
              boxShadow: "0 0 20px oklch(0.74 0.21 340 / 40%)",
            }}
          >
            Let's Talk
          </a>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="grid h-9 w-9 place-items-center rounded-full border transition md:hidden hover:border-[var(--neon-cyan)] hover:text-[var(--neon-cyan)]"
            style={{ borderColor: "oklch(0.98 0.01 280 / 10%)", color: "var(--muted-foreground)" }}
          >
            {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="glass mt-2 flex flex-col rounded-3xl p-5 md:hidden"
          >
            <nav className="flex flex-col gap-4">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setIsOpen(false)}
                  className="font-mono text-sm uppercase tracking-widest transition-colors hover:text-foreground py-2 border-b border-white/5"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="mt-2 text-center rounded-full py-3 text-xs font-semibold text-white transition"
                style={{
                  background: "linear-gradient(to right, var(--neon-purple), var(--neon-pink))",
                  boxShadow: "0 0 20px oklch(0.74 0.21 340 / 40%)",
                }}
              >
                Let's Talk
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
