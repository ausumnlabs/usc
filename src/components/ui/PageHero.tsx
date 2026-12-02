"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";
import { SplitHeading } from "./Reveal";

const ease = [0.22, 1, 0.36, 1] as const;

export default function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
  children,
  badge,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  image: string;
  imageAlt: string;
  children?: ReactNode;
  badge?: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="grain relative overflow-hidden bg-forest-900 pt-32 pb-20 text-paper sm:pt-40 lg:pt-44 lg:pb-28">
      {/* ambient orbs */}
      <div aria-hidden className="pointer-events-none absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full bg-forest-600/40 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute -right-20 bottom-0 h-[380px] w-[380px] rounded-full bg-gold-500/15 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_30%_40%,#000_20%,transparent_70%)]" />

      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <motion.div style={{ y: textY, opacity: fade }}>
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.1 }}
            className="eyebrow eyebrow-light"
          >
            {eyebrow}
          </motion.span>
          <SplitHeading
            as="h1"
            animateOnMount
            delay={0.2}
            text={title}
            className="mt-6 text-balance text-[2.5rem] leading-[1.04] font-medium sm:text-6xl lg:text-[4.4rem]"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.6 }}
            className="mt-7 max-w-xl text-pretty text-base leading-relaxed text-white/70 sm:text-lg"
          >
            {intro}
          </motion.p>
          {children && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease, delay: 0.75 }}
              className="mt-9 flex flex-wrap gap-3"
            >
              {children}
            </motion.div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, clipPath: "inset(18% 18% 18% 18% round 32px)" }}
          animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 32px)" }}
          transition={{ duration: 1.4, ease, delay: 0.25 }}
          className="relative aspect-[4/5] w-full overflow-hidden rounded-[32px] sm:aspect-[16/11] lg:aspect-[4/5]"
        >
          <motion.div style={{ y: imgY, scale: imgScale }} className="absolute inset-0">
            <Image src={image} alt={imageAlt} fill priority sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950/70 via-transparent to-transparent" />
          {badge && <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6">{badge}</div>}
        </motion.div>
      </div>
    </section>
  );
}
