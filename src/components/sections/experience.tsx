"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { experience } from "@/data/profile";
import { Reveal } from "@/components/ui/reveal";
import { Rich } from "@/components/ui/rich";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/cn";

const side = [
  { title: "Domains", items: ["HR", "Compliance", "Payroll", "Reports", "Enterprise"] },
  { title: "Ways of working", items: ["Agile / Scrum", "Code Reviews", "Clean Code", "API Docs", "Mentoring"] },
];

export function Experience() {
  const lineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: lineRef, offset: ["start 75%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const current = experience.find((j) => j.current);

  return (
    <section id="experience" className="border-t border-line py-24 lg:py-28">
      <div className="container-x">
        <SectionHeading
          index="04"
          eyebrow="Experience"
          title={
            <>
              4 years, 2 companies, <span className="text-dim">enterprise scale.</span>
            </>
          }
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[300px_1fr] lg:gap-14">
          <Reveal className="space-y-3.5 lg:sticky lg:top-28 lg:self-start">
            {current && (
              <div className="card p-5">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted">Currently</p>
                <p className="mt-2.5 text-[17px] font-bold">{current.role}</p>
                <p className="mt-1 text-sm font-semibold text-acc">{current.company.replace(" Pvt. Ltd.", "")}</p>
                <p className="mt-2.5 font-mono text-xs text-muted">{current.location} · since Dec 2023</p>
              </div>
            )}
            {side.map((s) => (
              <div key={s.title} className="card p-5">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted">{s.title}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {s.items.map((t) => (
                    <li key={t} className="chip">{t}</li>
                  ))}
                </ul>
              </div>
            ))}
          </Reveal>

          <div ref={lineRef} className="relative pl-11">
            <div aria-hidden className="absolute bottom-2.5 left-[11px] top-2.5 w-0.5 bg-line2" />
            <motion.div
              aria-hidden
              className="absolute bottom-2.5 left-[11px] top-2.5 w-0.5 origin-top bg-gradient-to-b from-acc to-acc2 shadow-[0_0_14px_rgb(var(--acc))]"
              style={{ scaleY: fill }}
            />
            <ol className="space-y-5">
              {experience.map((job, i) => (
                <li key={job.company} className="relative">
                  <span
                    aria-hidden
                    className={cn(
                      "absolute -left-11 top-7 z-[1] grid h-6 w-6 place-items-center rounded-full border-2 bg-bg",
                      i === 0 ? "border-acc" : "border-acc2",
                    )}
                  >
                    <span className={cn("h-2 w-2 rounded-full", i === 0 ? "bg-acc" : "bg-acc2")} />
                  </span>
                  <Reveal delay={0.05}>
                    <article className="card p-6 sm:p-7">
                      <header className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <h3 className="text-xl font-bold tracking-tight">{job.role}</h3>
                          <p className={cn("mt-1 text-[14.5px] font-semibold", i === 0 ? "text-acc" : "text-acc2")}>
                            {job.company} · {job.location}
                          </p>
                        </div>
                        <div className="font-mono text-[12.5px] text-muted sm:text-right">
                          <time>{job.period}</time>
                          {job.current && (
                            <span className="mt-1.5 block w-fit rounded-full bg-ok/10 px-2 py-0.5 font-sans text-[10.5px] font-semibold text-ok sm:ml-auto">
                              ● Current
                            </span>
                          )}
                        </div>
                      </header>
                      <ul className="mt-5 space-y-2.5">
                        {job.points.map((p) => (
                          <li
                            key={p}
                            className={cn(
                              "relative pl-5 text-[14.3px] leading-relaxed text-muted before:absolute before:left-0.5 before:top-[9px] before:h-1.5 before:w-1.5 before:rotate-45 before:rounded-[2px]",
                              i === 0 ? "before:bg-acc" : "before:bg-acc2",
                            )}
                          >
                            <Rich text={p} />
                          </li>
                        ))}
                      </ul>
                      <ul className="mt-5 flex flex-wrap gap-1.5">
                        {job.stack.map((t) => (
                          <li key={t} className="mono-chip">{t}</li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
