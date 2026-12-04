"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Eyebrow, MaskLine, Reveal } from "@/components/ui/Reveal";
import { useLang } from "@/lib/i18n";
import { SUPPORT_EMAIL, TELEGRAM_URL, waLink } from "@/lib/site";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const FAQ = [
  {
    q: "How do I join the free community?",
    a: "Tap Join Free Telegram. The free community is open to everyone.",
  },
  {
    q: "What is the difference between VIP and Copy Trading?",
    a: "VIP gives you access to premium trade setups and market analysis. Copy Trading automatically replicates trades in your connected account.",
  },
  {
    q: "What do I need for VIP?",
    a: "Open an account through the provided link, complete verification and the required deposit ($300–$500, subject to eligibility), submit your account details, then receive VIP access.",
  },
  {
    q: "What is the minimum for Copy Trading?",
    a: "Minimum starting capital is $2,000 in your own funded trading account.",
  },
  {
    q: "Is trading risky?",
    a: "Yes. You can lose some or all of your capital. Historical results do not guarantee future returns. Only trade money you can afford to lose.",
  },
  {
    q: "Do I need experience?",
    a: "No. Forex Education covers beginner to advanced levels.",
  },
];

const INTERESTS = [
  "Free Telegram community",
  "VIP Trading",
  "Copy Trading",
  "Forex Education",
  "Something else",
];

type Errors = Partial<Record<"name" | "contact" | "consent", string>>;

const field =
  "w-full border-b border-white/15 bg-transparent py-3 text-[0.95rem] text-ink outline-none transition-colors duration-300 placeholder:text-muted/60 focus:border-gold";
const label = "text-[0.6rem] tracking-[0.3em] text-muted uppercase";

