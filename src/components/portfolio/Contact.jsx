import { motion } from "motion/react";
import { useState } from "react";
import { Github, Linkedin, Twitter, Mail, Send, Check, Loader2, AlertCircle } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { MagneticButton } from "./MagneticButton";

function Field({ label, type = "text", textarea, value, onChange, required }) {
  const [focus, setFocus] = useState(false);
  const active = focus || value.length > 0;
  return (
    <div className="relative">
      {textarea ? (
        <textarea
          rows={5}
          required={required}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          className="peer w-full resize-none rounded-lg border px-5 pb-3 pt-7 outline-none transition-all duration-300"
          style={{
            borderColor: focus ? "var(--accent)" : "rgba(255,255,255,0.06)",
            background: "rgba(255,255,255,0.01)",
            color: "var(--foreground)",
          }}
        />
      ) : (
        <input
          type={type}
          required={required}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          className="peer w-full rounded-lg border px-5 pb-3 pt-6 outline-none transition-all duration-300"
          style={{
            borderColor: focus ? "var(--accent)" : "rgba(255,255,255,0.06)",
            background: "rgba(255,255,255,0.01)",
            color: "var(--foreground)",
          }}
        />
      )}
      <label
        className="pointer-events-none absolute left-5 font-mono uppercase tracking-[0.15em] transition-all duration-300"
        style={{
          top: active ? "0.45rem" : "1.1rem",
          fontSize: active ? "0.68rem" : "0.82rem",
          color: active ? "var(--accent)" : "var(--muted-foreground)",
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
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !msg.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch("https://formsubmit.co/ajax/saurabhk40324@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: name,
          email: email,
          message: msg,
          _subject: `Portfolio Message from ${name} (${email})`,
          _template: "table",
          _captcha: "false"
        }),
      });

      const data = await response.json();

      if (response.ok && (data.success === "true" || data.success === true || data.message)) {
        setSent(true);
        setName("");
        setEmail("");
        setMsg("");
        setTimeout(() => setSent(false), 5000);
      } else {
        setError(data.message || "Failed to send message. Please try again.");
      }
    } catch (err) {
      console.error("Form submission error:", err);
      // Fallback direct mailto if network blocked
      window.location.href = `mailto:saurabhk40324@gmail.com?subject=Portfolio%20Inquiry%20from%20${encodeURIComponent(name)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${msg}`)}`;
      setSent(true);
      setTimeout(() => setSent(false), 4000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative z-10 mx-auto max-w-7xl px-6 py-32">
      <SectionHeading index="06" subtitle="Contact" title={<>Let&apos;s build something <span className="text-gradient italic">unforgettable.</span></>} />

      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="text-lg font-light leading-relaxed text-muted-foreground">
            Have a project in mind or just want to say hi? My inbox is always open — I usually reply within 24 hours.
          </p>

          <a href="mailto:saurabhk40324@gmail.com" className="mt-12 inline-flex items-center gap-3 font-display text-2xl md:text-3xl text-foreground hover:text-accent transition-colors duration-300">
            <Mail className="h-5 w-5 text-accent" />
            <span>saurabhk40324@gmail.com</span>
          </a>

          <div className="mt-12">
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
                  className="group grid h-10 w-10 place-items-center rounded-lg border transition-all duration-300"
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

        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card space-y-4 rounded-xl p-8 md:p-10 border border-white/5 bg-white/[0.01]"
        >
          {error && (
            <div className="flex items-center gap-2 rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-xs text-red-400">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <Field label="Your name" required value={name} onChange={setName} />
          <Field label="Email address" type="email" required value={email} onChange={setEmail} />
          <Field label="Tell me about your project" textarea required value={msg} onChange={setMsg} />

          <button
            type="submit"
            disabled={loading || sent}
            className="group relative mt-4 flex w-full items-center justify-center gap-2 overflow-hidden rounded-full py-4 font-mono text-xs uppercase tracking-widest font-semibold transition-all duration-300 disabled:opacity-80 cursor-pointer"
            style={
              sent
                ? { background: "#10b981", color: "#ffffff" }
                : { background: "var(--accent)", color: "var(--background)" }
            }
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Sending Message...</span>
              </>
            ) : sent ? (
              <>
                <Check className="h-4 w-4" />
                <span>Message Sent to Saurabh!</span>
              </>
            ) : (
              <>
                <span>Send Message</span>
                <Send className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </>
            )}
          </button>
        </motion.form>
      </div>
    </section>
  );
}

