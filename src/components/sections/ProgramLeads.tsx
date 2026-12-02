import Image from "next/image";
import { programLeads } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

export default function ProgramLeads() {
  return (
    <section className="relative bg-cream py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="On the ground"
          title="Program *leads*"
          intro="The coordinators and volunteers who turn each program into meals served, cases filed, and families rebuilt."
        />
        <Stagger className="mt-14 grid gap-6 md:grid-cols-3" stagger={0.14}>
          {programLeads.map((p, i) => (
            <StaggerItem key={p.title}>
              <article className="group relative h-[460px] overflow-hidden rounded-[28px] sm:h-[520px]">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  sizes="(min-width:768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/50 to-transparent transition-opacity duration-500" />
                <div className="absolute inset-x-0 bottom-0 p-7 text-paper sm:p-8">
                  <span className="inline-block rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium backdrop-blur">
                    {p.area}
                  </span>
                  <h3 className="mt-4 text-3xl leading-tight font-medium">{p.title}</h3>
                  <div className="grid grid-rows-[0fr] transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:grid-rows-[1fr] max-md:grid-rows-[1fr]">
                    <p className="overflow-hidden leading-relaxed text-white/75">
                      <span className="block pt-3">{p.body}</span>
                    </p>
                  </div>
                  <span className="mt-6 block h-px w-full origin-left scale-x-25 bg-gold-400 transition-transform duration-700 group-hover:scale-x-100" />
                  <span className="mt-3 block font-display text-sm text-white/40 italic">Team 0{i + 1}</span>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
