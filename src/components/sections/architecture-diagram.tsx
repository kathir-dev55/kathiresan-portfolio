"use client";

import { motion } from "framer-motion";
import { Gauge, Lock, ShieldCheck, Zap } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/cn";

const W = 560;
const H = 430;

const wires = [
  { id: "w1", d: "M280 84 C280 140,150 120,150 176", grad: "gA", pulse: "#c4b5fd", dur: 2.2, begin: 0 },
  { id: "w2", d: "M280 84 C280 140,410 120,410 176", grad: "gB", pulse: "#86efac", dur: 2.2, begin: 0.6 },
  { id: "w3", d: "M150 236 C150 290,80 290,80 330", grad: "gC", pulse: "#7dd3fc", dur: 2, begin: 0.9 },
  { id: "w4", d: "M150 236 C150 290,210 290,210 330", grad: "gC", pulse: "#7dd3fc", dur: 2, begin: 1.3 },
  { id: "w5", d: "M410 236 C410 290,340 290,340 330", grad: "gD", pulse: "#7dd3fc", dur: 2, begin: 1.6 },
  { id: "w6", d: "M410 236 C410 290,470 290,470 330", grad: "gD", pulse: "#7dd3fc", dur: 2, begin: 2 },
];

const stores = [
  { name: "SQL Server", note: "EF Core", x: 21 },
  { name: "MySQL", note: "queries", x: 151 },
  { name: "MongoDB", note: "documents", x: 281 },
  { name: "Redis", note: "caching", x: 411 },
];

function Node({
  style,
  mark,
  markClass,
  title,
  sub,
  glow,
  delay,
}: {
  style: CSSProperties;
  mark: string;
  markClass: string;
  title: string;
  sub: string;
  glow: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className={cn("absolute flex items-center gap-3 rounded-[13px] border bg-[#12141d] px-3 py-2.5", glow)}
      style={style}
    >
      <span className={cn("grid h-[34px] w-[34px] shrink-0 place-items-center rounded-[9px] font-mono text-[10.5px] font-extrabold text-white", markClass)}>
        {mark}
      </span>
      <span>
        <b className="block text-[13.5px] text-[#eceef4]">{title}</b>
        <small className="text-[11px] text-[#8a91a6]">{sub}</small>
      </span>
    </motion.div>
  );
}

function Float({ className, delay, children }: { className: string; delay: number; children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: [0, -8, 0] }}
      transition={{
        opacity: { duration: 0.6, delay },
        y: { duration: 5, repeat: Infinity, ease: "easeInOut", delay },
      }}
      className={cn(
        "absolute z-10 flex items-center gap-3 rounded-2xl border border-white/10 bg-[#10121a]/95 px-4 py-3 shadow-[0_24px_48px_-20px_rgba(0,0,0,.95)] backdrop-blur",
        className,
      )}
    >
      {children}
    </motion.div>
  );
}

