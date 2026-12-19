import { Award, GraduationCap } from "lucide-react";
import { certifications, education, profile } from "@/data/profile";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function Education() {
  return (
    <section id="education" className="border-t border-line py-24 lg:py-28">
      <div className="container-x">
        <SectionHeading index="06" eyebrow="Education & certifications" title={<>Always learning.</>} />
        <div className="mt-12 grid gap-4 lg:grid-cols-[1fr_1.5fr]">
          <Reveal>
            <div className="card h-full bg-[radial-gradient(circle_at_0%_0%,rgb(var(--acc)/0.14),transparent_55%)] p-7">
              <span className="grid h-12 w-12 place-items-center rounded-[13px] bg-acc/[0.12] text-acc">
                <GraduationCap size={22} aria-hidden />
              </span>
              <h3 className="mt-5 text-[22px] font-bold">{education.degree}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {education.field} · {education.school} · {education.year}
              </p>
              <p className="mt-6 font-mono text-[11px] font-semibold uppercase tracking-wider text-dim">Languages</p>
              <ul className="mt-2 flex gap-1.5">
                {profile.languages.map((l) => (
                  <li key={l} className="chip">{l}</li>
                ))}
              </ul>
            </div>
          </Reveal>
          <ul className="grid gap-3 sm:grid-cols-2">
            {certifications.map((c, i) => (
              <li key={c.name} className={i === certifications.length - 1 && certifications.length % 2 === 1 ? "sm:col-span-2" : ""}>
                <Reveal delay={0.05 * i}>
                  <div className="flex items-center gap-3.5 rounded-[15px] border border-line bg-card p-4 transition-colors hover:border-warn/30">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] bg-warn/[0.08] text-warn">
                      <Award size={18} aria-hidden />
                    </span>
                    <span>
                      <b className="block text-sm">{c.name}</b>
                      <span className="text-xs text-muted">{c.issuer}</span>
                    </span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
