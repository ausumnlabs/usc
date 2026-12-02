"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { Heart, Mail, Phone } from "lucide-react";
import Logo from "./Logo";
import { nav, site } from "@/lib/data";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Header() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > 400 && y > prev && !open);
  });

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    if (open) lenis?.stop();
    else lenis?.start();
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: hidden ? -120 : 0, opacity: 1 }}
        transition={{ duration: 0.6, ease }}
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4"
      >
        <div
          className={clsx(
            "mx-auto flex max-w-[1320px] items-center justify-between rounded-full border px-4 transition-all duration-500 sm:px-6",
            scrolled
              ? "border-white/10 bg-forest-950/80 py-2.5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.5)] backdrop-blur-xl"
              : "border-transparent bg-transparent py-4",
          )}
        >
          <Logo />

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={clsx(
                  "relative rounded-full px-4 py-2 text-[0.9rem] font-medium transition-colors",
                  isActive(item.href) ? "text-forest-950" : "text-white/75 hover:text-white",
                )}
              >
                {isActive(item.href) && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-gold-400"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{item.label}</span>
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/donate"
              className="hidden items-center gap-2 rounded-full bg-gold-500 px-5 py-2.5 text-sm font-semibold text-forest-950 transition hover:bg-gold-400 sm:inline-flex"
            >
              <Heart className="h-4 w-4 fill-current" /> Donate
            </Link>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="relative grid h-11 w-11 place-items-center rounded-full border border-white/15 text-paper lg:hidden"
            >
              <span className="sr-only">Menu</span>
              <span
                className={clsx(
                  "absolute h-[1.5px] w-5 bg-current transition-all duration-500",
                  open ? "rotate-45" : "-translate-y-[4px]",
                )}
              />
              <span
                className={clsx(
                  "absolute h-[1.5px] w-5 bg-current transition-all duration-500",
                  open ? "-rotate-45" : "translate-y-[4px]",
                )}
              />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            initial={{ clipPath: "circle(0% at calc(100% - 44px) 40px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 44px) 40px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 44px) 40px)" }}
            transition={{ duration: 0.8, ease }}
            className="grain fixed inset-0 z-40 flex flex-col overflow-y-auto bg-forest-950 px-6 pt-28 pb-10 text-paper lg:hidden"
          >
            <div aria-hidden className="pointer-events-none absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-gold-500/20 blur-[100px]" />
            <nav className="relative flex flex-col" aria-label="Mobile">
              {nav.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, ease, delay: 0.2 + i * 0.06 }}
                  className="border-b border-white/10"
                >
                  <Link
                    href={item.href}
                    className={clsx(
                      "flex items-baseline justify-between py-4 font-display text-4xl sm:text-5xl",
                      isActive(item.href) ? "text-gold-400 italic" : "text-paper",
                    )}
                  >
                    {item.label}
                    <span className="font-sans text-xs tracking-widest text-white/40">0{i + 1}</span>
                  </Link>
                </motion.div>
              ))}
            </nav>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.55, duration: 0.5 }}
              className="relative mt-auto space-y-5 pt-10"
            >
              <Link
                href="/donate"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gold-500 py-4 font-semibold text-forest-950"
              >
                <Heart className="h-4 w-4 fill-current" /> Give Today
              </Link>
              <div className="flex flex-col gap-3 text-sm text-white/70">
                <a href={`mailto:${site.email}`} className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-gold-400" /> {site.email}
                </a>
                <a href={site.phoneHref} className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-gold-400" /> {site.phone}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
