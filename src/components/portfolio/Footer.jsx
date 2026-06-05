import { ArrowUp, Github, Linkedin, Twitter, Dribbble } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative z-10 mx-auto max-w-7xl px-6 pb-10 pt-20">
      <div
        className="h-px w-full animate-gradient-x"
        style={{ background: "linear-gradient(to right, transparent, var(--neon-purple), transparent)" }}
      />

      <div className="grid gap-10 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="font-display text-5xl font-black md:text-6xl">
            <span className="text-gradient">SAURABH</span>
            <span style={{ color: "var(--neon-pink)" }}>.</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
           PHP Developer with a builder's mindset. From idea to deployment — one clean commit at a time.
          </p>
        </div>

        <div>
          <div className="mb-4 font-mono text-xs uppercase tracking-widest" style={{ color: "var(--neon-cyan)" }}>// navigate</div>
          <ul className="space-y-2 text-sm">
            {["Home", "About", "Skills", "Work", "Contact"].map((l) => (
              <li key={l}>
                <a href={`#${l.toLowerCase()}`} className="transition-colors hover:text-white" style={{ color: "var(--muted-foreground)" }}>
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="mb-4 font-mono text-xs uppercase tracking-widest" style={{ color: "var(--neon-pink)" }}>// elsewhere</div>
          <div className="flex gap-3">
            {[
              { Icon: Github, href: "https://github.com/Saurabh63-op" },
              { Icon: Linkedin, href: "https://www.linkedin.com/in/saurabh-kumar-a14643229?utm_source=share_via&utm_content=profile&utm_medium=member_android" },
              { Icon: Twitter, href: "#" },
              { Icon: Dribbble, href: "#" }
            ].map(({ Icon, href }, i) => (
              <a
                key={i}
                href={href}
                target={href !== "#" ? "_blank" : undefined}
                rel={href !== "#" ? "noopener noreferrer" : undefined}
                className="grid h-10 w-10 place-items-center rounded-xl border transition hover:-translate-y-0.5"
                style={{ borderColor: "rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.02)", color: "var(--muted-foreground)" }}
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div
        className="flex flex-col items-center justify-between gap-4 border-t pt-8 md:flex-row"
        style={{ borderColor: "rgba(255,255,255,0.1)" }}
      >
        <div className="font-mono text-xs" style={{ color: "var(--muted-foreground)" }}>
          © {new Date().getFullYear()} Nova — Designed & coded with ☕ and motion.
        </div>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="group flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-widest transition"
          style={{ borderColor: "rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.02)", color: "var(--muted-foreground)" }}
        >
          <ArrowUp className="h-3 w-3 transition-transform group-hover:-translate-y-0.5" /> Back to top
        </button>
      </div>
    </footer>
  );
}
