"use client";

import { useState } from "react";
import { motion } from "motion/react";
import clsx from "clsx";
import { Check, Copy, Heart, ShieldCheck, Sparkles } from "lucide-react";
import { site } from "@/lib/data";
import { WhatsAppIcon } from "@/components/layout/FloatingActions";

const amounts = [1000, 2500, 5000, 10000, 25000];

const funds = [
  {
    id: "education-first",
    title: "Education & Learning Centres",
    impact: "₹2,500 funds tuition support, textbooks, notebooks, and evening mentoring for an underserved student.",
  },
  {
    id: "legal-aid",
    title: "Legal Aid & Awareness",
    impact: "₹5,000 helps organise a village legal awareness camp and free counselling desk.",
  },
  {
    id: "care-&-relief",
    title: "Elder Care & Disaster Relief",
    impact: "₹5,000 covers nutritious meals and shelter for an elder resident or emergency family relief kits.",
  },
  {
    id: "general",
    title: "Where Most Needed",
    impact: "Allocated transparently by trustees—prioritising student education and urgent community needs.",
  },
];

export default function DonateInteractive() {
  const [selectedAmount, setSelectedAmount] = useState<number>(2500);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [selectedFund, setSelectedFund] = useState<string>("education-first");
  const [copied, setCopied] = useState<string | null>(null);

  const activeAmount = customAmount ? Number(customAmount) || 0 : selectedAmount;
  const currentFund = funds.find((f) => f.id === selectedFund) ?? funds[0];

  const copyText = (label: string, value: string) => {
    navigator.clipboard?.writeText(value);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  };

  const whatsappHref = `${site.whatsapp}?text=${encodeURIComponent(
    `Hello USC Foundation, I would like to contribute ₹${activeAmount.toLocaleString("en-IN")} towards ${currentFund.title}. Please share the UPI / bank confirmation details.`,
  )}`;

  return (
    <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
      {/* Pledge selector */}
      <div className="rounded-[32px] border border-line bg-white p-6 shadow-[0_40px_100px_-50px_rgba(15,43,38,0.35)] sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-2xl font-medium text-forest-900 sm:text-3xl">
            Choose your contribution
          </h2>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-cream px-3 py-1 text-xs font-semibold text-forest-800">
            <ShieldCheck className="h-3.5 w-3.5 text-gold-600" /> 80G Tax Exempt
          </span>
        </div>

        <div className="mt-8">
          <p className="text-xs font-semibold tracking-[0.18em] text-gold-600 uppercase">
            1. Select Program
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {funds.map((fund) => {
              const active = selectedFund === fund.id;
              return (
                <button
                  key={fund.id}
                  type="button"
                  id={fund.id}
                  onClick={() => setSelectedFund(fund.id)}
                  className={clsx(
                    "scroll-mt-28 rounded-2xl border p-4 text-left transition-all duration-300",
                    active
                      ? "border-forest-900 bg-forest-900 text-paper shadow-lg"
                      : "border-line bg-paper text-forest-900 hover:border-forest-900/40",
                  )}
                >
                  <span className="block font-display text-lg font-medium">{fund.title}</span>
                  <span className={clsx("mt-1 block text-xs leading-relaxed", active ? "text-white/75" : "text-muted")}>
                    {fund.impact}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8">
          <p className="text-xs font-semibold tracking-[0.18em] text-gold-600 uppercase">
            2. Select Amount (INR)
          </p>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {amounts.map((amt) => {
              const active = !customAmount && selectedAmount === amt;
              return (
                <button
                  key={amt}
                  type="button"
                  onClick={() => {
                    setSelectedAmount(amt);
                    setCustomAmount("");
                  }}
                  className={clsx(
                    "rounded-full border px-5 py-2.5 text-sm font-semibold tabular-nums transition-all duration-300",
                    active
                      ? "border-gold-500 bg-gold-500 text-forest-950 shadow-md"
                      : "border-line bg-paper text-forest-900 hover:border-forest-900/40",
                  )}
                >
                  ₹{amt.toLocaleString("en-IN")}
                </button>
              );
            })}
          </div>

          <label className="mt-4 block">
            <span className="sr-only">Custom amount in INR</span>
            <div className="relative">
              <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 font-semibold text-muted">
                ₹
              </span>
              <input
                type="number"
                min={100}
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
                placeholder="Or enter a custom amount"
                className="input-field pl-9"
              />
            </div>
          </label>
        </div>

        <motion.div
          key={`${currentFund.id}-${activeAmount}`}
          initial={{ opacity: 0.6, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-7 flex items-start gap-3 rounded-2xl bg-cream p-4 text-sm text-forest-900"
        >
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
          <p className="leading-relaxed">
            <span className="font-semibold">
              ₹{activeAmount > 0 ? activeAmount.toLocaleString("en-IN") : "0"}
            </span>{" "}
            towards <span className="font-semibold">{currentFund.title}</span>. Every rupee is logged and receipted
            under 80G.
          </p>
        </motion.div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2.5 rounded-full bg-forest-900 px-6 py-4 font-semibold text-paper transition hover:bg-forest-800"
          >
            <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
            Confirm via WhatsApp (UPI / Receipt)
          </a>
        </div>
      </div>

      {/* Direct bank transfer */}
      <div className="flex flex-col rounded-[32px] bg-forest-900 p-7 text-paper sm:p-10">
        <span className="eyebrow eyebrow-light">Offline &amp; Bank Transfer</span>
        <h3 className="mt-4 font-display text-3xl font-medium">Direct trust account</h3>
        <p className="mt-3 text-sm leading-relaxed text-white/70">
          Prefer NEFT, IMPS, or RTGS? Transfer directly to the USC Foundation trust account and share your transaction
          reference on WhatsApp or email for an 80G receipt.
        </p>

        <dl className="mt-8 space-y-3.5">
          {[
            ["Account Name", site.bank.account],
            ["Bank Name", site.bank.bank],
            ["Account Number", site.bank.number],
            ["RTGS / NEFT IFSC", site.bank.ifsc],
            ["Account Type", site.bank.accountType],
            ["Branch", site.bank.branch],
          ].map(([label, value]) => (
            <div
              key={label}
              className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5"
            >
              <div className="min-w-0">
                <dt className="text-[0.7rem] tracking-[0.16em] text-gold-300 uppercase">{label}</dt>
                <dd className="mt-1 break-words font-medium tabular-nums">{value}</dd>
              </div>
              <button
                type="button"
                onClick={() => copyText(label, value)}
                aria-label={`Copy ${label}`}
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/15 text-white/80 transition hover:border-gold-400 hover:text-gold-300"
              >
                {copied === label ? <Check className="h-4 w-4 text-gold-400" /> : <Copy className="h-4 w-4" />}
              </button>
            </div>
          ))}
        </dl>

        <button
          type="button"
          onClick={() =>
            copyText(
              "all",
              `Account Name: ${site.bank.account}\nBank: ${site.bank.bank}\nA/C No.: ${site.bank.number}\nIFSC: ${site.bank.ifsc}\nBranch: ${site.bank.branch}`,
            )
          }
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold-400/40 bg-gold-500/10 px-5 py-3 text-sm font-semibold text-gold-300 transition hover:bg-gold-500 hover:text-forest-950"
        >
          {copied === "all" ? (
            <>
              <Check className="h-4 w-4" /> All Bank Details Copied
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" /> Copy All Bank Details
            </>
          )}
        </button>

        <div className="mt-auto pt-8">
          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-forest-950/60 p-4 text-xs text-white/70">
            <Heart className="h-4 w-4 shrink-0 fill-gold-400 text-gold-400" />
            <span>
              Email <a href={`mailto:${site.email}`} className="underline hover:text-gold-300">{site.email}</a> or call{" "}
              <a href={site.phoneHref} className="underline hover:text-gold-300">{site.phone}</a> for 80G receipts.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
