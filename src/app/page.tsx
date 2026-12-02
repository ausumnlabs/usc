import HomeHero from "@/components/sections/HomeHero";
import StatsBand from "@/components/sections/StatsBand";
import EducationShowcase from "@/components/sections/EducationShowcase";
import Commitments from "@/components/sections/Commitments";
import Story from "@/components/sections/Story";
import Pillars from "@/components/sections/Pillars";
import ProgramsPreview from "@/components/sections/ProgramsPreview";
import Testimonials from "@/components/sections/Testimonials";
import Trustees from "@/components/sections/Trustees";
import CtaBand from "@/components/sections/CtaBand";
import { stats } from "@/lib/data";

export default function Home() {
  return (
    <>
      <HomeHero />
      <StatsBand items={stats} eyebrow="Education first, every day" />
      <EducationShowcase />
      <Commitments />
      <Story />
      <ProgramsPreview />
      <Pillars />
      <Testimonials />
      <Trustees />
      <CtaBand />
    </>
  );
}
