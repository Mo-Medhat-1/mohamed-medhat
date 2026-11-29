import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Linkedin, Github, Globe2, Send, Loader2, ArrowUpRight } from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import { usePersonalInfo } from "@/hooks/use-portfolio-data";
import { SectionHeader } from "@/components/ui/SectionHeader";

const schema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  message: z.string().trim().min(5, "Message too short").max(2000),
});

/**
 * Contact section with feedback validation.
 * Enables visitors to compose a validated email without requiring a backend.
 * 
 * @component
 */
const Contact = () => {
  const { data: info } = usePersonalInfo();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      toast.error(parsed.error.errors[0].message);
      return;
    }
    setLoading(true);
    const subject = encodeURIComponent(`Portfolio contact from ${parsed.data.name}`);
    const body = encodeURIComponent(`Name: ${parsed.data.name}\nEmail: ${parsed.data.email}\n\n${parsed.data.message}`);
    window.location.href = `mailto:${info?.email || "mo.medhat.me@gmail.com"}?subject=${subject}&body=${body}`;
    setLoading(false);
    toast.success("Your email app is opening. Send the message from there.");
    setForm({ name: "", email: "", message: "" });
  };

  // Compact list of contact rows — unified inside one card
  const rows = [
    info?.email && {
      Icon: Mail,
      label: "Email",
      value: info.email,
      href: `mailto:${info.email}`,
      tone: "primary" as const,
      external: false,
    },
    info?.phone && {
      Icon: Phone,
      label: "Phone",
      value: info.phone,
      href: `tel:${info.phone.replace(/\s/g, "")}`,
      tone: "primary" as const,
      external: false,
    },
    info?.location && {
      Icon: MapPin,
      label: "Location",
      value: info.location,
      href: undefined,
      tone: "primary" as const,
      external: false,
    },
    info?.linkedin_url && {
      Icon: Linkedin,
      label: "LinkedIn",
      value: info.linkedin_url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""),
      href: info.linkedin_url,
      tone: "primary" as const,
      external: true,
    },
    info?.github_url && {
      Icon: Github,
      label: "GitHub",
      value: info.github_url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""),
      href: info.github_url,
      tone: "primary" as const,
      external: true,
    },
    info?.huggingface_url && {
      Icon: Globe2,
      label: "Hugging Face",
      value: info.huggingface_url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""),
      href: info.huggingface_url,
      tone: "primary" as const,
      external: true,
    },
  ].filter(Boolean) as Array<{
    Icon: typeof Mail;
    label: string;
    value: string;
    href?: string;
    tone: "primary";
    external: boolean;
  }>;

  return (
    <section id="contact" className="section-wrap bg-background">
      <div className="container">
        <SectionHeader title="Let's talk." subtitle="Contact" />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 max-w-5xl mx-auto mt-8">
          {/* Unified contact card — all channels in one place */}
          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 bento-card p-7 sm:p-8 flex flex-col"
          >
            <p className="mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-6">
              Get in touch
            </p>

            <ul className="divide-y divide-border/60 -mx-2">
              {rows.map((r, i) => {
                const iconColor = "group-hover:text-primary";
                const ringColor = "group-hover:bg-primary/10";
                const inner = (
                  <>
                    <span className={`h-10 w-10 shrink-0 rounded-xl bg-muted/60 inline-flex items-center justify-center transition-colors ${ringColor}`}>
                      <r.Icon className={`h-[18px] w-[18px] text-foreground/70 transition-colors ${iconColor}`} strokeWidth={1.5} />
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="block mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                        {r.label}
                      </span>
                      <span className="block text-sm font-medium text-foreground truncate">
                        {r.value}
                      </span>
                    </span>
                    {r.href && (
                      <ArrowUpRight
                        className="h-4 w-4 text-muted-foreground/60 shrink-0 transition-all group-hover:text-foreground group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        strokeWidth={1.6}
                      />
                    )}
                  </>
                );
                return (
                  <li key={i}>
                    {r.href ? (
                      <a
                        href={r.href}
                        target={r.external ? "_blank" : undefined}
                        rel={r.external ? "noopener noreferrer" : undefined}
                        className="group flex items-center gap-4 px-2 py-3.5 rounded-xl transition-colors hover:bg-muted/40"
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className="group flex items-center gap-4 px-2 py-3.5">
                        {inner}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="mt-auto pt-6">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-60" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                </span>
                Available for new opportunities
              </div>
            </div>
          </motion.aside>

          {/* Form */}
          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 bento-card p-7 sm:p-10 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-2 block">
                  Name
                </label>
                <input
                  id="contact-name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  maxLength={100}
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-transparent focus:border-primary/40 focus:bg-background focus:outline-none transition placeholder:text-muted-foreground/60"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-2 block">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                  maxLength={255}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-transparent focus:border-primary/40 focus:bg-background focus:outline-none transition placeholder:text-muted-foreground/60"
                />
              </div>
            </div>
            <div>
              <label htmlFor="contact-message" className="mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-2 block">
                Message
              </label>
              <textarea
                id="contact-message"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
                maxLength={2000}
                rows={8}
                placeholder="Tell me a bit about your project…"
                className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-transparent focus:border-primary/40 focus:bg-background focus:outline-none transition resize-none placeholder:text-muted-foreground/60"
              />
            </div>
            <div className="flex items-center justify-between gap-4 pt-6 mt-2 border-t border-border/40">
              <p className="text-xs font-medium text-muted-foreground">
                {form.message.length} / 2000
              </p>
              <button
                disabled={loading}
                className="inline-flex items-center justify-center gap-1.5 px-5 py-2 text-sm rounded-full bg-foreground text-background font-medium hover:opacity-90 transition disabled:opacity-60"
              >
                {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" strokeWidth={1.8} />}
                {loading ? "Sending..." : "Send message"}
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
