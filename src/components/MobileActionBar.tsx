"use client";

import { Phone, MessageCircle, Calendar, ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { useBookConsultation } from "@/components/BookConsultationProvider";

const MobileActionBar = () => {
  const t = useTranslations("mobileBar");
  const { open: openBookDialog } = useBookConsultation();

  return (
    <div
      className="lg:hidden fixed inset-x-0 bottom-0 z-40 pointer-events-none"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="px-3 pb-3 pt-2 pointer-events-none">
        <section
          aria-label={t("regionAria")}
          className="pointer-events-auto mx-auto max-w-md flex items-center gap-1.5 p-1.5 rounded-full bg-background/95 backdrop-blur-md border border-border/70"
          style={{
            boxShadow:
              "0 22px 48px -16px rgba(15, 23, 42, 0.32), 0 8px 18px -8px rgba(15, 23, 42, 0.18)",
          }}
        >
          <button
            type="button"
            onClick={openBookDialog}
            className="group relative flex-1 flex items-center justify-between gap-2.5 pl-4 pr-3 h-12 rounded-full text-white bg-gradient-to-br from-brand-pink to-brand-pink-deep overflow-hidden transition-transform hover:scale-[1.005] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/60"
            aria-label={t("bookAria")}
          >
            <span
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-12 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-12"
            />
            <span className="relative flex items-center gap-2 min-w-0">
              <span className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0">
                <Calendar className="w-3.5 h-3.5" strokeWidth={2.25} aria-hidden="true" />
              </span>
              <span className="font-display text-[13.5px] font-semibold tracking-tight leading-none truncate">
                {t("bookPrimary")}
              </span>
            </span>
            <ArrowRight
              className="relative w-4 h-4 flex-shrink-0 opacity-90 group-hover:translate-x-0.5 transition-transform"
              strokeWidth={2.25}
              aria-hidden="true"
            />
          </button>

          <a
            href="tel:+919831095626"
            className="relative w-12 h-12 flex items-center justify-center rounded-full bg-brand-pink/[0.08] text-brand-pink hover:bg-brand-pink/[0.14] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink/40"
            aria-label={`${t("callAria")} — ${t("openNow")}`}
          >
            <Phone className="w-[18px] h-[18px]" strokeWidth={2.25} aria-hidden="true" />
            <span
              aria-hidden="true"
              className="absolute top-1 right-1 flex h-2 w-2"
            >
              <span className="absolute inline-flex h-full w-full rounded-full bg-green-wa opacity-60 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-wa border-2 border-background" />
            </span>
          </a>

          <a
            href="https://wa.me/919831095626"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 flex items-center justify-center rounded-full bg-green-wa text-white hover:opacity-95 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-green-wa"
            aria-label={t("whatsappAria")}
          >
            <MessageCircle className="w-[18px] h-[18px]" strokeWidth={2.25} aria-hidden="true" />
          </a>
        </section>
      </div>
    </div>
  );
};

export default MobileActionBar;
