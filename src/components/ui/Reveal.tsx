"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  once?: boolean;
  as?: "div" | "section" | "li" | "article" | "span" | "p";
};

export function Reveal({ children, className, delay = 0, y = 32, x = 0, once = true, as = "div" }: RevealProps) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </Comp>
  );
}

const container: Variants = {
  hidden: {},
  show: (stagger: number = 0.1) => ({ transition: { staggerChildren: stagger, delayChildren: 0.05 } }),
};

const item: Variants = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease } },
};

export function Stagger({
  children,
  className,
  stagger = 0.1,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
}) {
  return (
    <motion.div
      className={className}
      variants={container}
      custom={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={item}>
      {children}
    </motion.div>
  );
}

/** Word-by-word masked headline reveal. Wrap words in *asterisks* to accent them. */
export function SplitHeading({
  text,
  className,
  accentClassName = "italic gold-gradient-text",
  delay = 0,
  as = "h2",
  animateOnMount = false,
}: {
  text: string;
  className?: string;
  accentClassName?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3";
  animateOnMount?: boolean;
}) {
  const Tag = motion[as];
  const tokens = text.split(" ");
  let accent = false;
  const words = tokens.map((raw) => {
    let w = raw;
    const starts = w.startsWith("*");
    if (starts) {
      accent = true;
      w = w.slice(1);
    }
    const ends = w.endsWith("*") || w.replace(/[.,!?;:]$/, "").endsWith("*");
    const isAccent = accent;
    if (ends) {
      w = w.replace("*", "");
      accent = false;
    }
    return { w, isAccent };
  });

  const trigger = animateOnMount
    ? { animate: "show" as const }
    : { whileInView: "show" as const, viewport: { once: true, margin: "-60px" } };

  return (
    <Tag
      className={className}
      initial="hidden"
      {...trigger}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: delay } } }}
      aria-label={text.replaceAll("*", "")}
    >
      {words.map(({ w, isAccent }, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
          <motion.span
            className={`inline-block ${isAccent ? accentClassName : ""}`}
            variants={{
              hidden: { y: "110%", rotate: 4 },
              show: { y: "0%", rotate: 0, transition: { duration: 0.95, ease } },
            }}
          >
            {w}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
