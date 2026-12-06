import { motion } from "motion/react";
import { useState } from "react";
import { Mail, Check, Loader2, AlertCircle, ArrowUpRight, Github, Linkedin, Twitter } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const socials = [
  { Icon: Github, label: "GitHub", href: "https://github.com/Saurabh63-op" },
  { Icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/saurabh-kumar-a14643229?utm_source=share_via&utm_content=profile&utm_medium=member_android" },
  { Icon: Twitter, label: "Twitter", href: "#" },
];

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
    <section id="contact" className="mx-auto max-w-[1280px] px-5 py-20 md:px-8 md:py-28">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <SectionHeading eyebrow="Contact" title="Let's build something" muted="unforgettable.">
            Have a project in mind or just want to say hi? My inbox is always open — I usually reply within 24 hours.
          </SectionHeading>

          <a
            href="mailto:saurabhk40324@gmail.com"
            className="inline-flex items-center gap-3 break-all font-display text-lg font-medium transition-colors hover:text-accent md:text-2xl"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent-soft text-accent"><Mail className="h-5 w-5" /></span>
            saurabhk40324@gmail.com
          </a>

          <div className="mt-8 flex flex-wrap gap-3">
            {socials.map(({ Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target={href !== "#" ? "_blank" : undefined}
                rel={href !== "#" ? "noopener noreferrer" : undefined}
                className="btn-outline !px-4 !py-2.5 !text-sm"
              >
                <Icon className="h-4 w-4" /> {label}
              </a>
            ))}
          </div>
        </div>

        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="space-y-4 rounded-2xl bg-card p-5 md:p-8"
        >
          <div>
            <label htmlFor="c-name" className="mb-1.5 block text-sm font-medium">Your name</label>
            <input id="c-name" className="field" placeholder="Jane Doe" required value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <label htmlFor="c-email" className="mb-1.5 block text-sm font-medium">Email address</label>
            <input id="c-email" type="email" className="field" placeholder="jane@example.com" required value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div>
            <label htmlFor="c-msg" className="mb-1.5 block text-sm font-medium">Tell me about your project</label>
            <textarea id="c-msg" rows={5} className="field resize-none" placeholder="What are you building?" required value={msg} onChange={(e) => setMsg(e.target.value)} />
          </div>

          {error && (
            <div role="alert" className="flex items-center gap-2 text-sm text-danger">
              <AlertCircle className="h-4 w-4 shrink-0" /> {error}
            </div>
          )}

          <button type="submit" disabled={loading || sent} className="btn mt-2 w-full justify-between" style={sent ? { background: "#16a34a", borderColor: "#16a34a" } : undefined}>
            <span>{loading ? "Sending..." : sent ? "Message sent to Saurabh!" : "Send message"}</span>
            <span className="btn-icon">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : sent ? <Check className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
            </span>
          </button>
        </motion.form>
      </div>
    </section>
  );
}
