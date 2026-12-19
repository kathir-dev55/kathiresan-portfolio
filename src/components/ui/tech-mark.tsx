import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const styles = {
  ng: "bg-ng",
  net: "bg-net",
  node: "bg-node",
  db: "bg-db",
  sec: "bg-gradient-to-br from-amber-400 to-orange-500 text-[#07080c]",
  ops: "bg-rose-600",
} as const;

export type TechKind = keyof typeof styles;

const labels: Partial<Record<TechKind, string>> = { ng: "NG", net: "C#", node: "JS" };

/** Small coloured square used as a technology marker. */
export function TechMark({ kind, size = 40, children }: { kind: TechKind; size?: number; children?: ReactNode }) {
  return (
    <span
      aria-hidden
      className={cn("grid shrink-0 place-items-center rounded-[11px] font-mono font-extrabold text-white", styles[kind])}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.27) }}
    >
      {children ?? labels[kind]}
    </span>
  );
}
