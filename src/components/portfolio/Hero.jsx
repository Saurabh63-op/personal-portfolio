import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { Github, Linkedin, Twitter, Dribbble, ArrowDown, Sparkles } from "lucide-react";
import { MagneticButton } from "./MagneticButton";

const roles = ["Frontend Developer", "React Developer", "UI/UX Enthusiast", "Motion Designer"];

function useTyping() {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);
  useEffect(() => {
    const full = roles[i];
    const t = setTimeout(() => {
      if (!del && text === full) { setTimeout(() => setDel(true), 1400); return; }
      if (del && text === "") { setDel(false); setI((i + 1) % roles.length); return; }
      setText(del ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1));
    }, del ? 40 : 80);
    return () => clearTimeout(t);
  }, [text, del, i]);
  return text;
}

const techIcons = ["⚛️", "🎨", "✨", "{ }", "</>", "▲", "◆", "●"];

export function Hero() {
  const typed = useTyping();
  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pt-24">
      <div
        className="pointer-events-none absolute -left-40 top-1/4 h-[500px] w-[500px] rounded-full blur-[120px] animate-glow-pulse"
        style={{ background: "oklch(0.65 0.25 295 / 20%)" }}
      />
      <div
        className="pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full blur-[120px] animate-glow-pulse"
        style={{ background: "oklch(0.85 0.18 200 / 20%)", animationDelay: "1.5s" }}
      />

      {techIcons.map((t, i) => (
        <motion.div
          key={i}
          className="pointer-events-none absolute font-mono text-2xl"
          style={{
            left: `${10 + (i * 11) % 80}%`,
            top: `${15 + (i * 17) % 70}%`,
            color: "rgba(255,255,255,0.2)",
          }}
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 5 + i, repeat: Infinity, delay: i * 0.3 }}
        >
          {t}
        </motion.div>
      ))}

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-xs backdrop-blur"
          style={{
            borderColor: "rgba(255,255,255,0.15)",
            background: "rgba(255,255,255,0.05)",
            color: "var(--muted-foreground)",
          }}
        >
          <Sparkles className="h-3 w-3" style={{ color: "var(--neon-cyan)" }} />
          Available for freelance — Q3 2026
          <span className="h-1.5 w-1.5 animate-pulse rounded-full" style={{ background: "#34d399" }} />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="font-display font-bold leading-none tracking-tight"
          style={{ fontSize: "clamp(3rem, 9vw, 8rem)" }}
        >
          Crafting <span className="text-gradient animate-gradient-x">cinematic</span>
          <br /> web experiences
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="mt-8 font-mono text-lg md:text-2xl"
          style={{ color: "var(--muted-foreground)" }}
        >
          <span style={{ color: "var(--neon-cyan)" }}>&gt;</span> I&apos;m a{" "}
          <span style={{ color: "var(--foreground)" }}>{typed}</span>
          <span className="animate-blink" style={{ color: "var(--neon-pink)" }}>_</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.6 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton
            href="#projects"
            className="group relative overflow-hidden rounded-full px-8 py-4 font-semibold text-white transition"
            style={{
              background: "linear-gradient(to right, var(--neon-purple), var(--neon-pink))",
              boxShadow: "0 0 40px oklch(0.72 0.22 295 / 40%)",
            }}
          >
            <span className="relative z-10">View Selected Work</span>
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          </MagneticButton>
          <MagneticButton
            href="#contact"
            className="rounded-full border px-8 py-4 font-semibold backdrop-blur transition hover:bg-white/10"
            style={{
              borderColor: "rgba(255,255,255,0.2)",
              background: "rgba(255,255,255,0.05)",
              color: "var(--foreground)",
            }}
          >
            Get in touch →
          </MagneticButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.3 }}
          className="mt-12 flex items-center justify-center gap-5"
        >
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
              className="group relative grid h-11 w-11 place-items-center rounded-full border transition"
              style={{ borderColor: "rgba(255,255,255,0.1)", color: "var(--muted-foreground)" }}
            >
              <Icon className="h-4 w-4 transition-transform group-hover:scale-110" />
            </a>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-widest"
          style={{ color: "var(--muted-foreground)" }}
        >
          Scroll <ArrowDown className="h-3 w-3" />
        </motion.div>
      </motion.div>
    </section>
  );
}
