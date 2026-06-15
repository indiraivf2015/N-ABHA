"use client";

import { useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  Heart,
  Phone,
  MapPin,
  User,
} from "lucide-react";

const BRAND_ACCENT = "#E0156F";
const BRAND_INK = "#0E2958";

type Option = { id: string; label: string };
type Step = { key: string; eyebrow: string; question: string; options: Option[] };

const STEPS: Step[] = [
  {
    key: "trying",
    eyebrow: "Let's start here",
    question: "How long have you been on this journey?",
    options: [
      { id: "lt1", label: "Less than a year" },
      { id: "1-2", label: "1 to 2 years" },
      { id: "2-5", label: "2 to 5 years" },
      { id: "5plus", label: "More than 5 years" },
    ],
  },
  {
    key: "history",
    eyebrow: "Next question",
    question: "Have you tried any treatments yet?",
    options: [
      { id: "none", label: "No, this is our first step" },
      { id: "iui", label: "Yes, we've tried IUI" },
      { id: "ivf", label: "Yes, we've tried IVF" },
      { id: "failed", label: "Multiple cycles, no success" },
    ],
  },
  {
    key: "situation",
    eyebrow: "Last one, promise",
    question: "Anything we should know upfront?",
    options: [
      { id: "pcos", label: "PCOS or PCOD" },
      { id: "endo", label: "Endometriosis" },
      { id: "male", label: "Low sperm count" },
      { id: "unexp", label: "Doctors say it's unexplained" },
      { id: "unsure", label: "Honestly, we're not sure" },
    ],
  },
];

const TOTAL_STEPS = STEPS.length + 1;
const STEP_LETTERS = ["A", "B", "C", "D", "E"];

const focusOn = (e: React.FocusEvent<HTMLInputElement>) => {
  e.currentTarget.style.borderColor = BRAND_INK;
  e.currentTarget.style.boxShadow = `0 0 0 3px ${BRAND_ACCENT}1A`;
};

const focusOff = (e: React.FocusEvent<HTMLInputElement>) => {
  e.currentTarget.style.borderColor = "";
  e.currentTarget.style.boxShadow = "";
};

