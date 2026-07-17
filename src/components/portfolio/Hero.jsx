import { motion } from "motion/react";
import { Github, Linkedin, Twitter, ArrowDown, Sparkles } from "lucide-react";
import { MagneticButton } from "./MagneticButton";

export function Hero() {
  const words = "Crafting cinematic web experiences".split(" ");

  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pt-28">
      {/* Structural layout gridlines for a blueprint feel */}
      <div className="grid-lines-bg" />

      {/* Subtle golden ambient glows */}
      <div
        className="pointer-events-none absolute -left-40 top-1/4 h-[600px] w-[600px] rounded-full blur-[140px] animate-glow-pulse"
        style={{ background: "oklch(0.84 0.08 85 / 8%)" }}
      />
      <div
        className="pointer-events-none absolute -right-40 bottom-0 h-[600px] w-[600px] rounded-full blur-[140px] animate-glow-pulse"
        style={{ background: "oklch(0.70 0.08 80 / 6%)", animationDelay: "2s" }}
      />

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        {/* Status indicator tag */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="mx-auto mb-8 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-[9px] uppercase tracking-widest backdrop-blur"
          style={{
            borderColor: "var(--border)",
            background: "var(--muted)",
            color: "var(--muted-foreground)",
          }}
        >
          <Sparkles className="h-3 w-3 text-accent animate-pulse" />
          Freelance Available — Q3 2026
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: "#C8A97E" }} />
        </motion.div>

        {/* Cinematic Serif Heading with split word slide-up reveal */}
        <h1
          className="font-display font-light leading-[1.05] tracking-tight text-foreground"
          style={{ fontSize: "clamp(2.5rem, 8.5vw, 6.5rem)" }}
        >
          {words.map((word, idx) => (
            <span key={idx} className="inline-block overflow-hidden mr-[0.25em] last:mr-0">
              <motion.span
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: 1,
                  delay: 1.3 + idx * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`inline-block ${
                  word.toLowerCase() === "cinematic"
                    ? "text-gradient italic font-normal"
                    : ""
                }`}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* Elegant static editorial sub-heading */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.1, duration: 0.8 }}
          className="mt-8 mx-auto max-w-2xl font-sans text-sm sm:text-base leading-relaxed"
          style={{ color: "var(--muted-foreground)" }}
        >
          I'm <span className="text-foreground font-medium">Saurabh Kumar</span>, a creative developer with a builder's mindset. I design and engineer fluid, high-performance web systems using React, PHP, and Laravel.
        </motion.div>

        {/* Call to action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.3, duration: 0.6 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton
            href="#projects"
            className="rounded-full px-8 py-3.5 text-[10px] font-mono uppercase tracking-widest text-background font-semibold transition-all duration-300"
            style={{
              background: "var(--accent)",
              boxShadow: "0 4px 20px oklch(0.84 0.08 85 / 10%)",
            }}
          >
            Selected Works
          </MagneticButton>
          <MagneticButton
            href="#contact"
            className="rounded-full border px-8 py-3.5 text-[10px] font-mono uppercase tracking-widest transition-all duration-300"
            style={{
              borderColor: "var(--border)",
              background: "transparent",
              color: "var(--foreground)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--accent)";
              e.currentTarget.style.color = "var(--accent)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--border)";
              e.currentTarget.style.color = "var(--foreground)";
            }}
          >
            Get in touch
          </MagneticButton>
        </motion.div>

        {/* Social media connections */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="mt-16 flex items-center justify-center gap-5"
        >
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
              className="group relative grid h-10 w-10 place-items-center rounded-full border transition-all duration-300"
              style={{ borderColor: "var(--border)", color: "var(--muted-foreground)" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--accent)";
                e.currentTarget.style.color = "var(--accent)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border)";
                e.currentTarget.style.color = "var(--muted-foreground)";
              }}
            >
              <Icon className="h-4 w-4 transition-transform duration-300 group-hover:scale-105" />
            </a>
          ))}
        </motion.div>
      </div>

      {/* Down Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 2.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 font-mono text-[9px] uppercase tracking-[0.25em]"
          style={{ color: "var(--muted-foreground)" }}
        >
          Scroll <ArrowDown className="h-3 w-3 text-accent" />
        </motion.div>
      </motion.div>
    </section>
  );
}

