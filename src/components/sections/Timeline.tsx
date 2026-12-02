"use client";

import { motion, useScroll } from "motion/react";
import { useRef } from "react";
import { timeline } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });

  return (
    <section className="relative bg-cream py-24 sm:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading eyebrow="How we've grown" title="From one act of care to a *registered trust*" />
        </div>

        <div ref={ref} className="relative pl-10 sm:pl-16">
          <div className="absolute top-2 bottom-2 left-[11px] w-px bg-forest-900/15 sm:left-[19px]" />
          <motion.div
            style={{ scaleY: scrollYProgress }}
            className="absolute top-2 bottom-2 left-[11px] w-px origin-top bg-gradient-to-b from-gold-500 to-forest-600 sm:left-[19px]"
          />
          <ol className="space-y-14 sm:space-y-20">
            {timeline.map((t, i) => (
              <motion.li
                key={t.when}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.9, ease }}
                className="relative"
              >
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.2 }}
                  className="absolute top-1 -left-10 grid h-6 w-6 place-items-center rounded-full border-4 border-cream bg-gold-500 ring-1 ring-gold-500/40 sm:-left-16 sm:h-10 sm:w-10"
                >
                  <span className="hidden font-display text-xs font-semibold text-forest-950 sm:block">{i + 1}</span>
                </motion.span>
                <span className="inline-block rounded-full bg-forest-900 px-3.5 py-1 text-xs font-semibold tracking-[0.16em] text-gold-300 uppercase">
                  {t.when}
                </span>
                <h3 className="mt-4 text-2xl leading-tight font-medium text-forest-900 sm:text-[2rem]">{t.title}</h3>
                <p className="mt-3 max-w-xl leading-relaxed text-muted sm:text-lg">{t.body}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
