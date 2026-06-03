"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Microscope, Globe, IndianRupee, Award, Building2 } from "lucide-react";
import { useTranslations } from "next-intl";

const DIFF_KEYS = [
  { key: "experience", icon: <Microscope className="w-6 h-6" /> },
  { key: "royal", icon: <Globe className="w-6 h-6" /> },
  { key: "bangladesh", icon: <IndianRupee className="w-6 h-6" /> },
  { key: "transparent", icon: <Award className="w-6 h-6" /> },
  { key: "onsite", icon: <Building2 className="w-6 h-6" /> },
] as const;

const AWARD_KEYS = ["nabh", "frcog", "toi", "abp", "established"] as const;

const WhyIndiraSection = () => {
  const t = useTranslations("why");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="py-10 lg:py-14 bg-muted/30" ref={ref}>
      <div className="container">
        <div className="text-center mb-12">
          <p className="font-body text-sm font-semibold text-primary mb-2 tracking-wide uppercase">{t("eyebrow")}</p>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground">
            {t("heading")}
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left: differentiators */}
          <div className="space-y-4">
            {DIFF_KEYS.map((d, i) => (
              <motion.div
                key={d.key}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="flex gap-4 bg-card rounded-2xl shadow-soft p-5 border border-border hover:shadow-card transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-primary-pale text-primary flex items-center justify-center flex-shrink-0">
                  {d.icon}
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-foreground mb-1">{t(`differentiators.${d.key}.title`)}</h3>
                  <p className="font-body text-sm text-muted-foreground">{t(`differentiators.${d.key}.desc`)}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right: awards & trust */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-gradient-to-br from-primary-pale to-gold-pale rounded-2xl p-8 border border-border flex flex-col justify-center"
          >
            <div className="space-y-6">
              <h3 className="font-display text-xl font-bold text-foreground mb-2">{t("awardsHeading")}</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {AWARD_KEYS.map((key, i) => (
                  <motion.div
                    key={key}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: 0.4 + i * 0.08 }}
                    className="bg-card/80 border border-border rounded-xl px-4 py-3"
                  >
                    <p className="font-body text-sm font-bold text-foreground">{t(`awards.${key}.title`)}</p>
                    <p className="font-body text-xs text-muted-foreground">{t(`awards.${key}.desc`)}</p>
                  </motion.div>
                ))}
              </div>

              <div className="bg-card rounded-2xl p-5 shadow-soft">
                <p className="font-display text-2xl font-bold text-foreground mb-1">{t("trustNumber")}</p>
                <p className="font-body text-sm text-muted-foreground">{t("trustLabel")}</p>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-gold text-lg">⭐</span>
                  ))}
                </div>
                <span className="font-body text-sm font-semibold text-foreground">{t("ratingValue")}</span>
                <span className="font-body text-xs text-muted-foreground">{t("ratingNote")}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyIndiraSection;
