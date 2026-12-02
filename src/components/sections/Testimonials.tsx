"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { testimonials } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Testimonials() {
  const [[index, dir], setState] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);
  const t = testimonials[index];

  const go = (d: number) =>
    setState(([i]) => [(i + d + testimonials.length) % testimonials.length, d]);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => go(1), 7000);
    return () => clearInterval(id);
  }, [paused, index]);

  return (
    <section
      className="grain relative overflow-hidden bg-forest-900 py-24 text-paper sm:py-32"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-forest-600/40 blur-[140px]" />
      <span aria-hidden className="pointer-events-none absolute -top-10 left-4 font-display text-[18rem] leading-none text-white/[0.04] sm:left-16 sm:text-[26rem]">
        &ldquo;
      </span>

      <div className="container-x relative">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <span className="eyebrow eyebrow-light justify-center">In their words</span>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 text-sm text-white/60">What our programs mean, from the people in them</p>
          </Reveal>

          <div className="relative mt-12 min-h-[300px] sm:min-h-[260px]">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.figure
                key={index}
                custom={dir}
                initial={{ opacity: 0, x: dir * 60, filter: "blur(8px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, x: dir * -60, filter: "blur(8px)" }}
                transition={{ duration: 0.7, ease }}
              >
                <blockquote className="text-balance font-display text-2xl leading-snug font-light sm:text-4xl lg:text-[2.6rem]">
                  &ldquo;{t.text}&rdquo;
                </blockquote>
                <figcaption className="mt-10 flex items-center justify-center gap-4">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-gold-300 to-gold-600 font-display text-lg font-semibold text-forest-950">
                    {t.initials}
                  </span>
                  <span className="text-left">
                    <span className="block font-semibold">{t.role}</span>
                    <span className="block text-sm text-white/55">{t.meta}</span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-12 flex items-center justify-center gap-6">
            <button
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="grid h-12 w-12 place-items-center rounded-full border border-white/20 transition hover:border-gold-400 hover:bg-gold-500 hover:text-forest-950"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  aria-label={`Show testimonial ${i + 1}`}
                  onClick={() => setState([i, i > index ? 1 : -1])}
                  className="relative h-1.5 w-10 overflow-hidden rounded-full bg-white/15"
                >
                  {i === index && (
                    <motion.span
                      key={`${index}-${paused}`}
                      initial={{ scaleX: paused ? 1 : 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: paused ? 0 : 7, ease: "linear" }}
                      className="absolute inset-0 origin-left bg-gold-400"
                    />
                  )}
                </button>
              ))}
            </div>
            <button
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="grid h-12 w-12 place-items-center rounded-full border border-white/20 transition hover:border-gold-400 hover:bg-gold-500 hover:text-forest-950"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
