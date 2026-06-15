"use client";

import { Globe2, ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { clinic } from "@/config/clinic";

const BangladeshStrip = () => {
  const t = useTranslations("bangladeshStrip");

  return (
    <section className="bg-background">
      <div className="container py-16 lg:py-20">
        <div className="bg-primary-pale border border-primary/15 grid grid-cols-1 lg:grid-cols-12 gap-y-6 lg:gap-x-10 p-8 lg:p-12 rounded-2xl">
          <div className="lg:col-span-1 flex items-start justify-start">
            <Globe2 className="w-9 h-9 text-primary" strokeWidth={1.5} aria-hidden="true" />
          </div>
          <div className="lg:col-span-7">
            <p className="font-body text-[11px] uppercase tracking-[0.22em] text-brand-pink mb-3 font-semibold">
              {t("eyebrow")}
            </p>
            <h2 className="font-display text-[22px] lg:text-[26px] leading-snug font-semibold text-foreground tracking-tight">
              {t("title")}
            </h2>
            <p className="font-body text-[14.5px] text-foreground/75 leading-relaxed mt-3 max-w-xl">
              {t("description")}
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-center gap-3">
            <p className="font-body text-[10.5px] uppercase tracking-[0.16em] text-muted-foreground font-semibold">
              {t("contactLabel")}
            </p>
            <a
              href={`tel:${clinic.phones.bangladeshTel}`}
              className="font-mono text-[16px] lg:text-[18px] tabular-nums text-foreground font-medium hover:text-primary transition-colors"
            >
              {clinic.phones.bangladesh}
            </a>
            <Link
              href="/bangladesh-corridor"
              className="inline-flex items-center gap-1.5 font-body text-[12.5px] uppercase tracking-[0.12em] font-semibold text-primary hover:text-brand-pink transition-colors mt-1"
            >
              {t("learnMore")}
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BangladeshStrip;
