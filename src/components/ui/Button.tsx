"use client";

import Link from "next/link";
import { motion, useMotionValue, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import clsx from "clsx";
import { useRef, type ReactNode } from "react";

type Variant = "gold" | "dark" | "light" | "outline" | "outline-light";

const styles: Record<Variant, string> = {
  gold: "bg-gold-500 text-forest-950 hover:bg-gold-400 shadow-[0_10px_30px_-10px_rgba(201,162,39,0.7)]",
  dark: "bg-forest-900 text-paper hover:bg-forest-800 shadow-[0_10px_30px_-12px_rgba(15,43,38,0.7)]",
  light: "bg-paper text-forest-900 hover:bg-white",
  outline: "border border-forest-900/20 text-forest-900 hover:border-forest-900 hover:bg-forest-900 hover:text-paper",
  "outline-light": "border border-white/25 text-paper hover:border-gold-400 hover:text-gold-300",
};

export default function Button({
  href,
  children,
  variant = "gold",
  className,
  icon = true,
  external,
  magnetic = true,
  onClick,
  type,
}: {
  href?: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  icon?: boolean | ReactNode;
  external?: boolean;
  magnetic?: boolean;
  onClick?: () => void;
  type?: "button" | "submit";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 15, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 15, mass: 0.4 });

  const onMove = (e: React.PointerEvent) => {
    if (!magnetic || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.25);
    y.set((e.clientY - r.top - r.height / 2) * 0.35);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const cls = clsx(
    "group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3.5 text-[0.92rem] font-semibold tracking-tight transition-colors duration-300",
    styles[variant],
    className,
  );

  const inner = (
    <>
      <span className="relative z-10">{children}</span>
      {icon && (
        <span className="relative z-10 grid h-6 w-6 place-items-center overflow-hidden rounded-full bg-current/10">
          {icon === true ? (
            <span className="relative block h-3.5 w-3.5">
              <ArrowUpRight className="absolute inset-0 h-3.5 w-3.5 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-4 group-hover:translate-x-4" />
              <ArrowUpRight className="absolute inset-0 h-3.5 w-3.5 -translate-x-4 translate-y-4 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-0 group-hover:translate-y-0" />
            </span>
          ) : (
            icon
          )}
        </span>
      )}
    </>
  );

  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy }}
      onPointerMove={onMove}
      onPointerLeave={reset}
      className="inline-block"
    >
      {href ? (
        external ? (
          <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
            {inner}
          </a>
        ) : (
          <Link href={href} className={cls}>
            {inner}
          </Link>
        )
      ) : (
        <button type={type ?? "button"} onClick={onClick} className={cls}>
          {inner}
        </button>
      )}
    </motion.div>
  );
}
