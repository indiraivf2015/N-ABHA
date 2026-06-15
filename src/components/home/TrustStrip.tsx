"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import {
  ShieldCheck,
  GraduationCap,
  Newspaper,
  Radio,
  Network,
  CalendarClock,
  type LucideIcon,
} from "lucide-react";
import { ScrollDots } from "@/components/home/ScrollDots";

type TrustItem = {
  key: string;
  abbr: string;
  icon: LucideIcon;
};

// Each badge gets a meaningful icon so the strip reads as a row of verified
// credentials rather than a wall of small text.
const ITEMS: readonly TrustItem[] = [
  { key: "nabh", abbr: "NABH", icon: ShieldCheck },
  { key: "frcog", abbr: "FRCOG", icon: GraduationCap },
  { key: "toi", abbr: "Times of India", icon: Newspaper },
  { key: "abp", abbr: "ABP Live", icon: Radio },
  { key: "indira", abbr: "Indira IVF", icon: Network },
  { key: "established", abbr: "Est. 1995", icon: CalendarClock },
];

const TrustStrip = () => {
  const t = useTranslations("trustStrip");
  const scrollerRef = useRef<HTMLUListElement>(null);

  return (
    <section
      aria-label="Accreditations, press and network"
      className="bg-gradient-to-b from-brand-pink-pale/40 via-muted to-background border-y border-border"
    >
      <div className="container py-10 lg:py-14">
        {/* Eyebrow — a single hairline + label, left-aligned on its row
            instead of centered with mirrored dots. Small typographic
            variation from neighbouring sections so the page doesn't read
            as one templated rhythm. */}
        <div className="flex items-center justify-center gap-4 mb-8 lg:mb-10">
          <span aria-hidden="true" className="h-px w-10 bg-foreground/20" />
          <p className="font-body text-[11px] uppercase tracking-[0.22em] text-brand-pink font-semibold">
            {t("eyebrow")}
          </p>
          <span aria-hidden="true" className="h-px w-10 bg-foreground/20" />
        </div>

        <ul
          ref={scrollerRef}
          className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-3 -mx-4 px-4 no-scrollbar sm:grid sm:grid-cols-3 sm:gap-3 sm:overflow-visible sm:mx-0 sm:px-0 sm:pb-0 sm:snap-none lg:grid-cols-6 lg:gap-4"
        >
          {ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.key}
                className="snap-start shrink-0 w-[44%] sm:w-auto"
              >
                {/* A subtle pill-card per credential. The whole tile shifts
                    to the brand-pink palette on hover so the strip feels
                    alive without being loud. */}
                <div
                  className="group h-full flex flex-col items-center text-center
                             rounded-2xl border border-border bg-card/70 backdrop-blur-sm
                             px-3 py-5 lg:px-4 lg:py-6
                             hover:border-brand-pink/60 hover:bg-card hover:shadow-soft
                             hover:-translate-y-0.5
                             transition-all duration-300"
                >
                  <span
                    aria-hidden="true"
                    className="inline-flex items-center justify-center
                               h-10 w-10 lg:h-11 lg:w-11 rounded-full
                               bg-brand-pink-pale text-brand-pink
                               ring-1 ring-brand-pink/15
                               group-hover:bg-brand-pink group-hover:text-brand-pink-foreground
                               group-hover:ring-brand-pink
                               transition-colors duration-300 mb-3"
                  >
                    <Icon size={18} strokeWidth={2} />
                  </span>
                  <span className="block font-display text-[12px] sm:text-[13px] lg:text-[14px] font-bold uppercase tracking-[0.08em] text-foreground group-hover:text-brand-pink transition-colors">
                    {item.abbr}
                  </span>
                  <span className="block font-body text-[9.5px] lg:text-[10px] uppercase tracking-[0.18em] text-muted-foreground mt-1.5 font-medium leading-relaxed">
                    {t(`labels.${item.key}`)}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>

        <ScrollDots
          containerRef={scrollerRef}
          count={ITEMS.length}
          hideAt="sm"
          label="Credentials"
        />
      </div>
    </section>
  );
};

export default TrustStrip;
