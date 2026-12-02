"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { GraduationCap, HeartHandshake, ShieldCheck } from "lucide-react";
import Button from "@/components/ui/Button";
import { SplitHeading } from "@/components/ui/Reveal";
import Marquee from "@/components/ui/Marquee";

const ease = [0.22, 1, 0.36, 1] as const;

function RotatingBadge() {
  const text = "GIVE TODAY · GIVE DIGNITY · GIVE HOPE · ";
  return (
    <div className="relative grid h-28 w-28 place-items-center rounded-full bg-gold-500 text-forest-950 shadow-2xl sm:h-32 sm:w-32">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-spin-slow">
        <defs>
          <path id="circle" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
        </defs>
        <text className="fill-forest-950 text-[9.2px] font-semibold tracking-[0.18em]">
          <textPath href="#circle">{text}</textPath>
        </text>
      </svg>
      <HeartHandshake className="h-8 w-8" strokeWidth={1.6} />
    </div>
  );
}

export default function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yBig = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const ySmall = useTransform(scrollYProgress, [0, 1], ["0%", "-34%"]);
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="grain relative overflow-hidden bg-forest-900 text-paper">
      <div aria-hidden className="pointer-events-none absolute -top-48 -left-40 h-[640px] w-[640px] rounded-full bg-forest-600/50 blur-[140px]" />
      <div aria-hidden className="pointer-events-none absolute top-1/3 -right-40 h-[520px] w-[520px] rounded-full bg-gold-500/15 blur-[140px]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_25%_35%,#000_15%,transparent_65%)]" />

      <div className="container-x relative grid min-h-[100svh] items-center gap-14 pt-32 pb-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:pt-36 lg:pb-24">
        <motion.div style={{ y: yText, opacity: fade }} className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.2 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 py-1.5 pr-4 pl-1.5 text-xs font-medium text-white/80 backdrop-blur"
          >
            <span className="flex items-center gap-1.5 rounded-full bg-gold-500 px-2.5 py-1 font-semibold text-forest-950">
              <ShieldCheck className="h-3.5 w-3.5" /> 80G
            </span>
            Registered Charitable Trust
          </motion.div>

          <SplitHeading
            as="h1"
            animateOnMount
            delay={0.35}
            text="Building an *educated society* for those who cannot afford an education."
            className="mt-8 text-balance text-[2.7rem] leading-[1.02] font-medium sm:text-6xl lg:text-[4.6rem] xl:text-[5.1rem]"
          />

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 0.9 }}
            className="mt-8 max-w-xl text-pretty text-base leading-relaxed text-white/70 sm:text-lg"
          >
            USC Foundation&apos;s first priority is giving free education, books, learning centres, and mentorship to
            children and youth who would otherwise be left out of classrooms—backed by legal aid, elder care, and
            disaster relief for their families.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 1.05 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <Button href="/donate">Give Today</Button>
            <Button href="/programs" variant="outline-light">
              See Our Work
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.3 }}
            className="mt-12 flex items-center gap-4"
          >
            <div className="flex -space-x-3">
              {["/images/edu-hero.jpg", "/images/edu-scholar.jpg", "/images/edu-coaching.jpg"].map((s) => (
                <span key={s} className="relative h-11 w-11 overflow-hidden rounded-full border-2 border-forest-900">
                  <Image src={s} alt="" fill sizes="44px" className="object-cover" />
                </span>
              ))}
              <span className="grid h-11 w-11 place-items-center rounded-full border-2 border-forest-900 bg-gold-500 text-xs font-bold text-forest-950">
                3.2K+
              </span>
            </div>
            <p className="text-sm leading-snug text-white/60">
              <span className="font-semibold text-paper">Learners supported &amp; mentored</span>
              <br />
              free coaching, scholarships &amp; books
            </p>
          </motion.div>
        </motion.div>

        {/* Collage */}
        <div className="relative mx-auto h-[480px] w-full max-w-[560px] sm:h-[600px] lg:h-[660px]">
          <motion.div
            style={{ y: yBig }}
            initial={{ opacity: 0, clipPath: "inset(100% 0% 0% 0% round 200px 200px 28px 28px)" }}
            animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 200px 200px 28px 28px)" }}
            transition={{ duration: 1.5, ease, delay: 0.3 }}
            className="absolute top-0 right-0 h-[82%] w-[72%] overflow-hidden"
          >
            <motion.div
              initial={{ scale: 1.3 }}
              animate={{ scale: 1 }}
              transition={{ duration: 2, ease, delay: 0.3 }}
              className="absolute inset-0"
            >
              <Image
                src="/images/edu-hero.jpg"
                alt="Smiling Indian school children writing in notebooks in a sunlit classroom"
                fill
                priority
                sizes="(min-width:1024px) 30vw, 70vw"
                className="object-cover object-center"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950/50 to-transparent" />
          </motion.div>

          <motion.div
            style={{ y: ySmall }}
            initial={{ opacity: 0, clipPath: "inset(0% 100% 0% 0% round 28px)" }}
            animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 28px)" }}
            transition={{ duration: 1.4, ease, delay: 0.7 }}
            className="absolute bottom-[4%] left-0 h-[46%] w-[48%] overflow-hidden border-[6px] border-forest-900"
          >
            <Image
              src="/images/edu-scholar.jpg"
              alt="A young Indian student holding books and smiling in a sunlit courtyard"
              fill
              priority
              sizes="(min-width:1024px) 22vw, 50vw"
              className="object-cover object-top"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.6, rotate: -30 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.1, ease, delay: 1.2 }}
            className="absolute top-[6%] left-[6%] sm:top-[8%] sm:left-[10%]"
          >
            <RotatingBadge />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease, delay: 1.4 }}
            className="absolute right-0 bottom-0 sm:-right-4"
          >
            <div className="animate-float flex items-center gap-3 rounded-2xl border border-white/15 bg-forest-950/70 p-3.5 pr-5 shadow-2xl backdrop-blur-xl">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold-500/15 text-gold-400">
                <GraduationCap className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-xl leading-none font-semibold">Education First</p>
                <p className="mt-1 text-xs text-white/60">Free learning, books &amp; mentorship</p>
              </div>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6, duration: 1 }}
            className="absolute right-[4%] top-[70%] hidden rounded-full bg-paper px-4 py-2 text-xs font-semibold text-forest-900 shadow-xl sm:block"
          >
            Educating every overlooked child ♥
          </motion.p>
        </div>
      </div>

      <div className="relative border-t border-white/10 bg-forest-950/40 py-6 backdrop-blur">
        <Marquee
          items={[
            "Education for All",
            "Community Learning Centres",
            "Scholarships & Books",
            "Skill Development",
            "Legal Aid & Awareness",
            "Elder Care & Relief",
          ]}
          itemClassName="font-display text-2xl italic text-white/80 sm:text-3xl"
        />
      </div>
    </section>
  );
}
