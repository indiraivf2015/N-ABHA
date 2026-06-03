"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Sprout, RefreshCw, Rocket, ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";

const CARDS = [
  { key: "start", icon: <Sprout className="w-6 h-6" /> },
  { key: "tried", icon: <RefreshCw className="w-6 h-6" /> },
  { key: "ready", icon: <Rocket className="w-6 h-6" /> },
] as const;

const IntentSection = () => {
  const t = useTranslations("intent");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="py-10 lg:py-14" ref={ref}>
      <div className="container max-w-5xl">
        <div className="text-center mb-12">
          <p className="font-body text-sm font-semibold text-primary mb-2 tracking-wide uppercase">
            {t("eyebrow")}
          </p>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground">
            {t("heading")}
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {CARDS.map((card, i) => (
            <motion.div
              key={card.key}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-card rounded-2xl shadow-soft p-6 border border-border hover:border-primary/40 hover:-translate-y-1 hover:shadow-card transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-primary-pale text-primary flex items-center justify-center mb-4">
                {card.icon}
              </div>
              <h3 className="font-display text-lg font-bold text-foreground mb-2">{t(`cards.${card.key}.title`)}</h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4">{t(`cards.${card.key}.copy`)}</p>
              <a
                href="#consult"
                className="inline-flex items-center gap-1 font-body text-sm font-semibold text-primary hover:text-primary-light transition-colors"
              >
                {t(`cards.${card.key}.cta`)} <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IntentSection;
