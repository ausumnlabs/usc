import Link from "next/link";
import clsx from "clsx";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <defs>
        <linearGradient id="usc-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F3E3A6" />
          <stop offset="0.5" stopColor="#C9A227" />
          <stop offset="1" stopColor="#A8851A" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="23" fill="#0F2B26" stroke="url(#usc-gold)" strokeWidth="1.5" />
      {/* laurel */}
      <g fill="none" stroke="url(#usc-gold)" strokeWidth="1.4" strokeLinecap="round">
        <path d="M13 31c-2.5-3-3.5-7-2.4-11" />
        <path d="M35 31c2.5-3 3.5-7 2.4-11" />
        <path d="M11.3 26.5c1.6.2 2.8 1 3.4 2.3M10.8 22.4c1.5.4 2.5 1.4 2.9 2.8M36.7 26.5c-1.6.2-2.8 1-3.4 2.3M37.2 22.4c-1.5.4-2.5 1.4-2.9 2.8" />
      </g>
      {/* U / open hands */}
      <path
        d="M18 15v9.5a6 6 0 0 0 12 0V15"
        fill="none"
        stroke="#FFFDF8"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <circle cx="24" cy="13.2" r="2.1" fill="url(#usc-gold)" />
      <path d="M17 35.5h14" stroke="url(#usc-gold)" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export default function Logo({ light = true, className }: { light?: boolean; className?: string }) {
  return (
    <Link href="/" aria-label="USC Foundation — home" className={clsx("group flex items-center gap-3", className)}>
      <LogoMark className="h-10 w-10 shrink-0 transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:rotate-[360deg]" />
      <span className="flex flex-col leading-none">
        <span className={clsx("font-display text-[1.15rem] font-semibold tracking-tight", light ? "text-paper" : "text-forest-900")}>
          USC Foundation
        </span>
        <span className={clsx("mt-1 text-[0.6rem] font-medium tracking-[0.24em] uppercase", light ? "text-gold-400" : "text-gold-600")}>
          Registered Charitable Trust
        </span>
      </span>
    </Link>
  );
}
