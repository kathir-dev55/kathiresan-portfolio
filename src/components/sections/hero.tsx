import { ArrowRight, Download, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { Rich } from "@/components/ui/rich";
import { TechMark } from "@/components/ui/tech-mark";
import { TypingText } from "@/components/ui/typing-text";
import { ArchitectureDiagram } from "./architecture-diagram";

const trio = [
  { kind: "ng", label: "Angular 12–17" },
  { kind: "net", label: "ASP.NET Core" },
  { kind: "node", label: "Node.js" },
] as const;

export function Hero() {
  const socials = [
    profile.github && { href: profile.github, label: "GitHub", icon: <GithubIcon /> },
    profile.linkedin && { href: profile.linkedin, label: "LinkedIn", icon: <LinkedinIcon /> },
    { href: `mailto:${profile.email}`, label: "Email", icon: <Mail size={18} aria-hidden /> },
  ].filter(Boolean) as { href: string; label: string; icon: React.ReactNode }[];

  return (
    <section id="home" className="relative overflow-hidden pb-20 pt-32 sm:pt-36 lg:pb-24 lg:pt-40">
      <div aria-hidden className="grid-bg absolute inset-0" />
      <div aria-hidden className="absolute -top-40 left-1/4 h-[420px] w-[620px] animate-drift rounded-full bg-acc/20 blur-[100px]" />
      <div aria-hidden className="absolute right-[-140px] top-32 h-[420px] w-[520px] animate-drift-slow rounded-full bg-acc2/10 blur-[100px]" />

      <div className="container-x relative grid grid-cols-1 items-center gap-20 lg:grid-cols-[1fr_minmax(0,600px)] lg:gap-10">
        <div>
          {profile.available && (
            <p className="inline-flex animate-fade-up items-center gap-2.5 rounded-full border border-line2 bg-fg/[0.03] py-1.5 pl-1.5 pr-3.5 text-[13px] text-fg/80">
              <span className="flex items-center gap-1.5 rounded-full bg-ok/[0.12] px-2.5 py-0.5 text-[11.5px] font-semibold text-ok">
                <span className="relative h-[7px] w-[7px] rounded-full bg-ok">
                  <span className="absolute -inset-1 animate-ping rounded-full border-2 border-ok" />
                </span>
                Available
              </span>
              {profile.availability} · {profile.shortLocation}
            </p>
          )}

          <h1 className="mt-6 animate-fade-up text-[52px] font-black leading-[0.98] tracking-[-0.045em] [animation-delay:80ms] sm:text-7xl lg:text-[76px]">
            Hi, I&apos;m
            <span className="text-gradient block pb-1">{profile.name}</span>
          </h1>

          <p className="mt-6 flex animate-fade-up flex-wrap items-center gap-x-2.5 gap-y-2 text-lg text-muted [animation-delay:160ms] sm:text-[19px]">
            {profile.role} building with <TypingText words={profile.typingWords} />
          </p>

          <p className="mt-6 max-w-[560px] animate-fade-up text-base leading-[1.75] text-muted [animation-delay:240ms] sm:text-[17px]">
            <Rich text={profile.intro} />
          </p>

          <ul className="mt-7 flex animate-fade-up flex-wrap gap-2 [animation-delay:320ms]" aria-label="Core technologies">
            {trio.map((t) => (
              <li key={t.kind} className="flex items-center gap-2 rounded-[10px] border border-line2 bg-fg/[0.02] py-1.5 pl-1.5 pr-3 text-[13px] font-semibold">
                <TechMark kind={t.kind} size={24} />
                {t.label}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex animate-fade-up flex-wrap gap-3 [animation-delay:400ms]">
            <a
              href="#projects"
              className="group inline-flex h-12 items-center gap-2.5 rounded-xl bg-fg px-6 text-[15px] font-semibold text-bg shadow-[0_10px_40px_-10px_rgb(var(--acc)/0.7)] transition-transform hover:-translate-y-0.5"
            >
              View Projects <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" aria-hidden />
            </a>
            <a
              href={profile.resume}
              download
              className="inline-flex h-12 items-center gap-2.5 rounded-xl border border-line2 bg-fg/[0.025] px-6 text-[15px] font-semibold transition-colors hover:border-acc/40"
            >
              <Download size={18} aria-hidden /> Download Resume
            </a>
          </div>

          <div className="mt-8 flex animate-fade-up flex-wrap items-center gap-2.5 [animation-delay:480ms]">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="grid h-10 w-10 place-items-center rounded-[11px] border border-line2 text-muted transition-colors hover:border-acc/40 hover:text-fg"
              >
                {s.icon}
              </a>
            ))}
            <a href={`mailto:${profile.email}`} className="ml-2 text-[13px] text-dim transition-colors hover:text-fg">
              {profile.email}
            </a>
          </div>
        </div>

        <ArchitectureDiagram />
      </div>
    </section>
  );
}
