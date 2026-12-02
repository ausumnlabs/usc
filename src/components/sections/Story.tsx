import { quote, story } from "@/lib/data";
import ParallaxImage from "@/components/ui/ParallaxImage";
import { Reveal, SplitHeading } from "@/components/ui/Reveal";
import { Quote } from "lucide-react";

export default function Story() {
  return (
    <section className="relative bg-cream py-24 sm:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="relative lg:sticky lg:top-28 lg:self-start">
          <div className="relative">
            <ParallaxImage
              src="/images/edu-coaching.jpg"
              alt="A teacher guiding underprivileged children during a free community coaching class"
              className="aspect-[4/5] rounded-[32px] sm:aspect-[5/4] lg:aspect-[4/5]"
            />
            <Reveal delay={0.2} className="absolute -right-3 -bottom-8 w-[55%] sm:-right-8">
              <ParallaxImage
                src="/images/edu-scholar.jpg"
                alt="A young student holding notebooks in a sunlit school courtyard"
                strength={18}
                className="aspect-square rounded-[24px] border-[6px] border-cream shadow-2xl"
                sizes="30vw"
              />
            </Reveal>
            <Reveal delay={0.35} className="absolute top-6 -left-3 sm:-left-6">
              <div className="rounded-2xl bg-forest-900 px-5 py-4 text-paper shadow-2xl">
                <p className="font-display text-4xl leading-none font-medium">
                  18<span className="text-gold-400">yrs</span>
                </p>
                <p className="mt-1 text-xs text-white/60">on the same street</p>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="pt-6 lg:pt-0">
          <Reveal>
            <span className="eyebrow">Our story</span>
          </Reveal>
          <SplitHeading
            text="Started on one street, *still walking it.*"
            className="mt-5 text-balance text-[2.1rem] leading-[1.08] font-medium text-forest-900 sm:text-5xl lg:text-[3.4rem]"
          />
          <div className="mt-10 space-y-6">
            {story.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className={i === 0 ? "text-lg leading-relaxed text-charcoal sm:text-xl first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-7xl first-letter:leading-[0.85] first-letter:text-forest-700" : "leading-relaxed text-muted sm:text-lg"}>
                  {p}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <figure className="relative mt-14 overflow-hidden rounded-[28px] bg-forest-900 p-8 text-paper sm:p-10">
              <div aria-hidden className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-gold-500/20 blur-3xl" />
              <Quote className="h-10 w-10 text-gold-400" strokeWidth={1.2} />
              <blockquote className="relative mt-5 font-display text-2xl leading-snug italic sm:text-[1.9rem]">
                &ldquo;{quote.text}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 text-sm text-white/60">
                <span className="h-px w-8 bg-gold-400" /> {quote.author}
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
