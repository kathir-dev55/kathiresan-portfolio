import { ImageResponse } from "next/og";
import { profile, site } from "@/data/profile";

export const dynamic = "force-static";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const chips = [
  { label: "Angular", color: "#ff3b5c" },
  { label: "ASP.NET Core", color: "#9b6bff" },
  { label: "Node.js", color: "#5fd068" },
];

const stats = [
  ["4+", "years"],
  ["20+", "REST APIs"],
  ["500+", "users"],
  ["67%", "faster loads"],
];

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          backgroundColor: "#07080c",
          backgroundImage:
            "radial-gradient(circle at 20% 0%, rgba(139,124,255,.35), transparent 55%), radial-gradient(circle at 100% 100%, rgba(34,211,238,.2), transparent 50%)",
          color: "#eceef4",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "linear-gradient(135deg,#8b7cff,#22d3ee)",
              color: "#07080c",
              fontSize: 26,
              fontWeight: 900,
            }}
          >
            KS
          </div>
          <div style={{ fontSize: 26, color: "#8a91a6" }}>{`${profile.shortLocation} · Portfolio`}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, fontWeight: 900, letterSpacing: -4, lineHeight: 1 }}>{profile.name}</div>
          <div style={{ fontSize: 40, color: "#b9bfd0", marginTop: 18 }}>Full-Stack Developer</div>
          <div style={{ display: "flex", gap: 14, marginTop: 30 }}>
            {chips.map((c) => (
              <div
                key={c.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "12px 22px",
                  borderRadius: 14,
                  border: "1px solid rgba(255,255,255,.14)",
                  background: "rgba(255,255,255,.04)",
                  fontSize: 28,
                  fontWeight: 700,
                }}
              >
                <div style={{ width: 14, height: 14, borderRadius: 4, background: c.color }} />
                {c.label}
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", gap: 56 }}>
          {stats.map(([v, l]) => (
            <div key={l} style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
              <span style={{ fontSize: 44, fontWeight: 900 }}>{v}</span>
              <span style={{ fontSize: 24, color: "#8a91a6" }}>{l}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
