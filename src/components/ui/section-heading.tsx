import type { ReactNode } from "react";
import { Reveal } from "./reveal";

type Props = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  aside?: ReactNode;
};

export function SectionHeading({ index, eyebrow, title, aside }: Props) {
  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
      <Reveal>
        <span className="eyebrow">
          {index} · {eyebrow}
        </span>
        <h2 className="mt-5 text-4xl font-extrabold leading-[1.06] tracking-[-0.04em] sm:text-5xl">{title}</h2>
      </Reveal>
      {aside && <Reveal delay={0.1}>{aside}</Reveal>}
    </div>
  );
}
