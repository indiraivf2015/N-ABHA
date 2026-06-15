"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ChevronUp,
  ChevronDown,
  TestTube2,
  Microscope,
  Activity,
  Snowflake,
  HeartCrack,
  CircleSlash,
  Stethoscope,
  Baby,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

type Specialty = {
  slug: string;
  icon: LucideIcon;
  image: string;
};

const SPECIALTIES: readonly Specialty[] = [
  { slug: "ivf", icon: TestTube2, image: "/specialties/ivf.png" },
  { slug: "icsi", icon: Microscope, image: "/specialties/icsi.png" },
  { slug: "iui", icon: Activity, image: "/specialties/iui.png" },
  { slug: "egg-freezing", icon: Snowflake, image: "/specialties/egg-freezing.png" },
  { slug: "recurrent-pregnancy-loss", icon: HeartCrack, image: "/specialties/recurrent-pregnancy-loss.png" },
  { slug: "male-infertility", icon: CircleSlash, image: "/specialties/male-infertility-v2.png" },
  { slug: "pcos", icon: Stethoscope, image: "/specialties/pcos.png" },
  { slug: "endometriosis", icon: Baby, image: "/specialties/endometriosis.png" },
];

const VISIBLE = 5;

const MIDDLE_OFFSET = Math.floor(VISIBLE / 2);
const WHEEL_THROTTLE_MS = 280;

