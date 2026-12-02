"use client";

import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useMemo, useState } from "react";
import clsx from "clsx";
import {
  BookOpen,
  CheckSquare,
  ChevronDown,
  Coins,
  GraduationCap,
  Handshake,
  Newspaper,
  PhoneCall,
  Search,
  Users,
  X,
} from "lucide-react";
import { ancillaryObjects, mainObjects, type AncillaryObject } from "@/lib/data";
import { Reveal, SplitHeading } from "@/components/ui/Reveal";

const ease = [0.22, 1, 0.36, 1] as const;

const iconMap: Record<AncillaryObject["icon"], typeof Users> = {
  users: Users,
  book: BookOpen,
  handshake: Handshake,
  phone: PhoneCall,
  grad: GraduationCap,
  coins: Coins,
  news: Newspaper,
  check: CheckSquare,
};

type Tab = "all" | "main" | "ancillary";

function match(q: string, ...fields: string[]) {
  if (!q) return true;
  return fields.join(" ").toLowerCase().includes(q.toLowerCase().trim());
}

export default function ProgramsExplorer() {
  const [tab, setTab] = useState<Tab>("all");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<string | null>(null);

  const main = useMemo(() => mainObjects.filter((o) => match(query, o.title, o.snippet, o.full, o.tag)), [query]);
  const anc = useMemo(() => ancillaryObjects.filter((o) => match(query, o.title, o.snippet, o.full)), [query]);

  const showMain = tab !== "ancillary";
  const showAnc = tab !== "main";
  const shown = (showMain ? main.length : 0) + (showAnc ? anc.length : 0);
  const total = (showMain ? mainObjects.length : 0) + (showAnc ? ancillaryObjects.length : 0);

  const tabs: { id: Tab; label: string; count: number }[] = [
    { id: "all", label: "All objects", count: 15 },
    { id: "main", label: "Main objects", count: 7 },
    { id: "ancillary", label: "Ancillary objects", count: 8 },
  ];

  return (
    <section id="objects" className="relative bg-paper py-20 sm:py-28">
      {/* Controls */}
      <div className="sticky top-[76px] z-30 mb-14 sm:top-[84px]">
        <div className="container-x">
          <Reveal>
            <div className="flex flex-col gap-3 rounded-[24px] border border-line bg-white/85 p-2.5 shadow-[0_20px_50px_-30px_rgba(15,43,38,0.35)] backdrop-blur-xl md:flex-row md:items-center md:justify-between">
              <LayoutGroup id="tabs">
                <div className="flex gap-1 overflow-x-auto [scrollbar-width:none]">
                  {tabs.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setTab(t.id)}
                      className={clsx(
                        "relative shrink-0 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors sm:px-5",
                        tab === t.id ? "text-paper" : "text-forest-900/70 hover:text-forest-900",
                      )}
                    >
                      {tab === t.id && (
                        <motion.span
                          layoutId="tab-pill"
                          className="absolute inset-0 rounded-full bg-forest-900"
                          transition={{ type: "spring", stiffness: 400, damping: 34 }}
                        />
                      )}
                      <span className="relative flex items-center gap-2">
                        {t.label}
                        <span
                          className={clsx(
                            "rounded-full px-1.5 py-0.5 text-[0.65rem] tabular-nums",
                            tab === t.id ? "bg-gold-500 text-forest-950" : "bg-cream text-forest-900/60",
                          )}
                        >
                          {t.count}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              </LayoutGroup>
              <div className="flex items-center gap-3">
                <label className="relative flex-1 md:w-80 md:flex-none">
                  <span className="sr-only">Search objects</span>
                  <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-forest-900/40" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search — e.g. education, legal, health"
                    className="w-full rounded-full border border-line bg-cream/60 py-2.5 pr-10 pl-11 text-sm transition focus:border-forest-600 focus:bg-white focus:outline-none"
                  />
                  {query && (
                    <button
                      onClick={() => setQuery("")}
                      aria-label="Clear search"
                      className="absolute top-1/2 right-3 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full bg-forest-900/10 text-forest-900"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </label>
                <span className="hidden shrink-0 pr-2 text-xs font-medium text-muted lg:block">
                  Showing <span className="font-semibold text-forest-900">{shown}</span> of {total}
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="container-x">
        <AnimatePresence mode="popLayout">
          {showMain && (
            <motion.div
              key="main"
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease }}
              className="mb-24"
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div className="max-w-2xl">
                  <span className="eyebrow">A. Main Objects</span>
                  <SplitHeading
                    text="What we *exist to do*"
                    className="mt-4 text-4xl leading-tight font-medium text-forest-900 sm:text-5xl"
                  />
                </div>
                <p className="max-w-md leading-relaxed text-muted">
                  The core purposes the Trust was formed for — the reason our teams show up in a village, a courtroom, a
                  shelter, or a clinic. Tap any card to read the full object.
                </p>
              </div>

              <motion.div layout className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <AnimatePresence mode="popLayout">
                  {main.map((o) => {
                    const idx = mainObjects.indexOf(o) + 1;
                    const isOpen = open === o.title;
                    return (
                      <motion.article
                        layout
                        key={o.title}
                        initial={{ opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.94 }}
                        transition={{ duration: 0.5, ease }}
                        className="group flex flex-col overflow-hidden rounded-[28px] border border-line bg-white transition-shadow duration-500 hover:shadow-[0_40px_80px_-40px_rgba(15,43,38,0.45)]"
                      >
                        <div className="relative aspect-[16/10] overflow-hidden">
                          <Image
                            src={o.image}
                            alt={o.title}
                            fill
                            sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                            className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-forest-950/70 via-transparent to-transparent" />
                          <span className="absolute top-4 left-4 rounded-full bg-paper/90 px-3 py-1 text-xs font-semibold text-forest-900 backdrop-blur">
                            {o.tag}
                          </span>
                          <span className="absolute right-5 bottom-3 font-display text-5xl text-white/80 italic">
                            {String(idx).padStart(2, "0")}
                          </span>
                        </div>
                        <div className="flex flex-1 flex-col p-7">
                          <h3 className="text-[1.45rem] leading-tight font-medium text-forest-900">{o.title}</h3>
                          <p className="mt-3 leading-relaxed text-muted">{o.snippet}</p>
                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.5, ease }}
                                className="overflow-hidden"
                              >
                                <p className="mt-4 border-l-2 border-gold-500 pl-4 leading-relaxed text-charcoal">{o.full}</p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                          <button
                            onClick={() => setOpen(isOpen ? null : o.title)}
                            aria-expanded={isOpen}
                            className="mt-auto flex items-center gap-2 pt-6 text-sm font-semibold text-forest-700"
                          >
                            <span className="grid h-8 w-8 place-items-center rounded-full bg-cream transition-colors group-hover:bg-gold-500 group-hover:text-forest-950">
                              <ChevronDown className={clsx("h-4 w-4 transition-transform duration-500", isOpen && "rotate-180")} />
                            </span>
                            {isOpen ? "Show less" : "Read the full object"}
                          </button>
                        </div>
                      </motion.article>
                    );
                  })}
                </AnimatePresence>
              </motion.div>
              {main.length === 0 && <Empty label="main" />}
            </motion.div>
          )}

          {showAnc && (
            <motion.div
              key="anc"
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease }}
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div className="max-w-2xl">
                  <span className="eyebrow">B. Ancillary / Incidental Objects</span>
                  <SplitHeading
                    text="How we *go about it*"
                    className="mt-4 text-4xl leading-tight font-medium text-forest-900 sm:text-5xl"
                  />
                </div>
                <p className="max-w-md leading-relaxed text-muted">
                  The operating tools, partnerships and channels that support the main objects above and let the Trust work
                  further and more responsibly.
                </p>
              </div>

              <motion.div layout className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                <AnimatePresence mode="popLayout">
                  {anc.map((o) => {
                    const Icon = iconMap[o.icon];
                    const idx = ancillaryObjects.indexOf(o) + 1;
                    const isOpen = open === o.title;
                    const featured = !!o.image;
                    return (
                      <motion.article
                        layout
                        key={o.title}
                        initial={{ opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.94 }}
                        transition={{ duration: 0.5, ease }}
                        className={clsx(
                          "group relative flex flex-col overflow-hidden rounded-[24px] border p-6 transition-all duration-500 hover:-translate-y-1",
                          featured
                            ? "border-transparent bg-forest-900 text-paper sm:col-span-2 sm:row-span-2"
                            : "border-line bg-white hover:border-forest-900/30 hover:shadow-[0_30px_60px_-35px_rgba(15,43,38,0.45)]",
                        )}
                      >
                        {featured && o.image && (
                          <>
                            <Image src={o.image} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover opacity-35 transition-transform duration-[1.2s] group-hover:scale-105" />
                            <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/70 to-forest-900/30" />
                          </>
                        )}
                        <div className="relative flex items-start justify-between">
                          <span
                            className={clsx(
                              "grid h-12 w-12 place-items-center rounded-2xl transition-colors duration-500",
                              featured ? "bg-gold-500 text-forest-950" : "bg-cream text-forest-700 group-hover:bg-forest-900 group-hover:text-gold-400",
                            )}
                          >
                            <Icon className="h-5 w-5" strokeWidth={1.7} />
                          </span>
                          <span className={clsx("font-display text-2xl italic", featured ? "text-white/40" : "text-forest-900/20")}>
                            B{idx}
                          </span>
                        </div>
                        <div className={clsx("relative", featured && "mt-auto pt-24")}>
                          {featured && (
                            <span className="mb-3 inline-block rounded-full bg-white/10 px-3 py-1 text-[0.7rem] font-semibold tracking-wider text-gold-300 uppercase backdrop-blur">
                              Featured
                            </span>
                          )}
                          <h3 className={clsx("mt-6 font-medium leading-tight", featured ? "text-3xl sm:text-4xl" : "text-xl text-forest-900")}>
                            {o.title}
                          </h3>
                          <p className={clsx("mt-3 text-[0.95rem] leading-relaxed", featured ? "max-w-md text-white/75" : "text-muted")}>
                            {o.snippet}
                          </p>
                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.p
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.5, ease }}
                                className={clsx("overflow-hidden text-[0.95rem] leading-relaxed", featured ? "text-white/90" : "text-charcoal")}
                              >
                                <span className="mt-4 block border-l-2 border-gold-500 pl-4">{o.full}</span>
                              </motion.p>
                            )}
                          </AnimatePresence>
                          <button
                            onClick={() => setOpen(isOpen ? null : o.title)}
                            aria-expanded={isOpen}
                            className={clsx("mt-5 flex items-center gap-1.5 text-sm font-semibold", featured ? "text-gold-300" : "text-forest-700")}
                          >
                            {isOpen ? "Show less" : "Read more"}
                            <ChevronDown className={clsx("h-4 w-4 transition-transform duration-500", isOpen && "rotate-180")} />
                          </button>
                        </div>
                      </motion.article>
                    );
                  })}
                </AnimatePresence>
              </motion.div>
              {anc.length === 0 && <Empty label="ancillary" />}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function Empty({ label }: { label: string }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="mt-6 rounded-[24px] border border-dashed border-line bg-cream/50 px-6 py-14 text-center text-muted"
    >
      No {label} objects match that search.
    </motion.div>
  );
}
