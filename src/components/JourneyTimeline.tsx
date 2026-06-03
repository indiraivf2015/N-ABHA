"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useTranslations } from "next-intl";

const STEP_KEYS = [
  { key: "consult", n: 1, special: false },
  { key: "diagnosis", n: 2, special: false },
  { key: "plan", n: 3, special: false },
  { key: "stim", n: 4, special: false },
  { key: "retrieval", n: 5, special: false },
  { key: "transfer", n: 6, special: false },
  { key: "wait", n: 7, special: true },
] as const;

const JourneyTimeline = () => {
  const t = useTranslations("journey");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="journey" className="py-10 lg:py-14" ref={ref}>
      <div className="container max-w-3xl">
        <div className="text-center mb-12">
          <p className="font-body text-sm font-semibold text-primary mb-2 tracking-wide uppercase">{t("eyebrow")}</p>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-3">
            {t("heading")}
          </h2>
          <p className="font-body text-muted-foreground text-lg">
            {t("subheading")}
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary/60 to-primary/20 hidden sm:block" />

          <div className="space-y-6">
            {STEP_KEYS.map((s, i) => (
              <motion.div
                key={s.key}
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="relative sm:pl-16"
              >
                {/* Timeline dot */}
                <div className={`hidden sm:flex absolute left-4 top-5 w-5 h-5 rounded-full border-2 z-10 ${
                  s.special ? "border-red-accent bg-red-pale" : "border-primary bg-primary-pale"
                }`}>
                  <div className={`w-2 h-2 rounded-full m-auto ${s.special ? "bg-red-accent" : "bg-primary"}`} />
                </div>

                <div className={`rounded-2xl shadow-soft p-5 border transition-all duration-300 ${
                  s.special
                    ? "bg-red-pale border-red-accent/30"
                    : "bg-card border-border hover:shadow-card"
                }`}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`font-body text-xs font-semibold px-2.5 py-0.5 rounded-pill ${
                      s.special ? "bg-red-accent/10 text-red-accent" : "bg-primary-pale text-primary"
                    }`}>
                      {t(`steps.${s.key}.time`)}
                    </span>
                    <span className="font-body text-xs text-muted-foreground">{t("stepLabel", { n: s.n })}</span>
                  </div>
                  <h3 className={`font-display text-base font-bold mb-1.5 ${s.special ? "text-red-accent" : "text-foreground"}`}>
                    {t(`steps.${s.key}.title`)}
                  </h3>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">{t(`steps.${s.key}.desc`)}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default JourneyTimeline;
