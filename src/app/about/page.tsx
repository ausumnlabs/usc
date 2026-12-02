import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";
import StatsBand from "@/components/sections/StatsBand";
import Commitments from "@/components/sections/Commitments";
import Story from "@/components/sections/Story";
import Timeline from "@/components/sections/Timeline";
import Pillars from "@/components/sections/Pillars";
import Trustees from "@/components/sections/Trustees";
import CtaBand from "@/components/sections/CtaBand";
import { stats } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description:
    "Building an educated society by giving education to those who cannot afford it — the story, vision, and trustees of USC Foundation.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About USC Foundation"
        title="Eighteen years of opening *classrooms and doors* closest to home."
        intro="United Social Change (USC) Foundation is a registered charitable trust whose first priority is giving education to children and youth who cannot afford or access it—running learning centres, scholarships, and mentorship alongside legal aid, elder care, and disaster relief."
        image="/images/edu-hero.jpg"
        imageAlt="Smiling Indian school children writing in notebooks in a community classroom"
        badge={
          <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/15 bg-forest-950/60 p-4 backdrop-blur-xl">
            <div>
              <p className="font-display text-3xl leading-none font-medium">3,200+</p>
              <p className="mt-1 text-xs text-white/60">Students supported</p>
            </div>
            <div className="h-10 w-px bg-white/15" />
            <div>
              <p className="font-display text-3xl leading-none font-medium">40+</p>
              <p className="mt-1 text-xs text-white/60">Communities reached</p>
            </div>
          </div>
        }
      >
        <Button href="/donate">Give Today</Button>
        <Button href="/programs" variant="outline-light">
          Our Programs
        </Button>
      </PageHero>
      <StatsBand items={stats} eyebrow="Education first, every day" />
      <Commitments />
      <Story />
      <Timeline />
      <div className="bg-paper pt-20 sm:pt-28" />
      <Pillars />
      <Trustees />
      <CtaBand />
    </>
  );
}
