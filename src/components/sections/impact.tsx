"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { impact } from "@/data/profile";
import { ProgressRing } from "@/components/ui/progress-ring";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { cn } from "@/lib/cn";

const tones: Record<string, string> = { ok: "text-ok", acc2: "text-acc2" };

function Bar({ label, value, width, className, delay }: { label: string; value: string; width: string; className: string; delay: number }) {
  return (
    <div className="grid grid-cols-[52px_1fr_44px] items-center gap-3 text-[12.5px] text-muted">
      <span>{label}</span>
      <div className="h-3 overflow-hidden rounded-full bg-fg/[0.06]">
        <motion.i
          className={cn("block h-full rounded-full", className)}
          initial={{ width: 0 }}
          whileInView={{ width }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
      <span className="font-mono">{value}</span>
    </div>
  );
}

const label = "font-mono text-[11px] font-semibold uppercase tracking-wider text-muted";

export function Impact() {
  return (
    <section id="impact" className="border-t border-line py-24 lg:py-28">
      <div className="container-x">
        <SectionHeading
          index="05"
          eyebrow="Impact in numbers"
          title={
            <>
              Measurable results, <span className="text-dim">not just skills.</span>
            </>
          }
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Reveal className="sm:col-span-2">
            <SpotlightCard className="h-full">
              <p className={label}>Page load time</p>
              <p className="mt-3 text-[44px] font-black tracking-[-0.05em]">
                67%<span className="text-lg font-bold tracking-normal text-muted"> faster</span>
              </p>
              <div className="mt-4 space-y-3">
                <Bar label="Before" value="6.0s" width="100%" className="bg-gradient-to-r from-red-400 to-orange-400" delay={0} />
                <Bar label="After" value="<2s" width="32%" className="bg-gradient-to-r from-acc to-acc2" delay={0.3} />
              </div>
            </SpotlightCard>
          </Reveal>

          <Reveal className="sm:col-span-2" delay={0.08}>
            <SpotlightCard className="h-full">
              <div className="flex flex-wrap items-center gap-5">
                <ProgressRing percent={54} color="#f87171">
                  <div>
                    <span className="text-2xl font-black">54</span>
                    <small className="mt-1 block text-[10px] font-semibold text-muted">before</small>
                  </div>
                </ProgressRing>
                <ArrowRight className="text-dim" size={24} aria-hidden />
                <ProgressRing percent={81} color="#34d399">
                  <div>
                    <span className="text-2xl font-black">81</span>
                    <small className="mt-1 block text-[10px] font-semibold text-muted">after</small>
                  </div>
                </ProgressRing>
                <div>
                  <p className={label}>Lighthouse score</p>
                  <p className="mt-2 text-[38px] font-black tracking-[-0.05em]">
                    +27<span className="text-lg font-bold tracking-normal text-muted"> pts</span>
                  </p>
                  <p className="text-[13px] text-muted">Angular 15 migration · bundle −28%</p>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          {impact.map((m, i) => (
            <Reveal key={m.label} delay={0.06 * i}>
              <SpotlightCard className="h-full">
                <p className={label}>{m.label}</p>
                <p className={cn("mt-3 text-[44px] font-black tracking-[-0.05em]", "tone" in m ? tones[m.tone] : "")}>{m.value}</p>
                <p className="mt-1 text-[13px] leading-relaxed text-muted">{m.text}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
