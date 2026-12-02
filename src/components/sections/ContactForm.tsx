"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import clsx from "clsx";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { enquiryTopics, site } from "@/lib/data";

const ease = [0.22, 1, 0.36, 1] as const;

type Status = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [topic, setTopic] = useState(enquiryTopics[0]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, topic }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <div className="relative overflow-hidden rounded-[32px] border border-line bg-white p-6 shadow-[0_40px_100px_-50px_rgba(15,43,38,0.4)] sm:p-10">
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="ok"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease }}
            className="flex min-h-[460px] flex-col items-center justify-center text-center"
          >
            <motion.span
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.15 }}
              className="grid h-20 w-20 place-items-center rounded-full bg-forest-900 text-gold-400"
            >
              <CheckCircle2 className="h-10 w-10" />
            </motion.span>
            <h3 className="mt-8 text-3xl font-medium text-forest-900">Thank you — message received.</h3>
            <p className="mt-3 max-w-sm text-muted">
              Our team will get back to you soon. For anything urgent, reach us on WhatsApp at {site.phone}.
            </p>
            <button
              onClick={() => setStatus("idle")}
              className="mt-8 rounded-full border border-forest-900/20 px-6 py-3 text-sm font-semibold text-forest-900 transition hover:bg-forest-900 hover:text-paper"
            >
              Send another message
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={onSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-5"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="First Name" name="firstName" required autoComplete="given-name" />
              <Field label="Last Name" name="lastName" autoComplete="family-name" />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Email Address" name="email" type="email" required autoComplete="email" />
              <Field label="Phone Number" name="phone" type="tel" autoComplete="tel" />
            </div>

            <fieldset>
              <legend className="mb-3 text-sm font-semibold text-forest-900">I&apos;m reaching out about</legend>
              <div className="flex flex-wrap gap-2">
                {enquiryTopics.map((t) => (
                  <button
                    type="button"
                    key={t}
                    onClick={() => setTopic(t)}
                    aria-pressed={topic === t}
                    className={clsx(
                      "rounded-full border px-4 py-2 text-sm transition-all duration-300",
                      topic === t
                        ? "border-forest-900 bg-forest-900 text-paper shadow-md"
                        : "border-line bg-paper text-forest-900/75 hover:border-forest-900/40",
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </fieldset>

            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-forest-900">
                Your Message <span className="text-gold-600">*</span>
              </span>
              <textarea
                name="message"
                required
                rows={5}
                placeholder="Tell us what brings you here…"
                className="input-field resize-none"
              />
            </label>

            {status === "error" && (
              <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </p>
            )}

            <div className="flex flex-col-reverse items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
              <p className="text-xs text-muted">We respect your privacy. Your details are only used to reply to you.</p>
              <button
                type="submit"
                disabled={status === "loading"}
                className="group inline-flex items-center gap-2.5 rounded-full bg-forest-900 px-7 py-4 font-semibold text-paper transition hover:bg-forest-800 disabled:opacity-70"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Sending…
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </>
                )}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-forest-900">
        {label} {required && <span className="text-gold-600">*</span>}
      </span>
      <input name={name} type={type} required={required} autoComplete={autoComplete} className="input-field" />
    </label>
  );
}
