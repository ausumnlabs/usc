import type { Metadata } from "next";
import { ArrowUpRight, Clock, Landmark, Mail, MapPin, Phone } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import ContactForm from "@/components/sections/ContactForm";
import CtaBand from "@/components/sections/CtaBand";
import { WhatsAppIcon } from "@/components/layout/FloatingActions";
import { hours, site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with USC Foundation — email, call or WhatsApp us, or visit our office on Sarjapur Road, Bengaluru.",
};

const cards = [
  {
    icon: Mail,
    label: "Email Us",
    value: site.email,
    note: "We aim to respond as soon as possible",
    href: `mailto:${site.email}`,
  },
  {
    icon: Phone,
    label: "Call or WhatsApp",
    value: site.phone,
    note: "Available for enquiries and support",
    href: site.phoneHref,
  },
  {
    icon: MapPin,
    label: "Office",
    value: site.address.company,
    note: `${site.address.line1}, ${site.address.city}`,
    href: site.directions,
    external: true,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get in touch"
        title="Let's start a *conversation.*"
        intro="Whether you have a question, need support, want to learn more about our work, or would like to explore a partnership, we are here to listen."
        image="/images/care.jpg"
        imageAlt="An elder resident at the care home"
        badge={
          <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-forest-950/60 p-4 backdrop-blur-xl">
            <span className="relative flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-70" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-[#25D366]" />
            </span>
            <p className="text-sm text-white/85">Here to listen · Here to help</p>
          </div>
        }
      >
        <Button href="#message">Contact Us</Button>
        <Button href={site.whatsapp} external variant="outline-light" icon={<WhatsAppIcon className="h-3.5 w-3.5" />}>
          WhatsApp Us
        </Button>
      </PageHero>

      {/* Quick cards */}
      <section className="relative z-10 -mt-10 bg-transparent pb-8">
        <div className="container-x">
          <Stagger className="grid gap-4 md:grid-cols-3" stagger={0.1}>
            {cards.map((c) => (
              <StaggerItem key={c.label}>
                <a
                  href={c.href}
                  target={c.external ? "_blank" : undefined}
                  rel={c.external ? "noopener noreferrer" : undefined}
                  className="group flex h-full items-start gap-5 rounded-[24px] border border-line bg-white p-6 shadow-[0_30px_60px_-40px_rgba(15,43,38,0.4)] transition-all duration-500 hover:-translate-y-1.5 hover:border-forest-900/30 sm:p-7"
                >
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-forest-900 text-gold-400 transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
                    <c.icon className="h-6 w-6" strokeWidth={1.6} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-semibold tracking-[0.18em] text-gold-600 uppercase">{c.label}</span>
                    <span className="mt-2 block truncate font-display text-xl text-forest-900">{c.value}</span>
                    <span className="mt-1 block text-sm text-muted">{c.note}</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-forest-900/30 transition-all duration-500 group-hover:rotate-45 group-hover:text-forest-900" />
                </a>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Visit */}
      <section className="bg-paper py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Visit us" title="Find the *USC Foundation* office" />
          <div className="mt-12 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <Reveal className="relative min-h-[380px] overflow-hidden rounded-[28px] border border-line bg-cream lg:min-h-full">
              <iframe
                title="USC Foundation office location"
                src={site.mapEmbed}
                className="absolute inset-0 h-full w-full grayscale-[35%] contrast-[1.05]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </Reveal>
            <Reveal delay={0.15}>
              <div className="flex h-full flex-col rounded-[28px] bg-forest-900 p-7 text-paper sm:p-9">
                <div className="flex items-start gap-4">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold-400" />
                  <div>
                    <p className="text-xs font-semibold tracking-[0.18em] text-gold-300 uppercase">Company &amp; Address</p>
                    <address className="mt-2 leading-relaxed not-italic text-white/85">
                      {site.address.company}
                      <br />
                      {site.address.line1}
                      <br />
                      {site.address.city}
                      <br />
                      {site.address.country}
                    </address>
                  </div>
                </div>
                <div className="mt-7 flex items-start gap-4 border-t border-white/10 pt-7">
                  <Landmark className="mt-1 h-5 w-5 shrink-0 text-gold-400" />
                  <div>
                    <p className="text-xs font-semibold tracking-[0.18em] text-gold-300 uppercase">Landmark</p>
                    <p className="mt-2 leading-relaxed text-white/85">
                      Sarjapur Road — one of Bengaluru&apos;s fastest-growing tech corridors
                    </p>
                  </div>
                </div>
                <div className="mt-7 flex items-start gap-4 border-t border-white/10 pt-7">
                  <Clock className="mt-1 h-5 w-5 shrink-0 text-gold-400" />
                  <div className="flex-1">
                    <p className="text-xs font-semibold tracking-[0.18em] text-gold-300 uppercase">Working Hours</p>
                    <dl className="mt-3 space-y-2 text-sm">
                      {hours.map((h) => (
                        <div key={h.day} className="flex justify-between gap-4">
                          <dt className="text-white/65">{h.day}</dt>
                          <dd className={h.time === "Closed" ? "text-gold-300" : "font-medium"}>{h.time}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
                <a
                  href={site.directions}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 px-6 py-3.5 pt-3.5 font-semibold text-forest-950 transition hover:bg-gold-400 max-lg:mt-8 lg:mt-9"
                >
                  Get Directions
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Message */}
      <section id="message" className="scroll-mt-24 bg-cream py-20 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading
              eyebrow="Send a message"
              title="Tell us what *brings you here*"
              intro="Have a business enquiry, service requirement, partnership opportunity, or simply want to learn more about USC Foundation? Send us a message and our team will get back to you."
            />
            <Reveal delay={0.2}>
              <div className="mt-10 rounded-[24px] border border-line bg-white/70 p-6">
                <p className="text-sm font-semibold text-forest-900">Prefer to contact us directly?</p>
                <div className="mt-4 space-y-3 text-sm">
                  <a href={site.phoneHref} className="flex items-center gap-3 text-muted transition hover:text-forest-900">
                    <Phone className="h-4 w-4 text-gold-600" /> {site.phone}
                  </a>
                  <a href={`mailto:${site.email}`} className="flex items-center gap-3 text-muted transition hover:text-forest-900">
                    <Mail className="h-4 w-4 text-gold-600" /> {site.email}
                  </a>
                  <a
                    href={site.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 font-semibold text-white transition hover:brightness-110"
                  >
                    <WhatsAppIcon className="h-4 w-4" /> WhatsApp Us →
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <div className="bg-paper pt-24 sm:pt-32" />
      <CtaBand
        eyebrow="Have a question or an idea?"
        title="We'd be *glad to hear* from you."
        primary={{ href: site.whatsapp, label: "Chat on WhatsApp", external: true }}
        secondary={{ href: "/donate", label: "Give Today" }}
        image="/images/hero-1.jpg"
      />
    </>
  );
}
