"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Copy, CornerDownLeft, Download, Mail, Moon, Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { nav, profile } from "@/data/profile";
import { useUi } from "@/components/providers";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { cn } from "@/lib/cn";

type Action = { id: string; label: string; group: string; icon: ReactNode; run: () => void };

export function CommandPalette() {
  const { paletteOpen, setPaletteOpen, toggleTheme } = useUi();
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const [toast, setToast] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const restoreFocus = useRef<HTMLElement | null>(null);

  const close = () => setPaletteOpen(false);

  const actions = useMemo<Action[]>(() => {
    const go = (id: string) => () => {
      close();
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    };
    const list: Action[] = nav.map((n) => ({
      id: `go-${n.id}`,
      label: `Go to ${n.label}`,
      group: "Navigate",
      icon: <ArrowRight size={16} />,
      run: go(n.id),
    }));
    list.push(
      {
        id: "resume",
        label: "Download resume",
        group: "Actions",
        icon: <Download size={16} />,
        run: () => {
          close();
          const a = document.createElement("a");
          a.href = profile.resume;
          a.download = "";
          a.click();
        },
      },
      {
        id: "copy-email",
        label: "Copy email address",
        group: "Actions",
        icon: <Copy size={16} />,
        run: () => {
          navigator.clipboard?.writeText(profile.email).then(
            () => setToast("Email copied"),
            () => setToast(profile.email),
          );
        },
      },
      {
        id: "email",
        label: "Send an email",
        group: "Actions",
        icon: <Mail size={16} />,
        run: () => {
          close();
          window.location.href = `mailto:${profile.email}`;
        },
      },
      {
        id: "theme",
        label: "Toggle light / dark theme",
        group: "Actions",
        icon: <Moon size={16} />,
        run: () => {
          toggleTheme();
          close();
        },
      },
    );
    if (profile.github)
      list.push({ id: "gh", label: "Open GitHub", group: "Links", icon: <GithubIcon size={16} />, run: () => window.open(profile.github, "_blank", "noopener") });
    if (profile.linkedin)
      list.push({ id: "li", label: "Open LinkedIn", group: "Links", icon: <LinkedinIcon size={16} />, run: () => window.open(profile.linkedin, "_blank", "noopener") });
    return list;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? actions.filter((a) => a.label.toLowerCase().includes(q)) : actions;
  }, [actions, query]);

  useEffect(() => setIndex(0), [query]);

  useEffect(() => {
    if (paletteOpen) {
      restoreFocus.current = document.activeElement as HTMLElement | null;
      setQuery("");
      setToast("");
      document.body.style.overflow = "hidden";
      requestAnimationFrame(() => inputRef.current?.focus());
    } else {
      document.body.style.overflow = "";
      restoreFocus.current?.focus?.();
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [paletteOpen]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[index]?.run();
    }
  };

  let lastGroup = "";

  return (
    <AnimatePresence>
      {paletteOpen && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-start justify-center bg-black/55 px-4 pt-[14vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && close()}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-line2 bg-card shadow-2xl"
            onKeyDown={onKeyDown}
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <Search size={17} className="text-dim" aria-hidden />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search…"
                aria-label="Search commands"
                aria-controls="palette-list"
                aria-activedescendant={filtered[index] ? `cmd-${filtered[index].id}` : undefined}
                className="h-14 flex-1 bg-transparent text-[15px] text-fg outline-none placeholder:text-dim"
              />
              <kbd className="rounded-md border border-line2 px-1.5 py-0.5 font-mono text-[11px] text-dim">Esc</kbd>
            </div>
            <ul id="palette-list" role="listbox" className="max-h-[340px] overflow-y-auto p-2">
              {filtered.length === 0 && <li className="px-3 py-8 text-center text-sm text-dim">No results</li>}
              {filtered.map((a, i) => {
                const header = a.group !== lastGroup;
                lastGroup = a.group;
                return (
                  <li key={a.id} role="presentation">
                    {header && <div className="px-3 pb-1 pt-3 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-dim">{a.group}</div>}
                    <div
                      id={`cmd-${a.id}`}
                      role="option"
                      aria-selected={i === index}
                      onMouseEnter={() => setIndex(i)}
                      onClick={() => a.run()}
                      className={cn(
                        "flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm",
                        i === index ? "bg-acc/[0.12] text-fg" : "text-muted",
                      )}
                    >
                      <span className={i === index ? "text-acc" : "text-dim"}>{a.icon}</span>
                      {a.label}
                      {i === index && <CornerDownLeft size={14} className="ml-auto text-dim" aria-hidden />}
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="flex items-center justify-between border-t border-line px-4 py-2.5 text-[11.5px] text-dim">
              <span>↑↓ to navigate · Enter to select</span>
              <span aria-live="polite" className="font-medium text-ok">
                {toast}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
