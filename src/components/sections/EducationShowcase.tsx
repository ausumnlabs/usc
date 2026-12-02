"use client";

import Image from "next/image";
import { AnimatePresence, motion, useMotionTemplate, useMotionValue } from "motion/react";
import { useState, type MouseEvent } from "react";
import clsx from "clsx";
import { Award, BookOpen, Compass, GraduationCap, Presentation, Sparkles } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

const ease = [0.22, 1, 0.36, 1] as const;

const initiatives = [
  {
    id: "coaching",
    icon: Presentation,
    badge: "Daily Batches",
    title: "Free Teacher Coaching Classes",
    subtitle: "Dedicated teachers, small batches, zero fees.",
    description:
      "Qualified teachers and local mentors run structured evening and weekend coaching classes for students from Class 1 to 12—covering Maths, Science, English, and board-exam preparation for families who cannot afford private tuition.",
    stat: "180+",
    statLabel: "Weekly coaching hours",
    image: "/images/edu-coaching.jpg",
    highlights: [
      "Small-batch personal attention from caring teachers",
      "Board exam & foundation test preparation",
      "Safe, well-lit neighbourhood learning spaces",
    ],
  },
  {
    id: "scholarships",
    icon: Award,
    badge: "Fee Support",
    title: "Scholarships & School Fee Aid",
    subtitle: "No bright student should ever drop out because of fees.",
    description:
      "We directly fund school tuition, examination fees, and college bridge scholarships for underprivileged and first-generation learners—ensuring financial hardship never cuts a child's education short.",
    stat: "100%",
    statLabel: "Direct fee & scholar tracking",
    image: "/images/edu-scholar.jpg",
    highlights: [
      "Annual school & board-exam fee sponsorship",
      "Direct institutional payment with full transparency",
      "Continued academic mentoring through graduation",
    ],
  },
  {
    id: "kits",
    icon: BookOpen,
    badge: "Every Academic Year",
    title: "Textbooks, Notebooks & Study Kits",
    subtitle: "Walking into class prepared and with dignity.",
    description:
      "Every enrolled learner receives a complete study kit—textbooks, notebooks, geometry boxes, school bags, and uniforms—so children enter their classrooms confident and ready to learn.",
    stat: "3,200+",
    statLabel: "Students & kits supported",
    image: "/images/edu-hero.jpg",
    highlights: [
      "Complete subject textbooks & stationery packs",
      "School bags, uniforms & seasonal essentials",
      "Community reading corners & reference libraries",
    ],
  },
  {
    id: "mentorship",
    icon: Compass,
    badge: "Future Ready",
    title: "Skill Building & Career Mentorship",
    subtitle: "From the classroom to a dignified livelihood.",
    description:
      "Beyond school exams, we equip older students with spoken English, digital literacy, vocational skills, and career counselling so first-generation learners can step into higher education and meaningful careers.",
    stat: "40+",
    statLabel: "Communities reached",
    image: "/images/skill.jpg",
    highlights: [
      "Digital literacy & practical vocational workshops",
      "One-on-one college & career guidance",
      "Parent counselling to keep girls & youth in school",
    ],
  },
];

function SpotlightCard({
  active,
  onClick,
  icon: Icon,
  badge,
  title,
  subtitle,
  index,
}: {
  active: boolean;
  onClick: () => void;
  icon: typeof GraduationCap;
  badge: string;
  title: string;
  subtitle: string;
  index: number;
}) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const onMove = (e: MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };

  const glow = useMotionTemplate`radial-gradient(240px circle at ${mx}px ${my}px, rgba(201,162,39,0.22), transparent 75%)`;

  return (
    <motion.button
      type="button"
      onClick={onClick}
      onMouseMove={onMove}
      whileHover={{ x: 6 }}
      transition={{ duration: 0.35, ease }}
      className={clsx(
        "group relative w-full overflow-hidden rounded-[24px] border p-5 text-left transition-colors duration-500 sm:p-6",
        active
          ? "border-gold-400/50 bg-forest-900 text-paper shadow-[0_24px_60px_-28px_rgba(15,43,38,0.7)]"
          : "border-line bg-white text-forest-900 hover:border-forest-900/30",
      )}
    >
      <motion.span
        aria-hidden
        style={{ background: glow }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
      <div className="relative flex items-start gap-4">
        <span
          className={clsx(
            "grid h-12 w-12 shrink-0 place-items-center rounded-2xl transition-colors duration-500",
            active ? "bg-gold-500 text-forest-950" : "bg-cream text-forest-700 group-hover:bg-forest-900 group-hover:text-gold-400",
          )}
        >
          <Icon className="h-5 w-5" strokeWidth={1.7} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <span
              className={clsx(
                "text-[0.68rem] font-semibold tracking-[0.2em] uppercase",
                active ? "text-gold-300" : "text-gold-600",
              )}
            >
              0{index + 1} · {badge}
            </span>
            {active && (
              <motion.span
                layoutId="edu-active-dot"
                className="h-2 w-2 rounded-full bg-gold-400"
                transition={{ type: "spring", stiffness: 380, damping: 28 }}
              />
            )}
          </div>
          <h3 className="mt-1.5 font-display text-xl leading-snug font-medium sm:text-[1.35rem]">{title}</h3>
          <p className={clsx("mt-1 text-sm leading-relaxed", active ? "text-white/70" : "text-muted")}>{subtitle}</p>
        </div>
      </div>
    </motion.button>
  );
}

