"use client";

import Image from "next/image";
import { ArrowRight, Calendar, MapPin, Stethoscope, Heart, ShieldCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import HeroIntakeForm from "@/components/HeroIntakeForm";
import { useBookConsultation } from "@/components/BookConsultationProvider";
import heroImage from "@/assets/home-hero.png";

const HeroSection = () => {
  const t = useTranslations("heroV4");
  const { open: openBookDialog } = useBookConsultation();

  return (
    <section id="hero" className="relative bg-background overflow-hidden">
      <div className="container py-6 sm:py-7 lg:py-6 xl:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-8 xl:gap-12 items-stretch">
          <div className="relative order-2 lg:order-1 flex items-end justify-center min-h-[260px] sm:min-h-[360px] lg:min-h-[580px]">
            <div
              className="absolute left-[8%] right-[8%] bottom-6 lg:bottom-12 h-[60%] lg:h-[65%] rounded-[50%] pointer-events-none"
              aria-hidden="true"
              style={{
                background:
                  "radial-gradient(50% 50% at 50% 50%, rgba(224, 21, 111, 0.10) 0%, rgba(224, 21, 111, 0.04) 55%, transparent 80%)",
                filter: "blur(10px)",
              }}
            />

            {/* Decorative dot grid — hidden below lg since on mobile/tablet
                the image stacks under the text and the dots would orphan
                themselves mid-page. */}
            <svg
              className="hidden lg:block absolute top-6 left-6 w-[76px] h-[76px] pointer-events-none"
              viewBox="0 0 76 76"
              fill="none"
              aria-hidden="true"
            >
              {Array.from({ length: 4 }).map((_, row) =>
                Array.from({ length: 4 }).map((__, col) => (
                  <circle
                    key={`${row}-${col}`}
                    cx={5 + col * 22}
                    cy={5 + row * 22}
                    r={2}
                    className="fill-brand-pink"
                    opacity={0.45}
                  />
                ))
              )}
            </svg>

            <Image
              src={heroImage}
              alt={t("imageAlt")}
              priority
              fetchPriority="high"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="relative object-contain object-bottom w-auto h-[280px] sm:h-[400px] md:h-[460px] lg:h-full lg:max-h-[600px] max-w-full mb-4 sm:mb-6 lg:mb-10"
            />

            <div
              className="hidden lg:flex absolute top-6 right-4 xl:right-6 items-center gap-3 bg-white rounded-2xl px-4 py-3 max-w-[180px] animate-fade-in-soft"
              style={{
                boxShadow:
                  "0 18px 36px -14px rgba(15, 23, 42, 0.18), 0 4px 12px -6px rgba(15, 23, 42, 0.08)",
                animationDelay: "200ms",
              }}
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-brand-pink/10">
                <Heart
                  className="w-5 h-5 animate-heartbeat text-brand-pink fill-brand-pink"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-display text-[22px] font-bold tracking-tight text-foreground">
                  30+
                </span>
                <span className="font-body text-[11px] text-foreground/65 leading-snug">
                  Years of trust
                  <br />
                  in Kolkata
                </span>
              </div>
            </div>

            <div
              className="hidden lg:flex absolute bottom-6 left-2 xl:left-4 items-center gap-2.5 bg-white rounded-full pl-2 pr-4 py-2 animate-fade-in-soft"
              style={{
                boxShadow:
                  "0 14px 28px -12px rgba(15, 23, 42, 0.16), 0 4px 10px -6px rgba(15, 23, 42, 0.08)",
                animationDelay: "350ms",
              }}
            >
              <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 bg-foreground/[0.08]">
                <ShieldCheck
                  className="w-4 h-4 text-foreground"
                  strokeWidth={2.25}
                  aria-hidden="true"
                />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-body text-[11.5px] font-semibold uppercase tracking-[0.08em] text-foreground">
                  NABH · FRCOG
                </span>
                <span className="font-body text-[10px] text-foreground/55 leading-snug">
                  Accredited specialists
                </span>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 flex flex-col justify-center lg:pl-14 xl:pl-20">
            <h1 className="font-display text-[28px] sm:text-[34px] md:text-[38px] lg:text-[42px] xl:text-[46px] leading-[1.1] tracking-[-0.02em] font-bold text-foreground">
              {t("headline")}
            </h1>

            <p className="font-body text-[15px] sm:text-[16px] lg:text-[17px] leading-[1.55] text-foreground/65 mt-3 lg:mt-4 max-w-[480px]">
              {t("tagline")}
            </p>

            <HeroIntakeForm />
          </div>
        </div>
      </div>

      <div className="container pb-10 sm:pb-12 lg:pb-16 pt-4 sm:pt-6 lg:pt-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 lg:gap-4">
          <button
            type="button"
            onClick={openBookDialog}
            className="group w-full flex items-center justify-between gap-3 px-5 sm:px-5 lg:px-7 py-4 sm:py-5 lg:py-6 text-white transition-all hover:-translate-y-0.5 rounded-lg bg-gradient-to-br from-brand-pink to-brand-pink-deep text-left"
            style={{
              boxShadow: "0 10px 24px -10px rgba(224, 21, 111, 0.55), 0 2px 6px -2px rgba(224, 21, 111, 0.35)",
            }}
          >
            <span className="flex items-center gap-3 sm:gap-3.5 min-w-0">
              <Calendar className="w-5 h-5 lg:w-6 lg:h-6 flex-shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span className="font-display text-[14px] sm:text-[14.5px] lg:text-[17px] font-semibold tracking-tight leading-tight text-left">
                {t("ctas.book")}
              </span>
            </span>
            <ArrowRight className="w-4 h-4 lg:w-5 lg:h-5 flex-shrink-0 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </button>

          <a
            href="/en/doctors"
            className="group flex items-center justify-between gap-3 px-5 sm:px-5 lg:px-7 py-4 sm:py-5 lg:py-6 bg-white border border-border hover:border-brand-pink/40 hover:bg-brand-pink/[0.03] transition-all hover:-translate-y-0.5 rounded-lg text-foreground"
          >
            <span className="flex items-center gap-3 sm:gap-3.5 min-w-0">
              <Stethoscope className="w-5 h-5 lg:w-6 lg:h-6 flex-shrink-0 text-brand-pink" strokeWidth={1.75} aria-hidden="true" />
              <span className="font-display text-[14px] sm:text-[14.5px] lg:text-[17px] font-semibold tracking-tight leading-tight text-left">
                {t("ctas.findDoctor")}
              </span>
            </span>
            <ArrowRight className="w-4 h-4 lg:w-5 lg:h-5 flex-shrink-0 group-hover:translate-x-1 transition-transform text-brand-pink" aria-hidden="true" />
          </a>

          <a
            href="/en/treatments"
            className="group flex items-center justify-between gap-3 px-5 sm:px-5 lg:px-7 py-4 sm:py-5 lg:py-6 bg-white border border-border hover:border-brand-pink/40 hover:bg-brand-pink/[0.03] transition-all hover:-translate-y-0.5 rounded-lg text-foreground"
          >
            <span className="flex items-center gap-3 sm:gap-3.5 min-w-0">
              <MapPin className="w-5 h-5 lg:w-6 lg:h-6 flex-shrink-0 text-brand-pink" strokeWidth={1.75} aria-hidden="true" />
              <span className="font-display text-[14px] sm:text-[14.5px] lg:text-[17px] font-semibold tracking-tight leading-tight text-left">
                {t("ctas.exploreTreatments")}
              </span>
            </span>
            <ArrowRight className="w-4 h-4 lg:w-5 lg:h-5 flex-shrink-0 group-hover:translate-x-1 transition-transform text-brand-pink" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
