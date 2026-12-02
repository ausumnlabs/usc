import Image from "next/image";
import Button from "@/components/ui/Button";
import { Reveal, SplitHeading } from "@/components/ui/Reveal";

export default function CtaBand({
  eyebrow = "Give with confidence",
  title = "Every rupee is logged, and every program is *open for a visit.*",
  primary = { href: "/donate", label: "Give Today" },
  secondary = { href: "/contact", label: "Become a Volunteer" },
  image = "/images/edu-coaching.jpg",
}: {
  eyebrow?: string;
  title?: string;
  primary?: { href: string; label: string; external?: boolean };
  secondary?: { href: string; label: string; external?: boolean };
  image?: string;
}) {
  return (
    <section className="bg-paper pb-24 sm:pb-32">
      <div className="container-x">
        <Reveal y={60}>
          <div className="grain relative isolate overflow-hidden rounded-[36px] bg-forest-900 px-6 py-16 text-paper sm:px-14 sm:py-20 lg:px-20">
            <Image src={image} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-25 mix-blend-luminosity" />
            <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-950 via-forest-900/90 to-forest-900/40" />
            <div aria-hidden className="absolute -right-24 -bottom-24 -z-10 h-80 w-80 rounded-full bg-gold-500/25 blur-[100px]" />
            <div className="max-w-2xl">
              <span className="eyebrow eyebrow-light">{eyebrow}</span>
              <SplitHeading
                text={title}
                className="mt-5 text-balance text-3xl leading-[1.1] font-medium sm:text-5xl lg:text-[3.3rem]"
              />
              <div className="mt-10 flex flex-wrap gap-3">
                <Button href={primary.href} external={primary.external}>
                  {primary.label}
                </Button>
                <Button href={secondary.href} variant="outline-light" external={secondary.external}>
                  {secondary.label}
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
