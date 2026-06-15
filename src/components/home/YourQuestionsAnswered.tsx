"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useBookConsultation } from "@/components/BookConsultationProvider";

// Six tabs mirror the editorial buckets we use across consult-room
// conversations: process > cost > pain > emotional > male factor > us.
const CATEGORY_KEYS = [
  "process",
  "cost",
  "painSafety",
  "emotional",
  "male",
  "about",
] as const;
type CategoryKey = (typeof CATEGORY_KEYS)[number];

const Q_KEYS = ["q1", "q2", "q3", "q4", "q5", "q6", "q7", "q8", "q9", "q10"] as const;

const YourQuestionsAnswered = () => {
  const t = useTranslations("faq");
  const [activeTab, setActiveTab] = useState<CategoryKey>(CATEGORY_KEYS[0]);
  const { open: openBookDialog } = useBookConsultation();

  return (
    <section
      id="faq"
      aria-label="Frequently asked questions"
      className="bg-muted/40 border-y border-border"
    >
      <div className="container py-16 lg:py-24">
        {/* Header — editorial, left-aligned to match the rest of the page. */}
        <div className="max-w-3xl mb-10 lg:mb-12">
          <p className="font-body text-[11px] uppercase tracking-[0.22em] text-brand-pink font-semibold mb-4">
            {t("eyebrow")}
          </p>
          <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[44px] leading-[1.08] tracking-[-0.02em] font-bold text-foreground">
            {t("heading")}
          </h2>
          <p className="font-body text-[15px] lg:text-[16px] text-muted-foreground leading-relaxed mt-5">
            {t("subheading")}
          </p>
        </div>

        {/* Category tabs — chips. Active gets the solid brand-pink fill (matches
            the Hero primary CTA); inactive sits as a hairline pill that picks
            up the brand on hover. Typography is uppercase+tracked, matching
            every other categorical control on the page (CtaBand buttons,
            BlogTeaser "Read", FindADoctorLite "View all", etc.). */}
        <div
          role="tablist"
          aria-label="Question categories"
          className="flex gap-2 overflow-x-auto snap-x snap-mandatory pb-2 -mx-4 px-4 no-scrollbar mb-8 lg:mb-10 sm:flex-wrap sm:overflow-visible sm:mx-0 sm:px-0 sm:pb-0 sm:snap-none"
        >
          {CATEGORY_KEYS.map((cat) => {
            const isActive = activeTab === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`faq-panel-${cat}`}
                onClick={() => setActiveTab(cat)}
                className={`font-body text-[11px] lg:text-[11.5px] uppercase tracking-[0.14em] font-semibold px-4 py-2.5 rounded-full border whitespace-nowrap snap-start shrink-0 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink/40 ${
                  isActive
                    ? "bg-brand-pink text-brand-pink-foreground border-brand-pink shadow-sm"
                    : "border-border text-muted-foreground bg-background/60 hover:border-brand-pink/40 hover:text-foreground"
                }`}
              >
                {t(`categories.${cat}`)}
              </button>
            );
          })}
        </div>

        {/* Accordion — keyed on the active tab so it re-mounts (and resets
            open state) when the user switches category. */}
        <Accordion
          key={activeTab}
          type="single"
          collapsible
          id={`faq-panel-${activeTab}`}
          role="tabpanel"
          aria-labelledby={`faq-tab-${activeTab}`}
          className="bg-background border border-border divide-y divide-border rounded-2xl overflow-hidden"
        >
          {Q_KEYS.map((qKey, i) => (
            <AccordionItem
              key={qKey}
              value={qKey}
              className="border-b-0 px-6 lg:px-7"
            >
              <AccordionTrigger className="group text-left font-display font-semibold text-foreground hover:no-underline py-5 lg:py-6 text-[15.5px] lg:text-[16.5px] tracking-tight gap-6 [&[data-state=open]>span>span:first-child]:text-brand-pink">
                <span className="flex items-baseline gap-4 flex-1">
                  {/* Step-counter style: matches SpecialtyHubGrid step
                      numbers exactly (mono · uppercase · tracked · semibold ·
                      tabular). Goes brand-pink when its row is open. */}
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] font-semibold tabular-nums text-muted-foreground transition-colors w-8 shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="leading-snug">{t(`${activeTab}.${qKey}.q`)}</span>
                </span>
              </AccordionTrigger>
              <AccordionContent className="font-body text-muted-foreground text-[14.5px] leading-relaxed pb-6 lg:pl-[3rem]">
                <p>{t(`${activeTab}.${qKey}.a`)}</p>
                <button
                  type="button"
                  onClick={openBookDialog}
                  className="inline-flex items-center gap-1.5 mt-4 font-body text-[12px] uppercase tracking-[0.14em] font-semibold text-brand-pink hover:text-brand-pink-deep transition-colors"
                >
                  <span>{t("bookCta")}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default YourQuestionsAnswered;
