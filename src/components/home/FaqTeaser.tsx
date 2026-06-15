"use client";

import { useState } from "react";
import { Plus, Minus, ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const QUESTIONS = ["whatIsIvf", "successRates", "cost", "timeline", "ageLimits", "insurance"] as const;

const FaqTeaser = () => {
  const t = useTranslations("faqTeaser");
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <section id="faq" className="bg-muted border-y border-border">
      <div className="container py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-10">
          <div className="lg:col-span-4">
            <p className="font-body text-[11px] uppercase tracking-[0.22em] text-brand-pink mb-4 font-semibold">
              {t("eyebrow")}
            </p>
            <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[40px] leading-[1.1] tracking-tight font-semibold text-foreground">
              {t("title")}
            </h2>
            <p className="font-body text-base text-muted-foreground leading-relaxed mt-6">
              {t("subtitle")}
            </p>
            <Link
              href="/faq"
              className="inline-flex items-center gap-1.5 mt-6 font-body text-[12.5px] uppercase tracking-[0.12em] font-semibold text-primary hover:text-brand-pink transition-colors"
            >
              {t("viewAll")}
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <ul className="lg:col-span-8 bg-background border border-border divide-y divide-border rounded-2xl overflow-hidden">
            {QUESTIONS.map((q, idx) => {
              const isOpen = openIdx === idx;
              return (
                <li key={q}>
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-start justify-between gap-6 text-left px-6 lg:px-7 py-5 lg:py-6 hover:bg-muted/30 transition-colors"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-[12px] tabular-nums text-muted-foreground">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-[16px] lg:text-[18px] font-semibold text-foreground tracking-tight leading-snug">
                        {t(`items.${q}.question`)}
                      </span>
                    </span>
                    {isOpen ? (
                      <Minus className="w-4 h-4 mt-1.5 text-primary flex-shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    ) : (
                      <Plus className="w-4 h-4 mt-1.5 text-muted-foreground flex-shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-6 lg:px-7 pb-6 lg:pb-7 pl-[3.5rem] lg:pl-[4.5rem]">
                      <p className="font-body text-[14.5px] text-muted-foreground leading-relaxed">
                        {t(`items.${q}.answer`)}
                      </p>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default FaqTeaser;
