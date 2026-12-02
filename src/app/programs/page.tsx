import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";
import StatsBand from "@/components/sections/StatsBand";
import ProgramsExplorer from "@/components/sections/ProgramsExplorer";
import CtaBand from "@/components/sections/CtaBand";

export const metadata: Metadata = {
  title: "Our Programs",
  description:
    "Education first, backed by fifteen registered charitable commitments — how USC Foundation brings learning, legal aid, elder care, and relief to underserved communities.",
};

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        eyebrow="What we're registered to do"
        title="Education first, *fifteen commitments* strong."
        intro="Our foremost priority is building an educated society for those who cannot afford schooling—and every learning centre, scholarship, legal aid camp, shelter, and relief effort traces back to these fifteen Trust objects."
        image="/images/programs.jpg"
        imageAlt="A busy village road in a community the Trust serves"
        badge={
          <div className="rounded-2xl border border-white/15 bg-forest-950/60 p-4 backdrop-blur-xl">
            <p className="text-xs tracking-[0.18em] text-gold-300 uppercase">Fifteen objects, one Trust</p>
            <p className="mt-1 font-display text-2xl">7 main · 8 ancillary</p>
          </div>
        }
      >
        <Button href="#objects">Explore the objects</Button>
        <Button href="/donate" variant="outline-light">
          Donate
        </Button>
      </PageHero>
      <StatsBand
        eyebrow="Fifteen objects, one Trust"
        items={[
          { value: 7, label: "Main objects" },
          { value: 8, label: "Ancillary objects" },
          { value: 15, label: "Total commitments" },
          { value: 0, suffix: "%", label: "Profit motive" },
        ]}
      />
      <ProgramsExplorer />
      <CtaBand
        eyebrow="Fund the work"
        title="Every object above is funded the same way — by people who *chip in what they can.*"
        image="/images/relief.jpg"
      />
    </>
  );
}