export default function HeroIntakeForm() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [form, setForm] = useState({ name: "", phone: "", city: "" });
  const [submitted, setSubmitted] = useState(false);

  const isQuestion = step < STEPS.length;
  const progress = ((step + 1) / TOTAL_STEPS) * 100;

  const stepLabel = (() => {
    if (step === STEPS.length) return "Almost done";
    if (step === STEPS.length - 1) return "Last question";
    if (step === 0) return "First question";
    return "Next question";
  })();

  const selectOption = (key: string, optionId: string) => {
    setAnswers((a) => ({ ...a, [key]: optionId }));
    setTimeout(() => setStep((s) => s + 1), 220);
  };

  const back = () => setStep((s) => Math.max(0, s - 1));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        className="mt-4 lg:mt-5 w-full max-w-lg rounded-[18px] bg-white border border-border/60 p-6 relative overflow-hidden"
        style={{
          boxShadow:
            "0 18px 36px -14px rgba(15, 23, 42, 0.16), 0 6px 14px -8px rgba(15, 23, 42, 0.08)",
        }}
      >
        <div
          className="absolute -top-12 -right-12 w-44 h-44 rounded-full opacity-25"
          style={{
            background: `radial-gradient(closest-side, ${BRAND_ACCENT}55, transparent)`,
          }}
          aria-hidden="true"
        />
        <div
          className="relative w-12 h-12 rounded-full flex items-center justify-center mb-4"
          style={{ backgroundColor: `${BRAND_ACCENT}1A` }}
        >
          <Heart className="w-6 h-6" style={{ color: BRAND_ACCENT }} strokeWidth={2.4} fill={BRAND_ACCENT} />
        </div>
        <h3 className="relative font-display text-[20px] lg:text-[22px] font-bold leading-tight" style={{ color: BRAND_INK }}>
          Thank you{form.name ? `, ${form.name.split(" ")[0]}` : ""}.
        </h3>
        <p className="relative font-body text-[14px] text-foreground/70 mt-2 leading-relaxed">
          Our team will give you a call within 24 hours. Look out for a call from a Kolkata number.
        </p>
      </div>
    );
  }

  return (
    <div
      className="mt-4 lg:mt-5 w-full max-w-lg rounded-[18px] bg-white border border-border/60 overflow-hidden relative"
      style={{
        boxShadow:
          "0 18px 36px -14px rgba(15, 23, 42, 0.16), 0 6px 14px -8px rgba(15, 23, 42, 0.08)",
      }}
    >
      <div
        className="absolute -top-16 -right-16 w-56 h-56 rounded-full opacity-30 pointer-events-none"
        style={{
          background: `radial-gradient(closest-side, ${BRAND_ACCENT}40, transparent 70%)`,
        }}
        aria-hidden="true"
      />

      <div className="relative px-4 sm:px-5 lg:px-6 pt-4">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 mb-2.5">
          <p
            className="font-body text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.16em]"
            style={{ color: BRAND_INK }}
          >
            Free consultation
          </p>
          <span
            className="font-body text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.1em] whitespace-nowrap"
            style={{ color: BRAND_ACCENT }}
          >
            {stepLabel}
          </span>
        </div>
        <div className="h-[3px] w-full rounded-full overflow-hidden" style={{ backgroundColor: `${BRAND_INK}10` }}>
          <div
            className="h-full rounded-full transition-all duration-500 ease-out"
            style={{
              width: `${progress}%`,
              background: `linear-gradient(90deg, ${BRAND_ACCENT} 0%, #ff4f95 100%)`,
            }}
          />
        </div>
      </div>

      <div className="relative px-4 sm:px-5 lg:px-6 pt-4 pb-4">
        {isQuestion ? (
          <>
            <p className="font-body text-[10.5px] uppercase tracking-[0.16em] text-foreground/50 mb-1 font-semibold">
              {STEPS[step].eyebrow}
            </p>
            <h3
              className="font-display text-[17px] sm:text-[18px] lg:text-[19px] font-bold leading-snug mb-3"
              style={{ color: BRAND_INK }}
            >
              {STEPS[step].question}
            </h3>
            <div className="flex flex-col gap-1.5">
              {STEPS[step].options.map((opt, idx) => {
                const selected = answers[STEPS[step].key] === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => selectOption(STEPS[step].key, opt.id)}
                    className="group flex items-center gap-2.5 px-3 py-2.5 rounded-lg border bg-white transition-all text-left hover:-translate-y-0.5"
                    style={{
                      borderColor: selected ? BRAND_INK : "hsl(var(--border))",
                      backgroundColor: selected ? `${BRAND_ACCENT}0F` : "white",
                      boxShadow: selected ? `0 6px 14px -8px ${BRAND_INK}55` : undefined,
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className="w-6 h-6 rounded-md flex-shrink-0 flex items-center justify-center font-display text-[11px] font-bold transition-colors"
                      style={{
                        color: selected ? "white" : BRAND_INK,
                        backgroundColor: selected ? BRAND_ACCENT : `${BRAND_INK}0D`,
                      }}
                    >
                      {STEP_LETTERS[idx]}
                    </span>
                    <span
                      className="flex-1 font-body text-[13px] font-medium"
                      style={{ color: BRAND_INK }}
                    >
                      {opt.label}
                    </span>
                    <ArrowRight
                      className="w-4 h-4 flex-shrink-0 opacity-0 -translate-x-1 group-hover:opacity-60 group-hover:translate-x-0 transition-all"
                      style={{ color: BRAND_ACCENT }}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          <>
            <p className="font-body text-[11px] uppercase tracking-[0.16em] text-foreground/50 mb-1.5 font-semibold">
              Just three quick details
            </p>
            <h3
              className="font-display text-[18px] sm:text-[20px] lg:text-[22px] font-bold leading-snug"
              style={{ color: BRAND_INK }}
            >
              Where can we reach you?
            </h3>
            <p className="font-body text-[13px] text-foreground/65 mt-1 mb-4">
              Our team will call you within 24 hours — no spam, no SMS bombing, promise.
            </p>
            <form onSubmit={handleSubmit} className="flex flex-col gap-2.5">
              <div className="relative">
                <User
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/40"
                  aria-hidden="true"
                />
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  aria-label="Your name"
                  className="w-full h-11 pl-10 pr-3.5 rounded-xl border border-border/70 bg-white font-body text-[14px] focus:outline-none transition-all"
                  style={{ color: BRAND_INK }}
                  onFocus={focusOn}
                  onBlur={focusOff}
                />
              </div>
              <div className="relative">
                <Phone
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/40"
                  aria-hidden="true"
                />
                <span
                  className="absolute left-9 top-1/2 -translate-y-1/2 font-body text-[14px] font-semibold pr-2 border-r border-border/70"
                  style={{ color: BRAND_INK }}
                >
                  +91
                </span>
                <input
                  required
                  type="tel"
                  value={form.phone}
                  onChange={(e) =>
                    setForm({ ...form, phone: e.target.value.replace(/\D/g, "").slice(0, 10) })
                  }
                  placeholder="Phone number"
                  aria-label="Phone number"
                  className="w-full h-11 pl-[4.5rem] pr-3.5 rounded-xl border border-border/70 bg-white font-body text-[14px] focus:outline-none transition-all"
                  style={{ color: BRAND_INK }}
                  onFocus={focusOn}
                  onBlur={focusOff}
                />
              </div>
              <div className="relative">
                <MapPin
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/40"
                  aria-hidden="true"
                />
                <input
                  required
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  placeholder="Your city"
                  aria-label="Your city"
                  className="w-full h-11 pl-10 pr-3.5 rounded-xl border border-border/70 bg-white font-body text-[14px] focus:outline-none transition-all"
                  style={{ color: BRAND_INK }}
                  onFocus={focusOn}
                  onBlur={focusOff}
                />
              </div>
              <button
                type="submit"
                className="mt-2 group flex items-center justify-center gap-2 h-12 rounded-xl font-body text-[14px] font-semibold uppercase tracking-[0.06em] text-white transition-transform hover:scale-[1.01] active:scale-[0.99]"
                style={{
                  background: `linear-gradient(135deg, ${BRAND_ACCENT} 0%, #B91059 100%)`,
                  boxShadow: `0 10px 22px -8px ${BRAND_ACCENT}88`,
                }}
              >
                Book my free consultation
                <ArrowRight
                  className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </form>
          </>
        )}
      </div>

      <div
        className="relative px-4 sm:px-5 lg:px-6 py-2.5 border-t border-border/60 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5"
        style={{ backgroundColor: "rgba(14, 41, 88, 0.02)" }}
      >
        {step > 0 ? (
          <button
            type="button"
            onClick={back}
            className="inline-flex items-center gap-1 font-body text-[12px] font-medium text-foreground/65 hover:text-foreground transition-colors"
          >
            <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
            Previous
          </button>
        ) : (
          <span className="font-body text-[11px] sm:text-[11.5px] text-foreground/55">
            Takes under a minute
          </span>
        )}
        <span className="inline-flex items-center gap-1.5 font-body text-[11px] sm:text-[11.5px] text-foreground/70 min-w-0">
          <Heart className="w-3 h-3 flex-shrink-0" style={{ color: BRAND_ACCENT }} fill={BRAND_ACCENT} aria-hidden="true" />
          <span className="truncate">247 couples started this week</span>
        </span>
      </div>
    </div>
  );
}
