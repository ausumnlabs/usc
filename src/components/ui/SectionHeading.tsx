import clsx from "clsx";
import { Reveal, SplitHeading } from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  light = false,
  className,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={clsx("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <Reveal>
        <span className={clsx("eyebrow", light && "eyebrow-light", align === "center" && "justify-center")}>{eyebrow}</span>
      </Reveal>
      <SplitHeading
        text={title}
        className={clsx(
          "mt-5 text-balance text-[2.1rem] leading-[1.08] font-medium sm:text-5xl lg:text-[3.4rem]",
          light ? "text-paper" : "text-forest-900",
        )}
      />
      {intro && (
        <Reveal delay={0.15}>
          <p className={clsx("mt-6 text-pretty text-base leading-relaxed sm:text-lg", light ? "text-white/70" : "text-muted")}>{intro}</p>
        </Reveal>
      )}
    </div>
  );
}