export default function Support() {
  const { t: tr } = useLang();
  const [open, setOpen] = useState<number | null>(0);
  const [form, setForm] = useState({
    name: "",
    contact: "",
    interest: INTERESTS[0],
    message: "",
    consent: false,
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const set = (k: keyof typeof form, v: string | boolean) =>
    setForm((f) => ({ ...f, [k]: v }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const err: Errors = {};
    if (form.name.trim().length < 2) err.name = "Please enter your name.";
    const c = form.contact.trim();
    if (!(/^\S+@\S+\.\S+$/.test(c) || c.replace(/\D/g, "").length >= 7))
      err.contact = "Enter a valid email or phone number.";
    if (!form.consent) err.consent = "Please confirm to continue.";
    setErrors(err);
    if (Object.keys(err).length) return;

    setStatus("sending");
    // TODO: send to a real endpoint (API route, Formspree, email service)
    await new Promise((r) => setTimeout(r, 900));
    setStatus("sent");
  }

  const waText =
    `Hi, I'm ${form.name || "a visitor"}. I'm interested in: ${form.interest}. ${form.message}`.trim();

  return (
    <section id="support" className="relative overflow-x-clip py-24 lg:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[10%] top-[10%] h-[55vh] w-[55vh] rounded-full bg-gold/[0.06] blur-[150px]"
      />
      <div className="container-premium relative grid gap-16 lg:grid-cols-[1fr_1fr] lg:gap-24">
        {/* Left: support + FAQ */}
        <div>
          <Reveal>
            <Eyebrow>{tr("Support", "సపోర్ట్")}</Eyebrow>
          </Reveal>
          <h2 className="mt-6 font-display text-[clamp(2.4rem,4.6vw,4.25rem)] font-medium leading-[1] tracking-[-0.015em] text-ink">
            <MaskLine>{tr("Questions?", "ప్రశ్నలు ఉన్నాయా?")}</MaskLine>
            <MaskLine delay={0.1} className="text-shimmer italic">
              {tr("We are here.", "మేమున్నాం.")}
            </MaskLine>
          </h2>

          <Reveal delay={0.1} className="mt-10 border-t border-line">
            {[
              {
                l: "WhatsApp",
                v: "Chat directly",
                href: waLink("Hi, I have a question."),
              },
              { l: "Telegram", v: "Join the community", href: TELEGRAM_URL },
              { l: "Email", v: SUPPORT_EMAIL, href: `mailto:${SUPPORT_EMAIL}` },
            ].map((c) => (
              <a
                key={c.l}
                href={c.href}
                {...(c.l !== "Email"
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="group flex items-center justify-between border-b border-line py-5 transition-colors hover:bg-white/[0.02]"
              >
                <span className="text-[0.62rem] tracking-[0.3em] text-gold uppercase">
                  {c.l}
                </span>
                <span className="text-sm text-muted transition-colors group-hover:text-champagne">
                  {c.v} ↗
                </span>
              </a>
            ))}
          </Reveal>

          <Reveal delay={0.15} className="mt-14">
            <p className="font-display text-2xl text-ink">Frequently asked</p>
            <div className="mt-4 border-t border-line">
              {FAQ.map((f, i) => (
                <div key={f.q} className="border-b border-line">
                  <button
                    type="button"
                    aria-expanded={open === i}
                    onClick={() => setOpen(open === i ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left"
                  >
                    <span
                      className={`text-[0.95rem] transition-colors ${open === i ? "text-champagne" : "text-ink"}`}
                    >
                      {f.q}
                    </span>
                    <span
                      className={`text-gold transition-transform duration-500 ${open === i ? "rotate-45" : ""}`}
                    >
                      +
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {open === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-lg pb-5 text-sm leading-7 text-muted">
                          {f.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Right: enquiry form */}
        <Reveal
          delay={0.1}
          className="self-start border border-line bg-bg-2/60 p-7 md:p-10"
        >
          <p className="font-display text-3xl text-ink">Send an enquiry</p>
          <p className="mt-2 text-sm text-muted">
            Tell us what you are interested in and we will get back to you.
          </p>

          <AnimatePresence mode="wait">
            {status === "sent" ? (
              <motion.div
                key="sent"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="py-14 text-center"
              >
                <svg
                  viewBox="0 0 48 48"
                  fill="none"
                  className="mx-auto h-14 w-14 text-gold"
                >
                  <motion.path
                    d="M6 25l12 12L42 11"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.9, ease: EASE }}
                  />
                </svg>
                <p className="mt-6 font-display text-3xl text-ink">
                  Thank you, {form.name.split(" ")[0]}.
                </p>
                <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-muted">
                  Your enquiry has been received. For a faster reply, continue
                  on WhatsApp.
                </p>
                <a
                  href={waLink(waText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shine relative mt-8 inline-block overflow-hidden bg-linear-to-b from-champagne to-gold px-8 py-4 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-bg"
                >
                  Connect on WhatsApp
                </a>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={onSubmit}
                noValidate
                exit={{ opacity: 0 }}
                className="mt-8 space-y-7"
              >
                <div>
                  <label htmlFor="f-name" className={label}>
                    Name
                  </label>
                  <input
                    id="f-name"
                    value={form.name}
                    onChange={(e) => set("name", e.target.value)}
                    autoComplete="name"
                    className={field}
                    placeholder="Your name"
                    aria-invalid={!!errors.name}
                  />
                  {errors.name && (
                    <p className="mt-2 text-xs text-[#c47870]">{errors.name}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="f-contact" className={label}>
                    Email or phone
                  </label>
                  <input
                    id="f-contact"
                    value={form.contact}
                    onChange={(e) => set("contact", e.target.value)}
                    autoComplete="email"
                    className={field}
                    placeholder="you@example.com or +971…"
                    aria-invalid={!!errors.contact}
                  />
                  {errors.contact && (
                    <p className="mt-2 text-xs text-[#c47870]">
                      {errors.contact}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="f-interest" className={label}>
                    I am interested in
                  </label>
                  <select
                    id="f-interest"
                    value={form.interest}
                    onChange={(e) => set("interest", e.target.value)}
                    className={`${field} [&>option]:bg-bg-2`}
                  >
                    {INTERESTS.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="f-message" className={label}>
                    Message (optional)
                  </label>
                  <textarea
                    id="f-message"
                    rows={3}
                    value={form.message}
                    onChange={(e) => set("message", e.target.value)}
                    className={`${field} resize-none`}
                    placeholder="Anything we should know?"
                  />
                </div>
                <div>
                  <label className="flex cursor-pointer items-start gap-3 text-xs leading-6 text-muted">
                    <input
                      type="checkbox"
                      checked={form.consent}
                      onChange={(e) => set("consent", e.target.checked)}
                      className="mt-1 h-4 w-4 shrink-0 accent-[#C6A15B]"
                    />
                    I understand trading involves risk and that nothing here is
                    financial advice.
                  </label>
                  {errors.consent && (
                    <p className="mt-2 text-xs text-[#c47870]">
                      {errors.consent}
                    </p>
                  )}
                </div>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn-shine relative w-full overflow-hidden bg-linear-to-b from-champagne to-gold px-8 py-4 text-[0.72rem] font-semibold uppercase tracking-[0.25em] text-bg transition-opacity disabled:opacity-60"
                >
                  {status === "sending" ? "Sending…" : "Send enquiry"}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}