/** Animated request-flow diagram: Angular → ASP.NET Core / Node.js → data stores. */
export function ArchitectureDiagram() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setScale(Math.min(1, entry.contentRect.width / W)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="relative mx-auto w-full max-w-[600px]">
      <motion.figure
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="border-beam relative overflow-hidden rounded-[22px] border border-white/10 bg-gradient-to-b from-[#14161f]/95 to-[#0c0d13]/95 shadow-[0_50px_100px_-40px_rgba(0,0,0,.9)]"
        aria-label="Architecture diagram: an Angular single-page app calls ASP.NET Core and Node.js APIs, which use SQL Server, MySQL, MongoDB and Redis. Requests carry a JWT with role claims and are checked against 5 RBAC tiers."
      >
        <div className="flex items-center gap-2.5 border-b border-white/[0.07] px-4 py-3.5 text-xs text-[#8a91a6] sm:px-5">
          <span className="flex items-center gap-1.5 text-[10.5px] font-bold tracking-widest text-emerald-300">
            <span className="relative h-[7px] w-[7px] rounded-full bg-emerald-400">
              <span className="absolute -inset-1 animate-ping rounded-full border-2 border-emerald-400" />
            </span>
            LIVE
          </span>
          <span className="font-mono">request-flow.ts</span>
          <span className="ml-auto hidden font-mono text-[11.5px] sm:inline">
            <span className="font-bold text-cyan-400">GET</span> /api/employees → <b className="text-emerald-400">200 OK</b>
          </span>
        </div>

        <div ref={stageRef} className="px-3 pb-4 pt-2 sm:px-5">
          <div className="mx-auto" style={{ width: W * scale, height: H * scale }}>
            <div className="relative origin-top-left" style={{ width: W, height: H, transform: `scale(${scale})` }}>
              {[
                ["CLIENT", 6],
                ["API LAYER", 150],
                ["DATA", 300],
              ].map(([label, top]) => (
                <span key={label} className="absolute left-0 font-mono text-[9.5px] font-semibold tracking-[0.15em] text-[#596075]" style={{ top: Number(top) }}>
                  {label}
                </span>
              ))}

              <svg className="absolute inset-0" width={W} height={H} viewBox={`0 0 ${W} ${H}`} aria-hidden>
                <defs>
                  <linearGradient id="gA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff3b5c" /><stop offset="1" stopColor="#9b6bff" /></linearGradient>
                  <linearGradient id="gB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff3b5c" /><stop offset="1" stopColor="#5fd068" /></linearGradient>
                  <linearGradient id="gC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9b6bff" /><stop offset="1" stopColor="#38bdf8" /></linearGradient>
                  <linearGradient id="gD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5fd068" /><stop offset="1" stopColor="#38bdf8" /></linearGradient>
                  <filter id="wire-glow"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
                </defs>
                <g fill="none" strokeWidth={1.5} opacity={0.55}>
                  {wires.map((w) => (
                    <motion.path
                      key={w.id}
                      id={w.id}
                      d={w.d}
                      stroke={`url(#${w.grad})`}
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1, delay: 0.6 + w.begin * 0.25 }}
                    />
                  ))}
                </g>
                <g className="packets" fill="none" strokeWidth={2.5} strokeDasharray="14 260" strokeLinecap="round" filter="url(#wire-glow)">
                  {wires.map((w) => (
                    <path key={w.id} d={w.d} stroke={w.pulse}>
                      <animate attributeName="stroke-dashoffset" from="274" to="0" dur={`${w.dur}s`} begin={`${1.2 + w.begin}s`} repeatCount="indefinite" />
                    </path>
                  ))}
                </g>
                <g className="packets" filter="url(#wire-glow)">
                  {[
                    { d: wires[0].d, r: 4, fill: "#fff", dur: 2.2, begin: 1.2 },
                    { d: wires[1].d, r: 4, fill: "#fff", dur: 2.2, begin: 1.8 },
                    { d: wires[2].d, r: 3, fill: "#7dd3fc", dur: 2, begin: 1.5 },
                    { d: wires[5].d, r: 3, fill: "#7dd3fc", dur: 2, begin: 2.2 },
                  ].map((p, i) => (
                    <circle key={i} r={p.r} fill={p.fill} opacity="0">
                      <set attributeName="opacity" to="1" begin={`${p.begin}s`} />
                      <animateMotion dur={`${p.dur}s`} begin={`${p.begin}s`} repeatCount="indefinite" path={p.d} />
                    </circle>
                  ))}
                </g>
              </svg>

              <Node
                style={{ left: 178, top: 26, width: 204 }}
                mark="NG"
                markClass="bg-ng"
                title="Angular 18 SPA"
                sub="RxJS · NgRx · Guards"
                glow="border-ng/45 shadow-[0_0_0_4px_rgba(255,59,92,.06),0_0_40px_-10px_rgba(255,59,92,.6)]"
                delay={0.4}
              />
              <Node
                style={{ left: 52, top: 176, width: 196 }}
                mark="C#"
                markClass="bg-net"
                title="ASP.NET Core API"
                sub="EF Core · LINQ · DI"
                glow="border-net/50 shadow-[0_0_0_4px_rgba(155,107,255,.07),0_0_40px_-10px_rgba(155,107,255,.7)]"
                delay={0.7}
              />
              <Node
                style={{ left: 312, top: 176, width: 196 }}
                mark="JS"
                markClass="bg-node"
                title="Node.js / Express"
                sub="TypeScript · REST"
                glow="border-nodeglow/40 shadow-[0_0_0_4px_rgba(95,208,104,.05),0_0_40px_-12px_rgba(95,208,104,.6)]"
                delay={0.85}
              />
              {stores.map((s, i) => (
                <motion.div
                  key={s.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 1 + i * 0.08 }}
                  className="absolute w-[118px] rounded-[11px] border border-white/10 bg-[#10121a] px-1.5 py-2 text-center text-xs font-semibold text-[#eceef4]"
                  style={{ left: s.x, top: 330 }}
                >
                  {s.name}
                  <small className="mt-0.5 block font-mono text-[10px] font-medium text-[#596075]">{s.note}</small>
                </motion.div>
              ))}
              <span className="absolute left-[150px] top-[116px] flex items-center gap-1.5 rounded-md border border-white/10 bg-[#07080c]/90 px-2 py-1 font-mono text-[10px] font-semibold text-amber-300">
                <Lock size={11} aria-hidden /> Bearer JWT · role claims
              </span>
              <span className="absolute left-[330px] top-[116px] flex items-center gap-1.5 rounded-md border border-white/10 bg-[#07080c]/90 px-2 py-1 font-mono text-[10px] font-semibold text-green-300">
                <ShieldCheck size={11} aria-hidden /> RBAC · 5 tiers
              </span>
            </div>
          </div>
        </div>
      </motion.figure>

      <Float className="-top-12 right-2 sm:-top-14 sm:right-5" delay={1.1}>
        <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-emerald-400/10 text-emerald-400">
          <Zap size={18} aria-hidden />
        </span>
        <span>
          <b className="block text-base font-extrabold text-[#eceef4]">6s → &lt;2s</b>
          <span className="text-[11.5px] text-[#8a91a6]">Page load · 67% faster</span>
        </span>
      </Float>
      <Float className="-bottom-7 left-2 sm:-left-10" delay={1.4}>
        <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-violet-400/15 text-violet-300">
          <Gauge size={18} aria-hidden />
        </span>
        <span>
          <b className="block text-base font-extrabold text-[#eceef4]">54 → 81</b>
          <span className="text-[11.5px] text-[#8a91a6]">Lighthouse score</span>
        </span>
      </Float>
    </div>
  );
}
