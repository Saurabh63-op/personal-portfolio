import { ArrowUp, ArrowUpRight } from "lucide-react";

const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const social = [
  { label: "GitHub", href: "https://github.com/Saurabh63-op" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/saurabh-kumar-a14643229?utm_source=share_via&utm_content=profile&utm_medium=member_android" },
  { label: "Twitter", href: "#" },
];

// Black CTA band, as at the bottom of Fluxen.
export function Footer() {
  return (
    <footer className="bg-inverse text-inverse-foreground">
      <div className="mx-auto max-w-[1280px] px-5 pb-6 pt-12 md:px-8 md:pb-8 md:pt-28">
        <div className="flex flex-col items-start gap-5 md:items-center md:gap-8 md:text-center">
          <h2 className="max-w-3xl text-[clamp(2.2rem,6vw,4.5rem)] font-medium leading-[1.05]">
            Let's build your next project today
          </h2>
          <a
            href="mailto:saurabhk40324@gmail.com"
            className="inline-flex items-center gap-4 rounded-full bg-white py-1.5 pl-6 pr-1.5 font-display font-semibold text-black transition-transform hover:scale-[1.03]"
          >
            Say hello
            <span className="grid h-10 w-10 place-items-center rounded-full bg-accent text-white"><ArrowUpRight className="h-4 w-4" /></span>
          </a>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-white/15 pt-7 md:mt-20 md:grid-cols-[1.5fr_1fr_1fr] md:gap-10 md:pt-10">
          <div className="col-span-2 md:col-span-1">
            <div className="font-display text-2xl font-semibold">Saurabh Kumar</div>
            <p className="mt-3 max-w-sm text-sm text-white/65">
              Creative Developer with a builder's mindset. Designing and engineering fluid, high-performance web systems.
            </p>
          </div>
          <div>
            <div className="mb-4 text-sm text-white/50">Navigate</div>
            <ul className="space-y-2 text-sm">
              {nav.map((l) => (<li key={l.label}><a href={l.href} className="text-white/85 transition-colors hover:text-white">{l.label}</a></li>))}
            </ul>
          </div>
          <div>
            <div className="mb-4 text-sm text-white/50">Elsewhere</div>
            <ul className="space-y-2 text-sm">
              {social.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target={l.href !== "#" ? "_blank" : undefined}
                    rel={l.href !== "#" ? "noopener noreferrer" : undefined}
                    className="text-white/85 transition-colors hover:text-white"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-5 text-sm md:mt-12 md:gap-4 md:pt-6 text-white/60 sm:flex-row sm:items-center">
          <div>© {new Date().getFullYear()} Saurabh Kumar — Crafted with intent, motion &amp; coffee.</div>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-1.5 text-white/85 transition-colors hover:bg-white hover:text-black"
          >
            <ArrowUp className="h-4 w-4" /> Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
