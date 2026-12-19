"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

/** Types and deletes each word in turn. Server-renders the first word; screen readers get the full list. */
export function TypingText({ words }: { words: readonly string[] }) {
  const reduce = useReducedMotion();
  const [text, setText] = useState(words[0] ?? "");

  useEffect(() => {
    if (reduce || words.length < 2) return;
    let w = 0;
    let i = words[0].length;
    let deleting = true;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const word = words[w];
      if (deleting) {
        i -= 1;
        setText(word.slice(0, i));
        if (i === 0) {
          deleting = false;
          w = (w + 1) % words.length;
        }
      } else {
        i += 1;
        setText(words[w].slice(0, i));
        if (i === words[w].length) {
          deleting = true;
          timer = setTimeout(tick, 1600);
          return;
        }
      }
      timer = setTimeout(tick, deleting ? 45 : 95);
    };

    timer = setTimeout(tick, 2000);
    return () => clearTimeout(timer);
  }, [reduce, words]);

  return (
    <span className="inline-flex items-center rounded-lg border border-net/30 bg-net/[0.12] px-2.5 py-1 font-mono font-semibold text-fg">
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden className="min-h-[1.2em]">
        {text}
      </span>
      <span aria-hidden className="ml-0.5 inline-block h-5 w-0.5 animate-blink bg-acc" />
    </span>
  );
}
