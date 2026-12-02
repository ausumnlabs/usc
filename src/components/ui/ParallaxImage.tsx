"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import clsx from "clsx";

export default function ParallaxImage({
  src,
  alt,
  className,
  strength = 12,
  priority,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  imgClassName,
}: {
  src: string;
  alt: string;
  className?: string;
  strength?: number;
  priority?: boolean;
  sizes?: string;
  imgClassName?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`]);

  return (
    <div ref={ref} className={clsx("relative overflow-hidden", className)}>
      <motion.div style={{ y }} className="absolute inset-[-16%_0]">
        <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className={clsx("object-cover", imgClassName)} />
      </motion.div>
    </div>
  );
}
