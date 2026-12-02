import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import DonateInteractive from "@/components/sections/DonateInteractive";
import StatsBand from "@/components/sections/StatsBand";
import { stats } from "@/lib/data";

export const metadata: Metadata = {
  title: "Donate",
  description:
    "Fund free education, books, and learning centres for underserved students, plus legal aid, elder care, and disaster relief. 80G registered charitable trust.",
};

export default function DonatePage() {
  return (
    <>
      <PageHero
        eyebrow="Give with confidence"
        title="Fund a child's *education.* Every rupee is logged."
        intro="Your contribution goes first toward free schooling support, books, community learning centres, and mentorship for those who cannot afford an education—alongside legal aid, elder care, and disaster relief."
        image="/images/edu-scholar.jpg"
        imageAlt="A young Indian student smiling while holding books in a sunlit school courtyard"
        badge={
          <div className="rounded-2xl border border-white/15 bg-forest-950/60 p-4 backdrop-blur-xl">
            <p className="text-xs tracking-[0.18em] text-gold-300 uppercase">Transparent Trust</p>
            <p className="mt-1 font-display text-2xl">80G Registered · UPI &amp; Bank</p>
          </div>
        }
      />
      <section className="bg-paper py-20 sm:py-28">
        <div className="container-x">
          <DonateInteractive />
        </div>
      </section>
      <StatsBand items={stats} eyebrow="Where your support goes" />
    </>
  );
}
