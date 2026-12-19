import { Fragment } from "react";

/** Renders text, turning **segments** into bold emphasis. */
export function Rich({ text, strongClass = "font-semibold text-fg" }: { text: string; strongClass?: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className={strongClass}>
            {part}
          </strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
