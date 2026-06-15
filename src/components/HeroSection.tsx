"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { useGeo } from "@/contexts/GeoContext";
import IntentQuiz from "./IntentQuiz";

const STAT_KEYS = ["pregnancies", "years", "centres", "rate"] as const;

const HeroSection = () => {
  const t = useTranslations("hero");
  const geo = useGeo();
  const isTier1 = geo.tier === "tier1";

  const subText = isTier1 ? t("subTextTier1") : t("subTextTier2");

  return (
    <>
      <section
        id="hero"
        className="relative overflow-hidden min-h-[calc(100vh-100px)] isolate"
      >
        {/* Full-bleed hero image */}
        <Image
          src="/hero-mother-baby.jpg"
          alt="A mother lifting her baby in a moment of joy"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[78%_center] -z-10"
        />

        {/* Readability gradients — keeps left side bright/clear, adds warm glow on right */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-white via-white/85 to-white/0" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-primary-pale/40 via-transparent to-transparent" />

        {/* Decorative soft pink blob behind text — adds brand warmth without hiding image */}
        <div className="absolute top-1/4 -left-32 -z-10 w-[520px] h-[520px] bg-primary/10 rounded-full blur-3xl pointer-events-none" />

        <div className="container relative flex items-center min-h-[calc(100vh-100px)] py-16 lg:py-20">
          <div className="max-w-xl xl:max-w-2xl">
            {/* Eyebrow trust pill */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-5"
            >
              <span className="inline-flex items-center gap-1.5 bg-white/90 backdrop-blur text-primary px-3.5 py-1.5 rounded-pill font-body text-xs font-semibold shadow-soft border border-primary/10">
                <Sparkles className="w-3.5 h-3.5" />
                {t("stats.years.number")} of care · {t("stats.pregnancies.number")} {t("stats.pregnancies.label")}
              </span>
            </motion.div>

            <motion.h1
              className="font-display text-4xl sm:text-5xl lg:text-[58px] xl:text-[64px] font-bold text-foreground leading-[1.05] mb-5"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              {t("headingPre")}{" "}
              <span className="text-primary">{t("headingHighlight")}</span>
              <br />
              {t("headingPost")}
            </motion.h1>

            <motion.p
              className="font-body text-slate-text text-base sm:text-lg max-w-[520px] mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {t("bodyIntro")} {subText}
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-3 mb-10"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <a href="#consult">
                <Button
                  size="lg"
                  className="rounded-pill bg-primary text-primary-foreground hover:bg-primary-light font-body font-semibold text-base shadow-soft transition-all duration-300 hover:shadow-soft-lg active:scale-[0.98] px-8"
                >
                  {t("bookCta")} <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </a>
              <a
                href="https://wa.me/919831095626"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-pill font-body font-semibold text-base border-green-wa text-green-wa hover:bg-green-wa/10 px-6 bg-white/80 backdrop-blur"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  {t("whatsAppCta")}
                </Button>
              </a>
            </motion.div>

            <motion.div
              className="flex flex-wrap gap-x-6 gap-y-4 sm:gap-x-8"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {STAT_KEYS.map((key, i) => (
                <motion.div
                  key={key}
                  className="text-left"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
                >
                  <p className="font-display text-2xl sm:text-3xl font-bold text-primary tabular-nums leading-none">
                    {t(`stats.${key}.number`)}
                  </p>
                  <p className="font-body text-xs text-muted-foreground mt-1">
                    {t(`stats.${key}.label`)}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Floating glass IntentQuiz — only on xl+ where there's enough room */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="hidden xl:block absolute right-6 2xl:right-10 bottom-10 w-[400px] 2xl:w-[440px] z-10"
          >
            <div className="bg-white/85 backdrop-blur-md border border-white/60 rounded-3xl shadow-soft-lg p-1">
              <IntentQuiz />
            </div>
          </motion.div>
        </div>
      </section>

      {/* IntentQuiz for screens that can't comfortably fit the floating card */}
      <div className="xl:hidden bg-primary-pale px-6 py-10">
        <div className="container max-w-2xl">
          <IntentQuiz />
        </div>
      </div>
    </>
  );
};

export default HeroSection;
