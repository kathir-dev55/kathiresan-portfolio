import type { Config } from "tailwindcss";

const rgb = (v: string) => `rgb(var(${v}) / <alpha-value>)`;

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: rgb("--bg"),
        bg2: rgb("--bg2"),
        card: rgb("--card"),
        card2: rgb("--card2"),
        tile: rgb("--tile"),
        fg: rgb("--fg"),
        muted: rgb("--muted"),
        dim: rgb("--dim"),
        acc: rgb("--acc"),
        acc2: rgb("--acc2"),
        ok: rgb("--ok"),
        warn: rgb("--warn"),
        line: "var(--line)",
        line2: "var(--line2)",
        ng: "#ff3b5c",
        net: "#9b6bff",
        node: "#3c873a",
        nodeglow: "#5fd068",
        db: "#38bdf8",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "Segoe UI", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "Consolas", "monospace"],
      },
      keyframes: {
        marquee: { to: { transform: "translateX(-50%)" } },
        drift: { to: { transform: "translate(80px, 40px) scale(1.15)" } },
        ping: { "0%": { opacity: "0.8", transform: "scale(0.6)" }, "100%": { opacity: "0", transform: "scale(1.9)" } },
        blink: { "50%": { opacity: "0" } },
        "fade-up": { from: { opacity: "0", transform: "translateY(18px)" }, to: { opacity: "1", transform: "none" } },
        load: { from: { width: "0%" }, to: { width: "100%" } },
        grow: { from: { transform: "scaleY(0.6)" } },
        bob: { "50%": { transform: "translateY(-8px)" } },
      },
      animation: {
        marquee: "marquee 45s linear infinite",
        drift: "drift 14s ease-in-out infinite alternate",
        "drift-slow": "drift 18s ease-in-out infinite alternate-reverse",
        ping: "ping 1.8s ease-out infinite",
        blink: "blink 1s steps(1) infinite",
        "fade-up": "fade-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) both",
        load: "load 1.6s ease-in-out infinite",
        grow: "grow 3s ease-in-out infinite alternate",
        bob: "bob 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
