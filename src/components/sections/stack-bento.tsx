"use client";

import { motion, useInView } from "framer-motion";
import { Check, Database, Loader2, Lock, Rocket, Shield } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { skills } from "@/data/profile";
import { ProgressRing } from "@/components/ui/progress-ring";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { TechMark, type TechKind } from "@/components/ui/tech-mark";
import { cn } from "@/lib/cn";

function Badge({ kind, children }: { kind: "prod" | "hands"; children: ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full border px-2.5 py-1 font-mono text-[10.5px] font-semibold tracking-wide",
        kind === "prod" ? "border-ok/25 bg-ok/10 text-ok" : "border-net/30 bg-net/[0.12] text-violet-400",
      )}
    >
      {children}
    </span>
  );
}

function CardHead({ kind, icon, title, sub, badge }: { kind: TechKind; icon?: ReactNode; title: string; sub: string; badge?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <TechMark kind={kind}>{icon}</TechMark>
      <div className="min-w-0">
        <h3 className="text-lg font-bold tracking-tight">{title}</h3>
        <p className="mt-0.5 text-xs text-muted">{sub}</p>
      </div>
      {badge && <div className="ml-auto">{badge}</div>}
    </div>
  );
}

function Metric({ items }: { items: { value: string; label: string; className?: string }[] }) {
  return (
    <div className="mt-4 grid grid-cols-3 gap-2.5">
      {items.map((m) => (
        <div key={m.label} className="rounded-xl border border-line bg-fg/[0.025] px-3 py-2.5">
          <b className={cn("block text-xl font-extrabold tracking-tight", m.className)}>{m.value}</b>
          <span className="text-[11.5px] text-muted">{m.label}</span>
        </div>
      ))}
    </div>
  );
}

const stages = [
  { name: "Build", note: "ng build · tsc" },
  { name: "Test", note: "Jasmine · Karma · 80%+" },
  { name: "Deploy", note: "Jenkins pipeline" },
];

