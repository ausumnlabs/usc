import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { programs } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem, Reveal } from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";

export default function ProgramsPreview() {
  return (
    <section className="relative bg-paper py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Where the money goes"
            title="Education first — so *every learner* gets a fair chance."
          />
          <Reveal delay={0.2} className="shrink-0">
            <Button href="/programs" variant="outline">
              All 15 objects
            </Button>
          </Reveal>
        </div>

        <Stagger className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3" stagger={0.15}>
          {programs.map((p, i) => (
            <StaggerItem key={p.title} className={i === 2 ? "md:col-span-2 lg:col-span-1" : ""}>
              <Link
                href={`/donate#${p.tag.toLowerCase().replace(/\s+/g, "-")}`}
                className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-line bg-white transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_40px_80px_-40px_rgba(15,43,38,0.45)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/60 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-90" />
                  <span className="absolute top-5 left-5 rounded-full bg-paper/90 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-forest-900 backdrop-blur">
                    {p.tag}
                  </span>
                  <span className="absolute right-5 bottom-5 font-display text-5xl text-white/30 italic">0{i + 1}</span>
                </div>
                <div className="flex flex-1 flex-col p-7 sm:p-8">
                  <h3 className="text-2xl leading-tight font-medium text-forest-900">{p.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-muted">{p.body}</p>
                  <span className="mt-7 inline-flex items-center gap-2 border-t border-line pt-5 text-sm font-semibold text-forest-700">
                    Fund this program
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-cream transition-all duration-500 group-hover:rotate-45 group-hover:bg-gold-500 group-hover:text-forest-950">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
