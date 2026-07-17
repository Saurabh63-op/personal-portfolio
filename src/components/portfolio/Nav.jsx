import { motion, AnimatePresence } from "motion/react";
import { Music2, MicVocal, Menu, X, Sun, Moon } from "lucide-react";
import { useState, useEffect } from "react";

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
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    setIsLight(document.documentElement.classList.contains("light"));
  }, []);

  const toggleTheme = () => {
    const nextVal = !isLight;
    setIsLight(nextVal);
    if (nextVal) {
      document.documentElement.classList.add("light");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.remove("light");
      localStorage.setItem("theme", "dark");
    }
  };

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.1, duration: 0.6 }}
      className="fixed inset-x-0 top-4 z-50 mx-auto w-[min(1200px,94%)]"
    >
      <div className="glass flex items-center justify-between rounded-full px-5 py-3">
        <a href="#home" className="font-display text-xl font-medium tracking-tight">
          <span className="text-gradient">Saurabh</span>  
          <span
            className="ml-1 inline-block h-1.5 w-1.5 rounded-full align-middle"
            style={{ background: "var(--accent)" }}
          />
        </a>
        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative font-mono text-[10px] uppercase tracking-widest transition-colors hover:text-foreground"
              style={{ color: "var(--muted-foreground)" }}
            >
              {l.label}
              <span
                className="absolute -bottom-1 left-0 h-[1px] w-0 transition-all duration-300 group-hover:w-full"
                style={{ background: "var(--accent)" }}
              />
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="grid h-9 w-9 place-items-center rounded-full border transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            style={{ borderColor: "var(--border)", color: "var(--muted-foreground)" }}
            aria-label="Toggle theme"
          >
            {isLight ? (
              <Moon className="h-4 w-4 text-accent" />
            ) : (
              <Sun className="h-4 w-4 text-accent" />
            )}
          </button>

          <button
            onClick={() => setMusic((m) => !m)}
            className="grid h-9 w-9 place-items-center rounded-full border transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            style={{ borderColor: "var(--border)", color: "var(--muted-foreground)" }}
          >
            {music ? (
              <Music2 className="h-4 w-4 animate-pulse text-accent" />
            ) : (
              <MicVocal className="h-4 w-4 opacity-60" />
            )}
          </button>
          <a
            href="#contact"
            className="hidden rounded-full border px-5 py-2 text-[10px] font-mono uppercase tracking-wider transition duration-300 md:inline-block"
            style={{
              borderColor: "var(--accent)",
              color: "var(--accent)",
              background: "transparent",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "var(--accent)";
              e.currentTarget.style.color = "var(--background)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
              e.currentTarget.style.color = "var(--accent)";
            }}
          >
            Let's Talk
          </a>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="grid h-9 w-9 place-items-center rounded-full border transition md:hidden hover:border-[var(--accent)] hover:text-[var(--accent)]"
            style={{ borderColor: "var(--border)", color: "var(--muted-foreground)" }}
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
                  className="font-mono text-xs uppercase tracking-widest transition-colors hover:text-foreground py-2 border-b border-white/5"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="mt-2 text-center rounded-full border py-3 text-xs font-mono uppercase tracking-wider transition"
                style={{
                  borderColor: "var(--accent)",
                  color: "var(--accent)",
                  background: "transparent",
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

