import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";
import StatsBand from "@/components/sections/StatsBand";
import Trustees from "@/components/sections/Trustees";
import ProgramLeads from "@/components/sections/ProgramLeads";
import Pillars from "@/components/sections/Pillars";
import CtaBand from "@/components/sections/CtaBand";
import SectionHeading from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Run by trustees, staffed by volunteers, accountable to the communities we serve — meet the people behind USC Foundation.",
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="Our team"
        title="The people behind *USC Foundation*"
        intro="Run by trustees, staffed by volunteers, accountable to the communities we serve. USC Foundation is governed by a board of trustees and carried forward every day by program leads and local volunteers who live in the communities we work in."
        image="/images/legal.jpg"
        imageAlt="Volunteers at a legal awareness camp"
        badge={
          <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-forest-950/60 p-4 backdrop-blur-xl">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-gold-500 font-display text-lg font-semibold text-forest-950">
              150+
            </span>
            <p className="text-sm leading-snug text-white/80">
              Active volunteers carrying the work, every step of the way
            </p>
          </div>
        }
      >
        <Button href="/contact">Become a Volunteer</Button>
      </PageHero>

      <StatsBand
        eyebrow="People behind the work"
        items={[
          { value: 2, label: "Board trustees" },
          { value: 18, suffix: " yrs", label: "Building an educated society" },
          { value: 3200, suffix: "+", label: "Students supported & mentored" },
          { value: 640, suffix: "+", label: "Elders & families sheltered" },
        ]}
      />

      <Trustees withBio eyebrow="Governance" title="Board of *Trustees*" />
      <ProgramLeads />

      <StatsBand
        dark
        eyebrow="Who carries the work — local volunteers, every step of the way"
        items={[
          { value: 150, suffix: "+", label: "Active volunteers" },
          { value: 40, suffix: "+", label: "Communities reached" },
          { value: 18, suffix: " yrs", label: "Of volunteer-led work" },
        ]}
      />

      <section className="bg-paper pt-24 sm:pt-32">
        <div className="container-x mb-12">
          <SectionHeading eyebrow="Where they serve" title="Three programs, *one team*" />
        </div>
      </section>
      <Pillars />
      <div className="bg-paper pt-20" />
      <CtaBand
        eyebrow="Want to be part of the team?"
        title="We're always looking for *volunteers.*"
        primary={{ href: "/contact", label: "Become a Volunteer" }}
        secondary={{ href: "/donate", label: "Give Today" }}
        image="/images/hero-1.jpg"
      />
    </>
  );
}
