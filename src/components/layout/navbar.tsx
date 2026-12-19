"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Download, Menu, Moon, Search, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { nav, profile } from "@/data/profile";
import { useUi } from "@/components/providers";
import { cn } from "@/lib/cn";

function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string>("");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

const ids = nav.map((n) => n.id);

export function Navbar() {
  const { theme, toggleTheme, setPaletteOpen } = useUi();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(ids);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <motion.div
        aria-hidden
        className="absolute left-0 top-0 z-10 h-0.5 w-full origin-left bg-gradient-to-r from-acc to-acc2 shadow-[0_0_12px_rgb(var(--acc))]"
        style={{ scaleX: progress }}
      />
      <nav
        aria-label="Primary"
        className={cn(
          "border-b transition-colors duration-300",
          scrolled || menuOpen ? "border-line bg-bg/75 backdrop-blur-xl" : "border-transparent bg-transparent",
        )}
      >
        <div className="container-x flex h-[72px] items-center justify-between gap-4">
          <a href="#home" className="flex items-center gap-3" aria-label={`${profile.name} — home`}>
            <span className="grid h-9 w-9 place-items-center rounded-[11px] bg-[conic-gradient(from_200deg,rgb(var(--acc)),rgb(var(--acc2)),rgb(var(--acc)))] text-[13px] font-black text-[#07080c]">
              KS
            </span>
            <span className="leading-tight">
              <span className="block text-[15px] font-bold">{profile.name}</span>
              <span className="block text-[11.5px] font-medium text-dim">Full-Stack · Angular · .NET</span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 rounded-xl border border-line bg-fg/[0.015] p-1 text-sm text-muted lg:flex">
            {nav.map((item) => (
              <li key={item.id} className="relative">
                {active === item.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-lg bg-fg/[0.07]"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? "true" : undefined}
                  className={cn("relative block rounded-lg px-3.5 py-1.5 transition-colors hover:text-fg", active === item.id && "text-fg")}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="hidden h-[38px] w-48 items-center gap-2.5 rounded-[10px] border border-line2 pl-3 pr-2 text-[13px] text-dim transition-colors hover:border-acc/40 hover:text-muted md:flex"
              aria-label="Open command palette (Ctrl K)"
            >
              <Search size={15} aria-hidden />
              Jump to…
              <kbd className="ml-auto rounded-md border border-line2 bg-fg/[0.03] px-1.5 py-0.5 font-mono text-[11px] font-semibold text-muted">
                Ctrl K
              </kbd>
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              className="grid h-[38px] w-[38px] place-items-center rounded-[10px] border border-line2 text-muted transition-colors hover:text-fg"
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {theme === "dark" ? <Moon size={17} aria-hidden /> : <Sun size={17} aria-hidden />}
                </motion.span>
              </AnimatePresence>
            </button>
            <a
              href="#contact"
              className="hidden h-[38px] items-center rounded-[10px] bg-gradient-to-br from-acc to-[#6d5dfc] px-4 text-[13px] font-semibold text-white shadow-[0_8px_30px_-8px_rgb(var(--acc)/0.8)] transition-transform hover:-translate-y-0.5 sm:inline-flex"
            >
              Hire me
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              className="grid h-[38px] w-[38px] place-items-center rounded-[10px] border border-line2 text-muted lg:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              {menuOpen ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden border-t border-line lg:hidden"
            >
              <ul className="container-x flex flex-col gap-1 py-4">
                {nav.map((item, i) => (
                  <motion.li key={item.id} initial={{ x: -12, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.04 * i }}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => setMenuOpen(false)}
                      className={cn("block rounded-lg px-3 py-3 text-base font-medium", active === item.id ? "bg-fg/[0.06] text-fg" : "text-muted")}
                    >
                      {item.label}
                    </a>
                  </motion.li>
                ))}
                <li className="mt-2 flex gap-2">
                  <a href={profile.resume} download className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-line2 py-3 text-sm font-semibold">
                    <Download size={16} aria-hidden /> Resume
                  </a>
                  <a
                    href="#contact"
                    onClick={() => setMenuOpen(false)}
                    className="flex flex-1 items-center justify-center rounded-xl bg-gradient-to-br from-acc to-[#6d5dfc] py-3 text-sm font-semibold text-white"
                  >
                    Hire me
                  </a>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
