"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CircleCheck, Copy, Loader2, Mail, Send, TriangleAlert } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import { profile } from "@/data/profile";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/cn";

/**
 * Optional: set NEXT_PUBLIC_FORM_ENDPOINT to a free form service (e.g. a Formspree form URL)
 * to receive messages directly. Without it the form opens the visitor's email app instead.
 */
const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

type Status = { kind: "idle" | "sending" | "sent" | "error"; message?: string };

const inputClass =
  "w-full rounded-xl border border-line2 bg-bg/60 px-4 text-[14.5px] text-fg outline-none transition-[border-color,box-shadow] placeholder:text-dim focus:border-acc/60 focus:shadow-[0_0_0_4px_rgb(var(--acc)/0.12)]";

function Field({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-[12.5px] font-medium text-muted">
        {label}
      </label>
      {children}
    </div>
  );
}

export function Contact() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [copied, setCopied] = useState(false);

  const links = [
    { href: `mailto:${profile.email}`, label: "Email", value: profile.email, icon: <Mail size={18} aria-hidden /> },
    profile.linkedin && { href: profile.linkedin, label: "LinkedIn", value: profile.linkedin.replace(/^https?:\/\/(www\.)?/, ""), icon: <LinkedinIcon /> },
    profile.github && { href: profile.github, label: "GitHub", value: profile.github.replace(/^https?:\/\/(www\.)?/, ""), icon: <GithubIcon /> },
  ].filter(Boolean) as { href: string; label: string; value: string; icon: ReactNode }[];

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    // Honeypot: bots fill hidden fields.
    if (data.company) return;

    if (!FORM_ENDPOINT) {
      const body = `${data.message}\n\n— ${data.name} (${data.email})`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(data.subject || "Portfolio enquiry")}&body=${encodeURIComponent(body)}`;
      setStatus({ kind: "sent", message: "Your email app should open with the message ready to send." });
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name: data.name, email: data.email, subject: data.subject, message: data.message }),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus({ kind: "sent", message: "Thanks! Your message has been sent — I'll reply soon." });
    } catch {
      setStatus({ kind: "error", message: `Something went wrong. Please email me directly at ${profile.email}.` });
    }
  };

  return (
    <section id="contact" className="border-t border-line pb-4 pt-24 lg:pt-28">
      <div className="container-x">
        <Reveal>
          <div className="relative grid gap-12 overflow-hidden rounded-[28px] border border-line2 bg-bg2 bg-[radial-gradient(circle_at_0%_0%,rgb(var(--acc)/0.16),transparent_45%),radial-gradient(circle_at_100%_100%,rgb(var(--acc2)/0.1),transparent_45%)] p-6 sm:p-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:p-14">
            <div>
              <span className="eyebrow">07 · Contact</span>
              <h2 className="mt-5 text-4xl font-extrabold leading-[1.06] tracking-[-0.04em] sm:text-5xl">
                Let&apos;s build your next <span className="text-gradient-acc">full-stack</span> product.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">Open to Angular, .NET and Node.js full-stack roles. Based in {profile.location}.</p>
              <ul className="mt-8 space-y-2.5">
                {links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group flex items-center gap-3.5 rounded-2xl border border-line bg-fg/[0.025] px-4 py-3.5 transition-colors hover:border-acc/35"
                    >
                      <span className="grid h-10 w-10 place-items-center rounded-[10px] bg-acc/10 text-acc">{l.icon}</span>
                      <span className="min-w-0">
                        <small className="block text-xs text-dim">{l.label}</small>
                        <b className="block truncate text-[14.5px] font-semibold">{l.value}</b>
                      </span>
                      <ArrowUpRight size={18} className="ml-auto shrink-0 text-dim transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
              <button type="button" onClick={copyEmail} className="mt-4 inline-flex items-center gap-2 text-[13px] text-muted transition-colors hover:text-fg">
                {copied ? <CircleCheck size={15} className="text-ok" aria-hidden /> : <Copy size={15} aria-hidden />}
                <span aria-live="polite">{copied ? "Email copied" : "Copy email address"}</span>
              </button>
            </div>

            <form onSubmit={onSubmit} className="flex flex-col gap-4" noValidate={false}>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field id="name" label="Name">
                  <input id="name" name="name" required autoComplete="name" placeholder="Your name" className={cn(inputClass, "h-12")} />
                </Field>
                <Field id="email" label="Email">
                  <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={cn(inputClass, "h-12")} />
                </Field>
              </div>
              <Field id="subject" label="Subject">
                <input id="subject" name="subject" placeholder="Full-Stack Developer (Angular / .NET) role" className={cn(inputClass, "h-12")} />
              </Field>
              <Field id="message" label="Message">
                <textarea id="message" name="message" required rows={5} placeholder="Hi Kathiresan, we'd love to talk about…" className={cn(inputClass, "resize-y py-3.5")} />
              </Field>
              <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
              <button
                type="submit"
                disabled={status.kind === "sending"}
                className="inline-flex h-[52px] items-center justify-center gap-2.5 rounded-xl bg-gradient-to-br from-acc to-[#6d5dfc] text-[15px] font-semibold text-white shadow-[0_8px_30px_-8px_rgb(var(--acc)/0.8)] transition-transform hover:-translate-y-0.5 disabled:opacity-70"
              >
                {status.kind === "sending" ? <Loader2 size={18} className="animate-spin" aria-hidden /> : <Send size={18} aria-hidden />}
                {status.kind === "sending" ? "Sending…" : "Send Message"}
              </button>
              <AnimatePresence>
                {(status.kind === "sent" || status.kind === "error") && (
                  <motion.p
                    role="status"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={cn("flex items-center gap-2 text-sm", status.kind === "sent" ? "text-ok" : "text-red-400")}
                  >
                    {status.kind === "sent" ? <CircleCheck size={16} aria-hidden /> : <TriangleAlert size={16} aria-hidden />}
                    {status.message}
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
