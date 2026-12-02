import clsx from "clsx";

export default function Marquee({
  items,
  className,
  itemClassName,
  separator = "✦",
}: {
  items: string[];
  className?: string;
  itemClassName?: string;
  separator?: string;
}) {
  const row = [...items, ...items, ...items];
  return (
    <div className={clsx("relative flex overflow-hidden select-none [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]", className)}>
      <div className="flex shrink-0 animate-marquee items-center gap-10 pr-10 hover:[animation-play-state:paused]">
        {[...row, ...row].map((t, i) => (
          <span key={i} className={clsx("flex items-center gap-10 whitespace-nowrap", itemClassName)}>
            {t}
            <span className="text-gold-500 text-[0.6em]">{separator}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
