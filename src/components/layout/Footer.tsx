import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Logo from "./Logo";
import { WhatsAppIcon } from "./FloatingActions";
import { nav, site } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";

export default function Footer() {
  return (
    <footer className="grain relative overflow-hidden bg-forest-950 text-paper">
      <div aria-hidden className="pointer-events-none absolute -top-32 left-1/3 h-96 w-96 rounded-full bg-forest-600/30 blur-[120px]" />

      {/* Big statement */}
      <div className="container-x relative border-b border-white/10 pt-20 pb-14 sm:pt-28">
        <Reveal>
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="max-w-3xl text-balance font-display text-4xl leading-[1.05] font-medium sm:text-6xl lg:text-7xl">
              Every rupee is logged. <span className="italic gold-gradient-text">Every door</span> stays open.
            </h2>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/donate"
                className="group inline-flex items-center gap-2 rounded-full bg-gold-500 px-6 py-3.5 font-semibold text-forest-950 transition hover:bg-gold-400"
              >
                Give Today <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 font-semibold transition hover:border-gold-400 hover:text-gold-300"
              >
                Become a Volunteer
              </Link>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="container-x relative grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1.1fr]">
        <div>
          <Logo />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/60">
            A registered charitable trust dedicated first to building an educated society for those who cannot afford an
            education—alongside legal aid, elder care, and disaster relief.
          </p>
          <div className="mt-6 flex items-start gap-3 text-sm text-white/60">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
            <address className="not-italic leading-relaxed">
              {site.address.company},<br />
              {site.address.line1},<br />
              Bengaluru, Karnataka – 560087, India
            </address>
          </div>
        </div>

        <div>
          <h3 className="font-sans text-xs font-semibold tracking-[0.2em] text-gold-400 uppercase">Quick Links</h3>
          <ul className="mt-6 space-y-3">
            {nav.slice(1).map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="group inline-flex items-center gap-2 text-white/70 transition hover:text-paper">
                  <span className="h-px w-0 bg-gold-400 transition-all duration-300 group-hover:w-4" />
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/donate" className="group inline-flex items-center gap-2 text-white/70 transition hover:text-paper">
                <span className="h-px w-0 bg-gold-400 transition-all duration-300 group-hover:w-4" />
                Donate
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-sans text-xs font-semibold tracking-[0.2em] text-gold-400 uppercase">Contact</h3>
          <ul className="mt-6 space-y-4 text-sm">
            <li>
              <a href={`mailto:${site.email}`} className="flex items-center gap-3 text-white/70 transition hover:text-paper">
                <Mail className="h-4 w-4 text-gold-400" /> {site.email}
              </a>
            </li>
            <li>
              <a href={site.phoneHref} className="flex items-center gap-3 text-white/70 transition hover:text-paper">
                <Phone className="h-4 w-4 text-gold-400" /> {site.phone}
              </a>
            </li>
            <li>
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366]/15 px-4 py-2 text-[#5BE38E] transition hover:bg-[#25D366]/25"
              >
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp Us
              </a>
            </li>
          </ul>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur">
          <h3 className="font-sans text-xs font-semibold tracking-[0.2em] text-gold-400 uppercase">Offline Donations</h3>
          <dl className="mt-5 space-y-2.5 text-sm">
            {[
              ["Bank", site.bank.bank],
              ["Account", site.bank.account],
              ["A/C No.", site.bank.number],
              ["IFSC", site.bank.ifsc],
              ["Branch", "Bellandur – ORR, Bengaluru"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 border-b border-dashed border-white/10 pb-2.5 last:border-0">
                <dt className="shrink-0 text-white/50">{k}</dt>
                <dd className="text-right font-medium tabular-nums">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="container-x relative flex flex-col items-center justify-between gap-3 border-t border-white/10 py-7 text-xs text-white/50 sm:flex-row">
        <p>© 2026 USC Foundation. All Rights Reserved.</p>
        <p className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-gold-400" /> 80G registered · UPI accepted
        </p>
      </div>

      {/* Giant wordmark */}
      <div aria-hidden className="pointer-events-none relative -mb-[3vw] overflow-hidden text-center">
        <span className="block font-display whitespace-nowrap text-[13vw] leading-[0.8] font-semibold tracking-tighter text-white/[0.04]">
          USC Foundation
        </span>
      </div>
    </footer>
  );
}