export default function EducationShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = initiatives[activeIndex];

  return (
    <section className="relative overflow-hidden bg-cream py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/4 h-[460px] w-[460px] rounded-full bg-gold-400/15 blur-[130px]"
      />

      <div className="container-x relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Our First Priority · Shiksha"
            title="Free coaching, scholarships & *quality education* for every overlooked child."
            intro="We exist first and foremost to build an educated society—reaching children and youth who cannot afford schooling with dedicated teachers, coaching batches, scholarships, and study kits."
          />
          <Reveal delay={0.2} className="shrink-0">
            <Button href="/donate#education-first">Sponsor a Student</Button>
          </Reveal>
        </div>

        <div className="mt-14 grid items-start gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
          {/* Interactive selector stack */}
          <div className="space-y-3.5">
            {initiatives.map((item, idx) => (
              <SpotlightCard
                key={item.id}
                index={idx}
                active={idx === activeIndex}
                onClick={() => setActiveIndex(idx)}
                icon={item.icon}
                badge={item.badge}
                title={item.title}
                subtitle={item.subtitle}
              />
            ))}
          </div>

          {/* Animated stage */}
          <div className="relative overflow-hidden rounded-[32px] border border-line bg-forest-950 text-paper shadow-[0_40px_100px_-45px_rgba(15,43,38,0.65)]">
            <div className="relative aspect-[16/11] w-full overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, scale: 1.09, clipPath: "inset(0% 0% 100% 0%)" }}
                  animate={{ opacity: 1, scale: 1, clipPath: "inset(0% 0% 0% 0%)" }}
                  exit={{ opacity: 0, scale: 1.03 }}
                  transition={{ duration: 0.75, ease }}
                  className="absolute inset-0"
                >
                  <Image
                    src={current.image}
                    alt={current.title}
                    fill
                    sizes="(min-width:1024px) 52vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/35 to-transparent" />
                </motion.div>
              </AnimatePresence>

              {/* Floating metric pill */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${current.id}-stat`}
                  initial={{ opacity: 0, y: 16, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.92 }}
                  transition={{ duration: 0.45, ease }}
                  className="absolute right-5 bottom-5 rounded-2xl border border-white/15 bg-forest-950/75 px-4 py-3 backdrop-blur-xl"
                >
                  <p className="font-display text-2xl leading-none font-semibold text-gold-400 sm:text-3xl">
                    {current.stat}
                  </p>
                  <p className="mt-1 text-[0.72rem] text-white/75">{current.statLabel}</p>
                </motion.div>
              </AnimatePresence>

              <span className="absolute top-5 left-5 inline-flex items-center gap-1.5 rounded-full bg-gold-500 px-3.5 py-1.5 text-xs font-semibold text-forest-950 shadow-lg">
                <Sparkles className="h-3.5 w-3.5" /> {current.badge}
              </span>
            </div>

            <div className="p-7 sm:p-9">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${current.id}-body`}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.5, ease }}
                >
                  <h3 className="font-display text-2xl leading-tight font-medium sm:text-3xl">{current.title}</h3>
                  <p className="mt-3 leading-relaxed text-white/75">{current.description}</p>
                  <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-6 text-sm text-white/85">
                    {current.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-3">
                        <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold-500/20 text-gold-400">
                          <GraduationCap className="h-3 w-3" />
                        </span>
                        {h}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
