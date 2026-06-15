"use client";

import { Phone, Calendar, MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

const CtaSection = () => {
  const t = useTranslations("cta");
  return (
    <section id="consult" className="py-12 lg:py-16 bg-gradient-to-r from-primary to-primary/80">
      <div className="container max-w-5xl text-center">
        <h2 className="font-display text-3xl lg:text-4xl font-bold text-primary-foreground mb-3">
          {t("heading")}
        </h2>
        <p className="font-body text-base text-primary-foreground/80 mb-10 max-w-2xl mx-auto">
          {t("subheading")}
        </p>
        <div className="grid sm:grid-cols-3 gap-5">
          <a href="tel:+919831095626" className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-6 border border-primary-foreground/20 hover:bg-primary-foreground/15 transition-all duration-300">
            <Phone className="w-8 h-8 text-primary-foreground mx-auto mb-3" />
            <h3 className="font-display text-lg font-bold text-primary-foreground mb-1">{t("callTitle")}</h3>
            <p className="font-display text-xl font-bold text-primary-foreground">{t("callPhone")}</p>
            <p className="font-body text-xs text-primary-foreground/70 mt-1">{t("callHours")}</p>
          </a>
          <div className="bg-card rounded-2xl p-6 shadow-card border-2 border-primary-foreground/30 hover:scale-[1.02] transition-all duration-300">
            <Calendar className="w-8 h-8 text-primary mx-auto mb-3" />
            <h3 className="font-display text-lg font-bold text-foreground mb-1">{t("bookTitle")}</h3>
            <p className="font-body text-sm text-muted-foreground mb-3">{t("bookSub")}</p>
            <Button className="w-full rounded-pill bg-primary text-primary-foreground hover:bg-primary-light font-body font-semibold">{t("bookNow")}</Button>
          </div>
          <a href="https://wa.me/919831095626" target="_blank" rel="noopener noreferrer" className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-6 border border-primary-foreground/20 hover:bg-primary-foreground/15 transition-all duration-300">
            <MessageCircle className="w-8 h-8 text-primary-foreground mx-auto mb-3" />
            <h3 className="font-display text-lg font-bold text-primary-foreground mb-1">{t("waTitle")}</h3>
            <p className="font-body text-sm text-primary-foreground/80">{t("waSub")}</p>
          </a>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
