"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { clinic } from "@/config/clinic";

// Ease-out cubic gives the count-up a "fast then settle" feel rather than a
// mechanical linear ramp — important for figures we want to feel earned,
// not arbitrary.
const easeOutCubic = (t: number): number => 1 - Math.pow(1 - t, 3);

function useCountUp(
  target: number,
  start: boolean,
  durationMs = 1800,
  delayMs = 0,
): number {
  const [value, setValue] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!start || startedRef.current) return;

    const prefersReduced =
      globalThis.window?.matchMedia("(prefers-reduced-motion: reduce)").matches ?? false;

    if (prefersReduced) {
      setValue(target);
      startedRef.current = true;
      return;
    }

    startedRef.current = true;
    let rafId = 0;
    let startTs = 0;

    const tick = (now: number) => {
      if (!startTs) startTs = now + delayMs;
      const elapsed = now - startTs;
      if (elapsed < 0) {
        rafId = requestAnimationFrame(tick);
        return;
      }
      const progress = Math.min(1, elapsed / durationMs);
      setValue(Math.round(target * easeOutCubic(progress)));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [start, target, durationMs, delayMs]);

  return value;
}

type StatItemProps = {
  target: number;
  suffix: string;
  label: string;
  caption: string;
  inView: boolean;
  delayMs: number;
};

function StatItem({ target, suffix, label, caption, inView, delayMs }: Readonly<StatItemProps>) {
  const value = useCountUp(target, inView, 1800, delayMs);
  const finalFormatted = target.toLocaleString("en-IN");
  const currentFormatted = value.toLocaleString("en-IN");

  return (
    <li className="relative border-t border-foreground/15 pt-5">
      <div
        className="flex items-baseline gap-1"
        aria-label={`${finalFormatted}${suffix} ${label}`}
      >
        <span
          aria-hidden="true"
          className="font-display font-bold text-[60px] sm:text-[68px] lg:text-[80px] leading-[0.95] tabular-nums text-foreground tracking-[-0.025em]"
        >
          {currentFormatted}
        </span>
        {suffix && (
          <span
            aria-hidden="true"
            className="font-display font-bold text-[26px] lg:text-[34px] leading-none text-brand-pink translate-y-[-0.5em]"
          >
            {suffix}
          </span>
        )}
      </div>

      <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-foreground font-bold mt-5">
        {label}
      </p>
      <p className="font-body text-[12.5px] lg:text-[13px] text-muted-foreground mt-1.5 leading-[1.55]">
        {caption}
      </p>
    </li>
  );
}

const StatsStrip = () => {
  const t = useTranslations("statsStrip");
  const sectionRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  // Single observer on the numerals column triggers all four stats to begin
  // counting together. We disconnect after the first intersection so the
  // animation never replays on subsequent scrolls (would feel jittery).
  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.35, rootMargin: "0px 0px -10% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Order matters: years and pregnancies are the headline figures; centres
  // and pregnancy rate close out the row. Don't sort alphabetically.
  const stats = [
    { target: clinic.stats.yearsOfCare, suffix: "+", labelKey: "years" },
    { target: clinic.stats.successfulPregnancies, suffix: "+", labelKey: "pregnancies" },
    { target: clinic.stats.centresCount, suffix: "", labelKey: "centres" },
    { target: clinic.stats.clinicalPregnancyRatePercent, suffix: "%", labelKey: "rate" },
  ] as const;

  return (
    // Deliberately editorial / asymmetric. No centered eyebrow, no rounded
    // card, no brand-pink hover wash — those patterns are doing the work in
    // TrustStrip just above, so this section breaks rhythm on purpose:
    // statement on the left, numerals on the right, hairline rules between.
    <section aria-label="Abha Surgy Centre by the numbers" className="bg-background">
      <div className="container py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* ── LEFT (≈40 %): editorial statement ─────────────────────── */}
          <div className="lg:col-span-5 lg:pr-6">
            <p className="font-body text-[11px] uppercase tracking-[0.22em] text-brand-pink font-semibold mb-5">
              {t("eyebrow")} —
            </p>
            <h2 className="font-display text-[30px] sm:text-[36px] lg:text-[44px] leading-[1.05] tracking-[-0.02em] font-bold text-foreground">
              {t("headline")}
            </h2>
            {/* Lede sits as a pull-quote with a thin pink vertical rule —
                a small typesetting flourish that templated layouts skip. */}
            <p className="font-body text-[15px] lg:text-[16px] leading-[1.65] text-muted-foreground border-l-2 border-brand-pink/55 pl-5 mt-7">
              {t("lede")}
            </p>
            <Link
              href="/success-rates"
              className="group inline-flex items-center gap-2 mt-8 font-body text-[12px] uppercase tracking-[0.18em] font-bold text-foreground hover:text-brand-pink transition-colors"
            >
              <span>{t("readMethodology")}</span>
              <ArrowUpRight
                size={14}
                strokeWidth={2.2}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* ── RIGHT (≈60 %): numerals stacked editorially ──────────── */}
          <div className="lg:col-span-7" ref={sectionRef}>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 lg:gap-x-14 gap-y-10 lg:gap-y-12">
              {stats.map((stat, i) => (
                <StatItem
                  key={stat.labelKey}
                  target={stat.target}
                  suffix={stat.suffix}
                  label={t(`labels.${stat.labelKey}`)}
                  caption={t(`captions.${stat.labelKey}`)}
                  inView={inView}
                  delayMs={i * 120}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsStrip;
