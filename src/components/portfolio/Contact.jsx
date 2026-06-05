import { motion } from "motion/react";
import { useState } from "react";
import { Github, Linkedin, Twitter, Mail, Send, Check } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { MagneticButton } from "./MagneticButton";

function Field({ label, type = "text", textarea, value, onChange }) {
  const [focus, setFocus] = useState(false);
  const active = focus || value.length > 0;
  return (
    <div className="relative">
      {textarea ? (
        <textarea
          rows={5}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          className="peer w-full resize-none rounded-2xl border px-5 pb-3 pt-7 outline-none transition-all"
          style={{
            borderColor: "rgba(255,255,255,0.1)",
            background: "rgba(255,255,255,0.02)",
            color: "var(--foreground)",
          }}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          className="peer w-full rounded-full border px-5 pb-3 pt-6 outline-none transition-all"
          style={{
            borderColor: "rgba(255,255,255,0.1)",
            background: "rgba(255,255,255,0.02)",
            color: "var(--foreground)",
          }}
        />
      )}
      <label
        className="pointer-events-none absolute left-5 font-mono uppercase tracking-widest transition-all"
        style={{
          top: active ? "0.5rem" : "1rem",
          fontSize: active ? "0.625rem" : "0.75rem",
          color: active ? "var(--neon-cyan)" : "var(--muted-foreground)",
        }}
      >
        {label}
      </label>
    </div>
  );
}

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => { setSent(false); setName(""); setEmail(""); setMsg(""); }, 2500);
  };

  return (
    <section id="contact" className="relative z-10 mx-auto max-w-7xl px-6 py-32">
      <SectionHeading index="06" subtitle="Contact" title={<>Let&apos;s build something <span className="text-gradient">unforgettable.</span></>} />

      <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="text-xl leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
            Have a project in mind or just want to say hi? My inbox is always open — I usually reply within 24 hours.
          </p>

          <a href="mailto:hello@nova.dev" className="mt-10 flex items-center gap-3 font-display text-2xl md:text-3xl">
            <Mail className="h-6 w-6" style={{ color: "var(--neon-cyan)" }} />
            <span style={{ background: "linear-gradient(to right, var(--foreground), var(--neon-cyan))", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>
              saurabhk40324@gmail.com
            </span>
          </a>

          <div className="mt-10">
            <div className="font-mono text-xs uppercase tracking-widest" style={{ color: "var(--muted-foreground)" }}>// find_me_on</div>
            <div className="mt-4 flex gap-3">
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
                  className="group grid h-12 w-12 place-items-center rounded-2xl border transition-all hover:-translate-y-1"
                  style={{ borderColor: "rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.02)", color: "var(--muted-foreground)" }}
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass space-y-4 rounded-3xl p-8 md:p-10"
        >
          <Field label="Your name" value={name} onChange={setName} />
          <Field label="Email address" type="email" value={email} onChange={setEmail} />
          <Field label="Tell me about your project" textarea value={msg} onChange={setMsg} />

          <MagneticButton
            onClick={submit}
            className={`group relative mt-2 w-full overflow-hidden rounded-full px-8 py-4 font-semibold text-white transition-all ${sent ? "" : ""}`}
            style={sent
              ? { background: "#10b981", boxShadow: "0 0 40px rgba(16,185,129,0.5)" }
              : { background: "linear-gradient(to right, var(--neon-purple), var(--neon-pink))", boxShadow: "0 0 40px oklch(0.74 0.21 340 / 40%)" }
            }
          >
            <span className="relative z-10 flex items-center gap-2">
              {sent ? (
                <><Check className="h-4 w-4" /> Message Sent</>
              ) : (
                <>Send Message <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" /></>
              )}
            </span>
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          </MagneticButton>
        </motion.form>
      </div>
    </section>
  );
}
