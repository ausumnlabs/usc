"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useState } from "react";
import clsx from "clsx";
import { pillars } from "@/lib/data";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Pillars() {
  const [active, setActive] = useState(0);
  return (
    <section className="bg-paper py-6 sm:py-10">
      <div className="container-x">
        <div className="flex flex-col gap-3 lg:h-[560px] lg:flex-row">
          {pillars.map((p, i) => (
            <motion.button
              key={p.label}
              type="button"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease, delay: i * 0.1 }}
              className={clsx(
                "group relative h-[260px] overflow-hidden rounded-[28px] text-left transition-[flex-grow] duration-700 ease-[cubic-bezier(.22,1,.36,1)] sm:h-[340px] lg:h-full",
                active === i ? "lg:flex-[2.4]" : "lg:flex-1",
              )}
            >
              <Image
                src={p.image}
                alt={p.label}
                fill
                sizes="(min-width:1024px) 50vw, 100vw"
                className={clsx(
                  "object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(.22,1,.36,1)]",
                  active === i ? "scale-100" : "scale-110",
                )}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8">
                <div>
                  <span className="font-sans text-xs font-semibold tracking-[0.22em] text-gold-400">0{i + 1}</span>
                  <h3 className="mt-2 text-2xl leading-tight font-medium text-paper sm:text-3xl">{p.label}</h3>
                </div>
                <span
                  className={clsx(
                    "grid h-12 w-12 shrink-0 place-items-center rounded-full border border-white/30 text-paper transition-all duration-500",
                    active === i ? "rotate-0 bg-gold-500 border-gold-500 text-forest-950" : "-rotate-45",
                  )}
                >
                  →
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
