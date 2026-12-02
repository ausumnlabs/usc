import clsx from "clsx";
import { trustees } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

export default function Trustees({ withBio = false, eyebrow = "The people behind it", title = "Our *trustees*" }: { withBio?: boolean; eyebrow?: string; title?: string }) {
  return (
    <section className="relative bg-paper py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading eyebrow={eyebrow} title={title} />
        <Stagger className="mt-14 grid max-w-4xl gap-6 sm:grid-cols-2" stagger={0.1}>
          {trustees.map((t, i) => (
            <StaggerItem key={t.name}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-line bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:border-transparent hover:shadow-[0_40px_80px_-40px_rgba(15,43,38,0.5)]">
                <div aria-hidden className="absolute inset-x-0 top-0 h-28 bg-gradient-to-br from-cream to-sage transition-all duration-700 group-hover:h-full group-hover:from-forest-900 group-hover:to-forest-700" />
                <div className="relative">
                  <div className="relative h-24 w-24">
                    <span className="absolute inset-0 rounded-full border border-dashed border-gold-500/60 transition-transform duration-[2s] group-hover:rotate-180" />
                    <span className="absolute inset-2 grid place-items-center rounded-full bg-forest-900 font-display text-4xl font-medium text-gold-400 italic shadow-xl transition-colors duration-500 group-hover:bg-gold-500 group-hover:text-forest-950">
                      {t.name[0]}
                    </span>
                  </div>
                  <p className="mt-6 text-xs font-semibold tracking-[0.2em] text-gold-600 uppercase transition-colors group-hover:text-gold-400">
                    {t.role}
                  </p>
                  <h3 className="mt-2 text-3xl font-medium text-forest-900 transition-colors duration-500 group-hover:text-paper">{t.name}</h3>
                  {withBio && (
                    <p className="mt-4 text-[0.95rem] leading-relaxed text-muted transition-colors duration-500 group-hover:text-white/70">{t.bio}</p>
                  )}
                  <span className={clsx("mt-6 block font-display text-sm text-forest-900/30 transition-colors group-hover:text-white/30")}>
                    Trustee · 0{i + 1}
                  </span>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
