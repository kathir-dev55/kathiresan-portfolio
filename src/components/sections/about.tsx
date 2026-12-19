import { Blocks, FlaskConical, Gauge, Rocket } from "lucide-react";
import { about } from "@/data/profile";
import { Reveal } from "@/components/ui/reveal";
import { Rich } from "@/components/ui/rich";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const icons = [Blocks, Gauge, FlaskConical, Rocket];

export function About() {
  return (
    <section id="about" className="border-t border-line py-24 lg:py-28">
      <div className="container-x">
        <SectionHeading
          index="01"
          eyebrow="About"
          title={
            <>
              Engineer who ships <span className="text-dim">fast, tested,</span>
              <br className="hidden sm:block" /> maintainable software.
            </>
          }
        />
        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            {about.paragraphs.map((p) => (
              <p key={p} className="mb-5 text-[16.5px] leading-[1.85] text-muted">
                <Rich text={p} />
              </p>
            ))}
            <dl className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {about.facts.map((f) => (
                <div key={f.label} className="rounded-2xl border border-line bg-card px-4 py-3.5">
                  <dt className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-dim">{f.label}</dt>
                  <dd className="mt-1 text-sm font-semibold">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {about.strengths.map((s, i) => {
              const Icon = icons[i];
              return (
                <Reveal key={s.title} delay={0.08 * i}>
                  <SpotlightCard className="h-full">
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-acc/20 bg-acc/[0.08] text-acc">
                      <Icon size={20} aria-hidden />
                    </span>
                    <h3 className="mt-5 text-base font-bold">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
