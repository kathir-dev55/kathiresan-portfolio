"use client";

import { motion } from "framer-motion";
import { ArrowRight, Lock } from "lucide-react";
import { caseStudies, featuredProject } from "@/data/profile";
import { GithubIcon } from "@/components/ui/brand-icons";
import { Reveal } from "@/components/ui/reveal";
import { Rich } from "@/components/ui/rich";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { cn } from "@/lib/cn";

const endpoints = [
  { m: "GET", p: "/api/employees", c: "bg-sky-400/[0.12] text-sky-300" },
  { m: "GET", p: "/api/employees/{id}", c: "bg-sky-400/[0.12] text-sky-300" },
  { m: "POST", p: "/api/employees", c: "bg-emerald-400/[0.12] text-emerald-300" },
  { m: "PUT", p: "/api/employees/{id}", c: "bg-amber-400/[0.12] text-amber-300" },
  { m: "DELETE", p: "/api/employees/{id}", c: "bg-red-400/[0.12] text-red-300" },
];

const tones: Record<string, string> = { ok: "text-ok", acc: "text-acc", acc2: "text-acc2" };

function Preview({ kind }: { kind: (typeof caseStudies)[number]["key"] }) {
  if (kind === "compliance")
    return (
      <div className="screen h-36 rounded-xl bg-[radial-gradient(circle_at_80%_0%,rgba(255,59,92,.15),transparent_60%)] p-3.5">
        <div className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-8 flex-1 rounded-lg border border-white/[0.07] bg-[#161a24]" />
          ))}
        </div>
        <div className="mt-3 space-y-2">
          {[90, 76, 84, 70].map((w, i) => (
            <motion.span
              key={i}
              className={cn("block h-[7px] rounded", i === 2 ? "bg-ng/40" : "bg-[#232837]")}
              initial={{ width: 0 }}
              whileInView={{ width: `${w}%` }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i, duration: 0.6 }}
            />
          ))}
        </div>
      </div>
    );
  if (kind === "dashboards")
    return (
      <div className="screen h-36 rounded-xl bg-[radial-gradient(circle_at_20%_0%,rgba(34,211,238,.14),transparent_60%)] p-3.5">
        <span className="block h-[7px] w-2/5 rounded bg-[#232837]" />
        <div className="mt-3 flex h-[84px] items-end gap-1.5" aria-hidden>
          {[45, 70, 55, 85, 62, 95, 74, 58].map((h, i) => (
            <i
              key={i}
              className="block flex-1 origin-bottom animate-grow rounded-t bg-gradient-to-b from-cyan-400 to-cyan-400/15"
              style={{ height: `${h}%`, animationDelay: `${-0.4 * i}s` }}
            />
          ))}
        </div>
      </div>
    );
  return (
    <div className="screen flex h-36 items-center justify-center gap-5 rounded-xl bg-[radial-gradient(circle_at_50%_0%,rgba(139,124,255,.16),transparent_60%)]">
      <div className="text-center">
        <div className="font-mono text-[10px] text-[#596075]">AngularJS</div>
        <div className="text-4xl font-black text-red-400">54</div>
      </div>
      <ArrowRight className="text-violet-400" size={26} aria-hidden />
      <div className="text-center">
        <div className="font-mono text-[10px] text-[#596075]">Angular 15</div>
        <div className="text-4xl font-black text-emerald-400">81</div>
      </div>
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="border-t border-line py-24 lg:py-28">
      <div className="container-x">
        <SectionHeading
          index="03"
          eyebrow="Featured projects"
          title={
            <>
              Built, shipped <span className="text-dim">&amp; measured.</span>
            </>
          }
        />

        <Reveal className="mt-12">
          <article className="card grid overflow-hidden border-net/30 lg:grid-cols-[1fr_1.05fr]">
            <div className="p-7 sm:p-10">
              <span className="inline-flex rounded-full border border-net/30 bg-net/[0.12] px-2.5 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-wide text-violet-400">
                {featuredProject.label}
              </span>
              <h3 className="mt-4 text-[28px] font-extrabold tracking-[-0.03em] sm:text-3xl">{featuredProject.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{featuredProject.description}</p>
              <ul className="mt-5 space-y-2.5">
                {featuredProject.points.map((p) => (
                  <li key={p} className="relative pl-5 text-[14.3px] leading-relaxed text-muted before:absolute before:left-0.5 before:top-[9px] before:h-1.5 before:w-1.5 before:rotate-45 before:rounded-[2px] before:bg-acc">
                    <Rich text={p} />
                  </li>
                ))}
              </ul>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {featuredProject.stack.map((t) => (
                  <li key={t} className="mono-chip">{t}</li>
                ))}
              </ul>
              {featuredProject.repo && (
                <a
                  href={featuredProject.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex h-10 items-center gap-2 rounded-[10px] border border-line2 px-4 text-[13px] font-semibold transition-colors hover:border-acc/40"
                >
                  <GithubIcon size={16} /> Source code
                </a>
              )}
            </div>

            <div className="border-t border-white/[0.07] bg-[#0b0c12] bg-[radial-gradient(circle_at_80%_0%,rgba(155,107,255,.18),transparent_60%)] p-5 sm:p-7 lg:border-l lg:border-t-0">
              <div className="overflow-hidden rounded-[14px] border border-white/10 bg-[#0e1017]">
                <div className="flex items-center gap-2 border-b border-white/[0.07] px-3.5 py-2.5 font-mono text-xs text-[#8a91a6]">
                  <span className="flex gap-1.5" aria-hidden>
                    {[0, 1, 2].map((i) => (
                      <i key={i} className="block h-2 w-2 rounded-full bg-[#2b3040]" />
                    ))}
                  </span>
                  <span className="ml-2 truncate">EmployeeManagement.API · v1</span>
                  <span className="ml-auto flex items-center gap-1 text-amber-300">
                    <Lock size={12} aria-hidden /> Authorize
                  </span>
                </div>
                <ul className="space-y-1.5 p-3.5">
                  {endpoints.map((e, i) => (
                    <motion.li
                      key={e.m + e.p}
                      initial={{ opacity: 0, x: 12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.08 * i, duration: 0.45 }}
                      className="flex items-center gap-2.5 rounded-[9px] border border-white/[0.06] bg-[#0b0c12] px-3 py-2 font-mono text-[11.5px] text-[#c9cfdd] transition-colors hover:border-sky-400/35 sm:text-xs"
                    >
                      <span className={cn("w-[52px] shrink-0 rounded py-0.5 text-center text-[10.5px] font-bold", e.c)}>{e.m}</span>
                      <span className="truncate">{e.p}</span>
                      <Lock size={13} className="ml-auto shrink-0 text-amber-400" aria-label="Requires JWT" />
                    </motion.li>
                  ))}
                </ul>
                <div className="mx-3.5 mb-3.5 rounded-[10px] border border-white/[0.06] bg-[#090a0f] px-3.5 py-3 font-mono text-[11.5px] leading-[1.7] text-[#aab1c4]">
                  <span className="text-emerald-400">200 OK</span> · application/json
                  <br />
                  {"{ "}
                  <span className="tk-s">&quot;id&quot;</span>: 1, <span className="tk-s">&quot;name&quot;</span>: <span className="tk-s">&quot;…&quot;</span>,{" "}
                  <span className="tk-s">&quot;department&quot;</span>: <span className="tk-s">&quot;…&quot;</span>
                  {" }"}
                </div>
              </div>
              <pre className="screen mt-3.5 overflow-x-auto rounded-xl p-4 font-mono text-[12px] leading-[1.8]">
                <code>
                  <span className="tk-a">[Authorize(Roles = &quot;Admin&quot;)]</span>{"\n"}
                  <span className="tk-a">[HttpDelete(&quot;{"{id}"}&quot;)]</span>{"\n"}
                  <span className="tk-k">public async</span> <span className="tk-t">Task</span>&lt;<span className="tk-t">IActionResult</span>&gt; <span className="tk-f">Delete</span>(<span className="tk-k">int</span> id) =&gt; …
                </code>
              </pre>
              <p className="mt-2 text-[11px] text-[#596075]">Routes &amp; snippets illustrate the CRUD + JWT design described in the resume.</p>
            </div>
          </article>
        </Reveal>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {caseStudies.map((c, i) => (
            <Reveal key={c.key} delay={0.08 * i}>
              <SpotlightCard className="h-full p-5">
                <Preview kind={c.key} />
                <p className="mt-4 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-dim">{c.tag}</p>
                <h3 className="mt-1.5 text-[17px] font-bold tracking-tight">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{c.text}</p>
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  {c.metrics.map((m) => (
                    <div key={m.label} className="rounded-xl border border-line bg-fg/[0.025] px-3 py-2.5">
                      <b className={cn("block text-xl font-extrabold", "tone" in m ? tones[m.tone] : "")}>{m.value}</b>
                      <span className="text-[11.5px] text-muted">{m.label}</span>
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
