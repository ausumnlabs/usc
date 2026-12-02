import { commitments } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { Compass, Flame, HandHeart } from "lucide-react";

const icons = [Compass, Flame, HandHeart];

export default function Commitments() {
  return (
    <section className="relative overflow-hidden bg-paper py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute top-0 right-0 h-[500px] w-[500px] translate-x-1/3 -translate-y-1/3 rounded-full bg-sage blur-[100px]" />
      <div className="container-x relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow="Who we are" title="Three commitments guide *every decision* we make." />
        </div>

        <Stagger className="mt-16 grid gap-5 md:grid-cols-3" stagger={0.14}>
          {commitments.map((c, i) => {
            const Icon = icons[i];
            return (
              <StaggerItem key={c.kicker}>
                <article className="card-sheen group relative flex h-full flex-col rounded-[28px] border border-line bg-white p-8 transition-all duration-500 hover:-translate-y-2 hover:border-forest-900 hover:bg-forest-900 hover:shadow-[0_40px_80px_-40px_rgba(15,43,38,0.6)] sm:p-10">
                  <div className="flex items-start justify-between">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-cream text-forest-700 transition-colors duration-500 group-hover:bg-gold-500 group-hover:text-forest-950">
                      <Icon className="h-6 w-6" strokeWidth={1.6} />
                    </span>
                    <span className="font-display text-6xl leading-none font-light text-forest-900/10 italic transition-colors duration-500 group-hover:text-gold-400/30">
                      {c.numeral}
                    </span>
                  </div>
                  <p className="mt-10 text-xs font-semibold tracking-[0.22em] text-gold-600 uppercase transition-colors group-hover:text-gold-400">
                    {c.numeral}. {c.kicker}
                  </p>
                  <h3 className="mt-3 text-2xl leading-tight font-medium text-forest-900 transition-colors duration-500 group-hover:text-paper sm:text-[1.7rem]">
                    {c.title}
                  </h3>
                  <p className="mt-4 leading-relaxed text-muted transition-colors duration-500 group-hover:text-white/70">{c.body}</p>
                </article>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
