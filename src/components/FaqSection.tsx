"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useBookConsultation } from "@/components/BookConsultationProvider";

const CATEGORY_KEYS = ["process", "cost", "painSafety", "emotional", "male", "about"] as const;
const Q_KEYS = ["q1", "q2", "q3", "q4", "q5", "q6", "q7", "q8", "q9", "q10"] as const;

const FaqSection = () => {
  const t = useTranslations("faq");
  const [activeTab, setActiveTab] = useState<(typeof CATEGORY_KEYS)[number]>(CATEGORY_KEYS[0]);
  const { open: openBookDialog } = useBookConsultation();

  return (
    <section id="faq" className="py-10 lg:py-14 bg-muted/30">
      <div className="container max-w-4xl">
        <div className="text-center mb-10">
          <p className="font-body text-sm font-semibold text-primary mb-2 tracking-wide uppercase">{t("eyebrow")}</p>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-3">
            {t("heading")}
          </h2>
          <p className="font-body text-muted-foreground text-base max-w-2xl mx-auto">
            {t("subheading")}
          </p>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {CATEGORY_KEYS.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`font-body text-sm px-4 py-1.5 rounded-pill border transition-all duration-200 ${
                activeTab === cat
                  ? "bg-primary text-primary-foreground border-primary"
                  : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {t(`categories.${cat}`)}
            </button>
          ))}
        </div>

        <Accordion type="single" collapsible className="space-y-2">
          {Q_KEYS.map((qKey, i) => (
            <AccordionItem
              key={`${activeTab}-${i}`}
              value={`${activeTab}-${i}`}
              className="bg-card rounded-2xl border border-border shadow-soft px-5 overflow-hidden data-[state=open]:shadow-card transition-shadow"
            >
              <AccordionTrigger className="text-left font-body font-semibold text-foreground hover:no-underline py-4 text-[15px]">
                {t(`${activeTab}.${qKey}.q`)}
              </AccordionTrigger>
              <AccordionContent className="font-body text-muted-foreground text-sm leading-relaxed pb-5">
                {t(`${activeTab}.${qKey}.a`)}
                <button
                  type="button"
                  onClick={openBookDialog}
                  className="block mt-3 text-primary font-semibold text-sm hover:text-brand-pink transition-colors text-left"
                >
                  {t("bookCta")}
                </button>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FaqSection;