function Pipeline() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-60px" });
  const [step, setStep] = useState(2);

  useEffect(() => {
    if (!inView) return;
    setStep(0);
    const t = setInterval(() => setStep((s) => (s + 1) % (stages.length + 1)), 1400);
    return () => clearInterval(t);
  }, [inView]);

  return (
    <div ref={ref} className="mt-5 grid gap-2.5 sm:grid-cols-3">
      {stages.map((s, i) => {
        const done = i < step;
        const running = i === step;
        return (
          <div key={s.name} className={cn("screen relative overflow-hidden rounded-xl p-3.5 transition-colors", running && "border-cyan-400/40")}>
            <b className="flex items-center gap-2 text-[13px] text-[#eceef4]">
              {done ? (
                <Check size={15} className="text-emerald-400" aria-hidden />
              ) : running ? (
                <Loader2 size={15} className="animate-spin text-cyan-400" aria-hidden />
              ) : (
                <span className="h-[15px] w-[15px] rounded-full border border-white/20" aria-hidden />
              )}
              {s.name}
            </b>
            <small className="mt-1 block font-mono text-[11px] text-[#596075]">{s.note}</small>
            <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/[0.06]">
              <motion.i
                className={cn("block h-full rounded-full", running ? "bg-cyan-400" : "bg-emerald-400")}
                initial={false}
                animate={{ width: done ? "100%" : running ? ["0%", "100%"] : "0%" }}
                transition={{ duration: running ? 1.3 : 0.3, ease: "easeInOut" }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function StackBento() {
  return (
    <section id="stack" className="border-t border-line py-24 lg:py-28">
      <div className="container-x">
        <SectionHeading
          index="02"
          eyebrow="The stack, explained"
          title={
            <>
              One developer. <span className="text-dim">Three layers.</span>
              <br />
              Angular · .NET · Node.js
            </>
          }
          aside={<p className="max-w-[420px] text-base leading-relaxed text-muted lg:text-right">How I use each technology — what runs in production, and what I&apos;ve built hands-on.</p>}
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {/* Angular */}
          <Reveal className="lg:col-span-3">
            <SpotlightCard className="h-full">
              <CardHead kind="ng" title="Angular Frontend" sub="Angular 12–17 · TypeScript · RxJS · NgRx" badge={<Badge kind="prod">PRODUCTION · 4 YRS</Badge>} />
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Reusable component libraries, reactive forms with custom validators, and performance tuning with lazy loading, virtual scrolling and OnPush change detection.
              </p>
              <pre className="screen mt-4 overflow-x-auto rounded-xl p-4 font-mono text-[12px] leading-[1.8]">
                <code>
                  <span className="tk-a">@Component</span>({"{"} changeDetection: <span className="tk-t">ChangeDetectionStrategy</span>.OnPush {"}"}){"\n"}
                  <span className="tk-k">export class</span> <span className="tk-t">EmployeeTableComponent</span> {"{"}{"\n"}
                  {"  "}rows$ = <span className="tk-k">this</span>.store.<span className="tk-f">select</span>(<span className="tk-f">selectEmployees</span>); <span className="tk-c">{"// NgRx"}</span>{"\n"}
                  {"}"}
                </code>
              </pre>
              <Metric
                items={[
                  { value: "−35%", label: "code duplication", className: "text-ng" },
                  { value: "~50%", label: "fewer re-renders" },
                  { value: "−45%", label: "form errors" },
                ]}
              />
            </SpotlightCard>
          </Reveal>

          {/* ASP.NET Core */}
          <Reveal className="lg:col-span-3" delay={0.08}>
            <SpotlightCard className="h-full">
              <CardHead kind="net" title="ASP.NET Core Web API" sub="C# · EF Core · LINQ · SQL Server" badge={<Badge kind="hands">HANDS-ON PROJECT</Badge>} />
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Clean layered APIs with dependency injection, middleware, global exception handling, structured logging with ILogger, and DTOs with model validation.
              </p>
              <ol className="mt-5 flex flex-wrap items-center gap-1.5 sm:flex-nowrap" aria-label="Request layers">
                {[
                  ["Controller", "[ApiController]"],
                  ["Service", "business logic"],
                  ["Repository", "EF Core + LINQ"],
                  ["SQL Server", "database"],
                ].map(([name, note], i, arr) => (
                  <li key={name} className="flex flex-1 items-center gap-1.5">
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.15 * i }}
                      className={cn(
                        "flex-1 rounded-[11px] border px-1.5 py-3 text-center text-xs font-semibold",
                        i === 1 ? "border-net/50 bg-net/[0.08]" : "border-line2 bg-tile",
                      )}
                    >
                      {name}
                      <small className="mt-0.5 block font-mono text-[9.5px] font-medium text-dim">{note}</small>
                    </motion.div>
                    {i < arr.length - 1 && <span className="text-[13px] text-dim" aria-hidden>→</span>}
                  </li>
                ))}
              </ol>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {["Dependency Injection", "Middleware", "JWT + Claims", "DTOs", "ILogger", "Repository Pattern"].map((t) => (
                  <li key={t} className="chip">{t}</li>
                ))}
              </ul>
            </SpotlightCard>
          </Reveal>

          {/* Node.js */}
          <Reveal className="lg:col-span-2" delay={0.04}>
            <SpotlightCard className="h-full">
              <CardHead kind="node" title="Node.js APIs" sub="Express · TypeScript · OOP" />
              <div className="mt-3.5"><Badge kind="prod">PRODUCTION</Badge></div>
              <p className="mt-3.5 text-sm leading-relaxed text-muted">20+ RESTful endpoints following clean architecture, backing 3 enterprise compliance modules.</p>
              <ul className="mt-4 space-y-2">
                {[
                  ["GET", "/compliance/:id", "bg-sky-400/[0.12] text-sky-400"],
                  ["POST", "/compliance", "bg-emerald-400/[0.12] text-emerald-400"],
                ].map(([m, p, c]) => (
                  <li key={p} className="screen flex items-center gap-2.5 rounded-[9px] px-3 py-2 font-mono text-xs">
                    <span className={cn("w-12 rounded py-0.5 text-center text-[10.5px] font-bold", c)}>{m}</span>
                    {p}
                    <Lock size={13} className="ml-auto text-amber-400" aria-label="Protected" />
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-[11px] text-dim">Routes illustrative</p>
            </SpotlightCard>
          </Reveal>

          {/* Security */}
          <Reveal className="lg:col-span-2" delay={0.08}>
            <SpotlightCard className="h-full">
              <CardHead kind="sec" icon={<Shield size={18} aria-hidden />} title="Security & RBAC" sub="JWT · Claims · Guards" />
              <p className="mt-4 text-sm leading-relaxed text-muted">Role-based access with 5 permission tiers, securing both API routes and Angular UI modules.</p>
              <p className="mt-4 text-4xl font-black tracking-tight">
                500<span className="text-lg font-bold text-muted">+ users</span>
              </p>
              <div className="mt-4 flex gap-1.5" aria-label="5 permission tiers">
                {Array.from({ length: 5 }).map((_, i) => (
                  <motion.i
                    key={i}
                    className="block h-2 flex-1 origin-left rounded bg-gradient-to-r from-acc to-acc2"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.12 * i, duration: 0.5 }}
                  />
                ))}
              </div>
              <p className="mt-2 font-mono text-[11px] text-dim">5 permission tiers</p>
            </SpotlightCard>
          </Reveal>

          {/* Data */}
          <Reveal className="md:col-span-2 lg:col-span-2" delay={0.12}>
            <SpotlightCard className="h-full">
              <CardHead kind="db" icon={<Database size={18} aria-hidden />} title="Data Layer" sub="SQL & NoSQL" />
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Backend queries optimized for <b className="text-fg">10,000+ record</b> datasets.
              </p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {[...skills.database, "EF Core", "LINQ"].map((t) => (
                  <li key={t} className="chip">{t}</li>
                ))}
              </ul>
            </SpotlightCard>
          </Reveal>

          {/* DevOps */}
          <Reveal className="md:col-span-2 lg:col-span-4">
            <SpotlightCard className="h-full">
              <CardHead
                kind="ops"
                icon={<Rocket size={18} aria-hidden />}
                title="CI/CD & Cloud"
                sub="Jenkins · GitHub Actions · Docker · AWS EC2, S3, Lambda"
                badge={<Badge kind="prod">−40% RELEASE CYCLE</Badge>}
              />
              <Pipeline />
            </SpotlightCard>
          </Reveal>

          {/* Testing */}
          <Reveal className="md:col-span-2 lg:col-span-2" delay={0.08}>
            <SpotlightCard className="flex h-full items-center">
              <div className="flex items-center gap-5">
                <ProgressRing percent={80} gradient={["#8b7cff", "#22d3ee"]}>
                  <div>
                    <span className="text-2xl font-black">80%+</span>
                    <small className="mt-1 block text-[10px] font-semibold text-muted">coverage</small>
                  </div>
                </ProgressRing>
                <div>
                  <h3 className="text-[17px] font-bold">Unit tested</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">Jasmine, Karma &amp; Jest, plus Postman for API contracts.</p>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
