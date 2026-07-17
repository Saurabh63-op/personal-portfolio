import { ArrowUp, Github, Linkedin, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative z-10 mx-auto max-w-7xl px-6 pb-10 pt-20">
      <div
        className="h-[1px] w-full"
        style={{ background: "rgba(255, 255, 255, 0.06)" }}
      />

      <div className="grid gap-10 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="font-display text-4xl font-light tracking-wide text-foreground">
            SAURABH<span style={{ color: "var(--accent)" }}>.</span>
          </div>
          <p className="mt-4 max-w-sm text-xs leading-relaxed text-muted-foreground">
            Creative Developer with a builder's mindset. Designing and engineering fluid, high-performance web systems.
          </p>
        </div>

        <div>
          <div className="mb-4 font-mono text-[9px] uppercase tracking-widest" style={{ color: "var(--accent)" }}>// navigate</div>
          <ul className="space-y-2 text-xs">
            {["Home", "About", "Skills", "Work", "Contact"].map((l) => (
              <li key={l}>
                <a href={`#${l.toLowerCase()}`} className="transition-colors hover:text-accent" style={{ color: "var(--muted-foreground)" }}>
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="mb-4 font-mono text-[9px] uppercase tracking-widest" style={{ color: "var(--accent-secondary)" }}>// elsewhere</div>
          <div className="flex gap-3">
            {[
              { Icon: Github, href: "https://github.com/Saurabh63-op" },
              { Icon: Linkedin, href: "https://www.linkedin.com/in/saurabh-kumar-a14643229?utm_source=share_via&utm_content=profile&utm_medium=member_android" },
              { Icon: Twitter, href: "#" }
            ].map(({ Icon, href }, i) => (
              <a
                key={i}
                href={href}
                target={href !== "#" ? "_blank" : undefined}
                rel={href !== "#" ? "noopener noreferrer" : undefined}
                className="grid h-10 w-10 place-items-center rounded-lg border transition-all duration-300"
                style={{ borderColor: "rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.01)", color: "var(--muted-foreground)" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--accent)";
                  e.currentTarget.style.color = "var(--accent)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)";
                  e.currentTarget.style.color = "var(--muted-foreground)";
                }}
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div
        className="flex flex-col items-center justify-between gap-4 border-t pt-8 md:flex-row"
        style={{ borderColor: "rgba(255,255,255,0.06)" }}
      >
        <div className="font-mono text-[9px] tracking-wider text-muted-foreground">
          © {new Date().getFullYear()} SAURABH KUMAR — Crafted with intent, motion & coffee.
        </div>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="group flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[9px] uppercase tracking-widest transition-all duration-300"
          style={{ borderColor: "rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.01)", color: "var(--muted-foreground)" }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = "var(--accent)";
            e.currentTarget.style.color = "var(--accent)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
            e.currentTarget.style.color = "var(--muted-foreground)";
          }}
        >
          <ArrowUp className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5" /> Back to top
        </button>
      </div>
    </footer>
  );
}