const SpecialtyHubGrid = () => {
  const t = useTranslations("specialtyPanel");
  const [activeIdx, setActiveIdx] = useState(MIDDLE_OFFSET);
  const [windowStart, setWindowStart] = useState(0);
  const navRef = useRef<HTMLElement | null>(null);
  const wheelLockRef = useRef(false);

  const active = SPECIALTIES[activeIdx];
  const ActiveIcon = active.icon;

  const canScrollUp = windowStart > 0;
  const canScrollDown = windowStart < SPECIALTIES.length - VISIBLE;

  const scrollUp = () => {
    setWindowStart((s) => {
      const next = Math.max(0, s - 1);
      setActiveIdx(next + MIDDLE_OFFSET);
      return next;
    });
  };
  const scrollDown = () => {
    setWindowStart((s) => {
      const next = Math.min(SPECIALTIES.length - VISIBLE, s + 1);
      setActiveIdx(next + MIDDLE_OFFSET);
      return next;
    });
  };

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();

      if (wheelLockRef.current) return;
      if (Math.abs(e.deltaY) < 4) return;

      wheelLockRef.current = true;
      setTimeout(() => {
        wheelLockRef.current = false;
      }, WHEEL_THROTTLE_MS);

      if (e.deltaY > 0) {
        scrollDown();
      } else {
        scrollUp();
      }
    };

    nav.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      nav.removeEventListener("wheel", handleWheel);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const visibleItems = SPECIALTIES.slice(windowStart, windowStart + VISIBLE);

  return (
    <section id="specialties" className="bg-muted/40 border-y border-border">
      <div className="container py-16 lg:py-24">
        <div className="text-center mb-12 lg:mb-14 max-w-2xl mx-auto">
          <p className="font-body text-[11px] uppercase tracking-[0.22em] text-brand-pink font-semibold mb-3">
            What we treat
          </p>
          <h2 className="font-display text-[30px] sm:text-[36px] lg:text-[42px] leading-[1.1] tracking-[-0.02em] font-bold text-foreground">
            {t("title")}
          </h2>
          <p className="font-body text-[15px] lg:text-[16px] text-muted-foreground mt-3 leading-relaxed">
            {t("subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* Left: tab list — simple text style with polish */}
          <nav
            ref={navRef}
            className="lg:col-span-4 relative bg-white border border-border rounded-2xl flex flex-col py-3 lg:py-4 overflow-hidden transition-shadow duration-300 hover:shadow-[0_20px_40px_-16px_rgba(15,23,42,0.20),0_8px_18px_-10px_rgba(15,23,42,0.10)]"
            style={{
              boxShadow:
                "0 10px 24px -12px rgba(15, 23, 42, 0.12), 0 3px 10px -4px rgba(15, 23, 42, 0.06)",
              minHeight: "560px",
            }}
            aria-label="Specialty list (scroll to navigate)"
          >
            <button
              type="button"
              onClick={scrollUp}
              disabled={!canScrollUp}
              className="relative flex items-center justify-center py-2 transition-colors disabled:cursor-not-allowed hover:scale-110 active:scale-95"
              style={{
                color: canScrollUp ? "rgba(14, 41, 88, 0.50)" : "rgba(14, 41, 88, 0.15)",
              }}
              aria-label={t("scrollUpAria")}
            >
              <ChevronUp className="w-4 h-4" strokeWidth={2.25} aria-hidden="true" />
            </button>

            <ul className="relative flex flex-col flex-1 justify-evenly">
              {visibleItems.map((s) => {
                const realIdx = SPECIALTIES.indexOf(s);
                const isActive = realIdx === activeIdx;
                const stepNumber = String(realIdx + 1).padStart(2, "0");
                return (
                  <li key={s.slug}>
                    <button
                      type="button"
                      onClick={() => setActiveIdx(realIdx)}
                      aria-current={isActive ? "true" : undefined}
                      className="group relative w-full text-center py-4 lg:py-5 transition-all hover:-translate-y-0.5"
                    >
                      {isActive && (
                        <span
                          className="absolute inset-x-6 inset-y-1 rounded-2xl pointer-events-none"
                          style={{
                            background:
                              "radial-gradient(60% 70% at 50% 50%, rgba(14, 41, 88, 0.06), transparent 75%)",
                          }}
                          aria-hidden="true"
                        />
                      )}
                      <span
                        className={`relative font-mono text-[10px] uppercase tracking-[0.18em] font-semibold transition-colors mb-1.5 block ${
                          isActive ? "text-brand-pink" : "text-foreground/30"
                        }`}
                      >
                        {stepNumber}
                      </span>
                      <span
                        className={`relative font-display font-bold tracking-tight transition-all duration-300 block ${
                          isActive ? "text-foreground" : "text-foreground/30"
                        }`}
                        style={{
                          fontSize: isActive ? "24px" : "17px",
                          lineHeight: 1.15,
                        }}
                      >
                        {t(`items.${s.slug}.name`)}
                      </span>
                      {isActive && (
                        <span
                          className="relative block mx-auto mt-2 h-[2.5px] rounded-full transition-all duration-300 w-9 bg-gradient-to-r from-transparent via-brand-pink to-transparent"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>

            <button
              type="button"
              onClick={scrollDown}
              disabled={!canScrollDown}
              className="relative flex items-center justify-center py-2 transition-colors disabled:cursor-not-allowed hover:scale-110 active:scale-95"
              style={{
                color: canScrollDown ? "rgba(14, 41, 88, 0.50)" : "rgba(14, 41, 88, 0.15)",
              }}
              aria-label={t("scrollDownAria")}
            >
              <ChevronDown className="w-4 h-4" strokeWidth={2.25} aria-hidden="true" />
            </button>

            <div
              className="absolute right-3 lg:right-4 top-1/2 -translate-y-1/2 flex flex-col items-center gap-2"
              aria-label="Quick jump to specialty"
            >
              {SPECIALTIES.map((s, idx) => {
                const isCurrent = idx === activeIdx;
                const specialtyName = t(`items.${s.slug}.name`);
                return (
                  <button
                    key={`pill-${s.slug}`}
                    type="button"
                    onClick={() => {
                      setActiveIdx(idx);
                      if (idx < windowStart) setWindowStart(idx);
                      if (idx >= windowStart + VISIBLE)
                        setWindowStart(Math.min(idx, SPECIALTIES.length - VISIBLE));
                    }}
                    aria-label={`Go to ${specialtyName}`}
                    aria-current={isCurrent ? "true" : undefined}
                    className={`rounded-full transition-all duration-300 ease-out hover:scale-110 ${
                      isCurrent ? "bg-foreground" : "bg-foreground/20"
                    }`}
                    style={{
                      width: "6px",
                      height: isCurrent ? "24px" : "6px",
                    }}
                  />
                );
              })}
            </div>
          </nav>

          {/* Right: image panel + overlay card */}
          <div
            className="lg:col-span-8 relative overflow-hidden rounded-2xl bg-white"
            style={{ minHeight: "560px" }}
          >
            <div
              className="absolute inset-0 pointer-events-none z-[1]"
              style={{
                background:
                  "linear-gradient(135deg, rgba(252, 228, 238, 0.55) 0%, rgba(255, 255, 255, 0.25) 60%, rgba(252, 228, 238, 0.35) 100%)",
              }}
              aria-hidden="true"
            />

            <Image
              key={active.slug}
              src={active.image}
              alt={t(`items.${active.slug}.imageAlt`)}
              fill
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="object-cover animate-fade-in-soft"
              priority={false}
            />

            <div
              className="absolute inset-0 pointer-events-none z-[2]"
              style={{
                background:
                  "linear-gradient(180deg, transparent 35%, rgba(255, 255, 255, 0.55) 75%, rgba(255, 255, 255, 0.92) 100%)",
              }}
              aria-hidden="true"
            />

            <div
              className="absolute z-[3] top-4 right-4 lg:top-5 lg:right-5 flex items-center gap-2 bg-white/95 backdrop-blur-sm rounded-full pl-1.5 pr-3.5 py-1.5"
              style={{
                boxShadow:
                  "0 10px 24px -12px rgba(15, 23, 42, 0.18), 0 2px 6px -2px rgba(15, 23, 42, 0.08)",
              }}
            >
              <Image
                src="/abha-logo.png"
                alt="Abha"
                width={28}
                height={28}
                className="w-7 h-7 object-contain"
                priority={false}
              />
              <span className="font-display text-[12px] font-bold uppercase tracking-[0.14em] text-brand-pink">
                Abha Surgy
              </span>
            </div>

            <article
              key={`card-${active.slug}`}
              className="absolute z-[3] right-4 lg:right-6 bottom-4 lg:bottom-6 w-[calc(100%-32px)] sm:w-[400px] lg:w-[440px] bg-white/95 backdrop-blur-sm border border-border rounded-2xl p-6 lg:p-7 animate-fade-in-soft"
              style={{
                boxShadow:
                  "0 24px 48px -20px rgba(15, 23, 42, 0.22), 0 8px 20px -10px rgba(15, 23, 42, 0.10)",
              }}
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 bg-brand-pink/10">
                  <ActiveIcon
                    className="w-5 h-5 text-brand-pink"
                    strokeWidth={1.85}
                    aria-hidden="true"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-body text-[10.5px] uppercase tracking-[0.18em] font-semibold mb-0.5 text-brand-pink">
                    {t(`items.${active.slug}.name`)}
                  </p>
                  <h3 className="font-display text-[17px] lg:text-[19px] font-bold tracking-tight leading-snug text-foreground">
                    {t(`items.${active.slug}.headline`)}
                  </h3>
                </div>
              </div>

              <p className="font-body text-[13.5px] lg:text-[14px] text-muted-foreground leading-[1.6] mb-4">
                {t(`items.${active.slug}.blurb`)}
              </p>

              <Link
                href={`/treatments/${active.slug}` as never}
                className="group inline-flex items-center gap-1.5 font-body text-[12px] uppercase tracking-[0.10em] font-semibold transition-colors text-brand-pink hover:text-brand-pink-deep"
              >
                <span className="underline underline-offset-4 decoration-2">
                  {t("knowMore")}
                </span>
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecialtyHubGrid;
