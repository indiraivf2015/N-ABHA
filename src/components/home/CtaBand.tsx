"use client";

import { useTranslations } from "next-intl";
import { clinic } from "@/config/clinic";
import BookConsultationLink from "@/components/BookConsultationLink";

const CtaBand = () => {
  const t = useTranslations("ctaBand");

  return (
    <section id="consult" className="bg-secondary text-secondary-foreground">
      <div className="container py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-x-10 items-center">
          <div className="lg:col-span-8">
            <p className="font-body text-[11px] uppercase tracking-[0.20em] text-secondary-foreground/55 mb-4 font-semibold">
              {t("eyebrow")}
            </p>
            <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[44px] leading-[1.08] tracking-tight font-semibold text-secondary-foreground">
              {t("title")}
            </h2>
            <p className="font-body text-base lg:text-lg text-secondary-foreground/70 leading-relaxed mt-5 max-w-2xl">
              {t("subtitle")}
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col gap-3 lg:items-end">
            <BookConsultationLink
              className="inline-flex h-12 items-center justify-center px-7 bg-background text-foreground font-body text-[13.5px] font-semibold uppercase tracking-[0.06em] hover:bg-muted transition-colors w-full lg:w-auto rounded-lg"
            >
              {t("primaryCta")}
            </BookConsultationLink>
            <a
              href="https://wa.me/919831095626"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center px-7 border border-secondary-foreground/30 text-secondary-foreground font-body text-[13.5px] font-semibold uppercase tracking-[0.06em] hover:bg-secondary-foreground/5 transition-colors w-full lg:w-auto rounded-lg"
            >
              {t("whatsappCta")}
            </a>
            <a
              href={`tel:${clinic.phones.primaryTel}`}
              className="font-mono text-[14px] tabular-nums text-secondary-foreground/85 hover:text-secondary-foreground transition-colors mt-1.5"
            >
              {t("orCall")} {clinic.phones.primary}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaBand;
