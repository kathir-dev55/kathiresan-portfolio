import { Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="container-x flex flex-col items-center justify-between gap-4 py-8 text-[13px] text-dim sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name} · Built with Next.js, TypeScript, Tailwind CSS &amp; Framer Motion
        </p>
        <div className="flex items-center gap-4">
          <span className="hidden font-mono text-xs md:inline">
            Press <kbd className="font-semibold text-muted">Ctrl K</kbd> to navigate
          </span>
          {profile.github && (
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-fg">
              <GithubIcon />
            </a>
          )}
          {profile.linkedin && (
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-fg">
              <LinkedinIcon />
            </a>
          )}
          <a href={`mailto:${profile.email}`} aria-label="Email" className="hover:text-fg">
            <Mail size={18} aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
