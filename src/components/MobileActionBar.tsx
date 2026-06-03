"use client";

import { Phone, MessageCircle, Calendar } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const MobileActionBar = () => {
  const t = useTranslations("mobileBar");

  return (
    <div
      role="region"
      aria-label={t("regionAria")}
      className="lg:hidden fixed inset-x-0 bottom-0 z-40 bg-card/95 backdrop-blur-xl border-t border-border shadow-soft"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="grid grid-cols-3">
        <Link
          href="/contact"
          className="flex flex-col items-center justify-center gap-0.5 py-2.5 min-h-[64px] text-primary-foreground bg-primary hover:bg-primary-light active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary"
          aria-label={t("bookAria")}
        >
          <Calendar className="w-5 h-5" aria-hidden="true" />
          <span className="font-body text-[12px] font-semibold leading-tight">{t("book")}</span>
        </Link>
        <a
          href="tel:+919831095626"
          className="flex flex-col items-center justify-center gap-0.5 py-2.5 min-h-[64px] text-foreground bg-card hover:bg-muted active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary"
          aria-label={t("callAria")}
        >
          <Phone className="w-5 h-5 text-primary" aria-hidden="true" />
          <span className="font-body text-[12px] font-semibold leading-tight">{t("call")}</span>
        </a>
        <a
          href="https://wa.me/919831095626"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 py-2.5 min-h-[64px] text-primary-foreground bg-green-wa hover:opacity-90 active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary"
          aria-label={t("whatsappAria")}
        >
          <MessageCircle className="w-5 h-5" aria-hidden="true" />
          <span className="font-body text-[12px] font-semibold leading-tight">{t("whatsapp")}</span>
        </a>
      </div>
    </div>
  );
};

export default MobileActionBar;
