import Counter from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";
import clsx from "clsx";

export type Stat = { value: number; suffix?: string; prefix?: string; label: string };

export default function StatsBand({
  items,
  eyebrow,
  dark = false,
  className,
}: {
  items: Stat[];
  eyebrow?: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <section className={clsx("relative py-16 sm:py-20", dark ? "bg-forest-950 text-paper" : "bg-cream", className)}>
      <div className="container-x">
        {eyebrow && (
          <Reveal>
            <p className={clsx("eyebrow mb-10", dark && "eyebrow-light")}>{eyebrow}</p>
          </Reveal>
        )}
        <div className={clsx("grid grid-cols-2 lg:grid-cols-4", items.length === 3 && "lg:grid-cols-3")}>
          {items.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 0.1}
              className={clsx(
                "group relative px-2 py-6 sm:px-8 sm:py-4",
                i % 2 === 1 && "border-l",
                i >= 2 && "border-t lg:border-t-0",
                i > 0 && "lg:border-l",
                dark ? "border-white/10" : "border-forest-900/10",
              )}
            >
              <div
                className={clsx(
                  "font-display text-[2.6rem] leading-none font-medium tracking-tight sm:text-6xl",
                  dark ? "text-paper" : "text-forest-900",
                )}
              >
                <Counter value={s.value} suffix={s.suffix} prefix={s.prefix} />
              </div>
              <div className="mt-4 flex items-center gap-2">
                <span className="h-px w-6 bg-gold-500 transition-all duration-500 group-hover:w-10" />
                <p className={clsx("text-sm font-medium", dark ? "text-white/60" : "text-muted")}>{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
