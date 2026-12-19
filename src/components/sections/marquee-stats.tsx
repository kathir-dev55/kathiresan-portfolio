import { marquee, stats } from "@/data/profile";
import { Counter } from "@/components/ui/counter";

export function TechMarquee() {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-11 pr-11" aria-hidden={hidden || undefined}>
      {marquee.map((t) => (
        <li key={t.name} className="flex items-center gap-2.5 whitespace-nowrap text-[15px] font-semibold text-fg/70">
          <i className="block h-2 w-2 rotate-45 rounded-[2px]" style={{ background: t.color }} />
          {t.name}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee-mask group flex h-16 items-center overflow-hidden border-y border-line bg-bg2" aria-label="Technologies I work with">
      <div className="flex animate-marquee group-hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

export function Stats() {
  return (
    <div className="container-x">
      <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`flex flex-col-reverse border-line py-8 sm:py-10 ${i > 0 ? "lg:border-l lg:pl-8" : ""} ${i % 2 === 1 ? "border-l pl-6 sm:border-l-0 sm:pl-0" : ""}`}
          >
            <dt className="mt-1 text-[13.5px] text-muted">{s.label}</dt>
            <dd className="text-[40px] font-black tracking-[-0.05em] sm:text-[46px]">
              <Counter to={s.value} />
              {s.suffix && <span className="text-gradient-acc">{s.suffix}</span>}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
