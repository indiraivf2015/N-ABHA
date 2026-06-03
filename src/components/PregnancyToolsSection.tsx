"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Calculator, Calendar, Baby, Heart, Clock } from "lucide-react";
import { useTranslations } from "next-intl";

const TOOLS = [
  { key: "pregnancy", icon: <Calculator className="w-7 h-7" />, link: "https://www.indiraivf.com/pregnancy-calculator" },
  { key: "ovulation", icon: <Calendar className="w-7 h-7" />, link: "https://www.indiraivf.com/ovulation-calculator" },
  { key: "conception", icon: <Baby className="w-7 h-7" />, link: "https://www.indiraivf.com/conception-calculator" },
  { key: "period", icon: <Heart className="w-7 h-7" />, link: "https://www.indiraivf.com/period-calculator" },
  { key: "dueDate", icon: <Clock className="w-7 h-7" />, link: "https://www.indiraivf.com/due-date-calculator" },
] as const;

const PregnancyToolsSection = () => {
  const t = useTranslations("tools");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="py-10 lg:py-14 bg-muted/30" ref={ref}>
      <div className="container">
        <div className="text-center mb-12">
          <p className="font-body text-sm font-semibold text-primary mb-2 tracking-wide uppercase">
            {t("eyebrow")}
          </p>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-3">
            {t("heading")}
          </h2>
          <p className="font-body text-muted-foreground text-base max-w-2xl mx-auto">
            {t("subheading")}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {TOOLS.map((tool, i) => (
            <motion.a
              key={tool.key}
              href={tool.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="bg-card rounded-2xl shadow-soft border border-border p-5 text-center hover:shadow-card hover:-translate-y-1 hover:border-primary/40 transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-xl bg-primary-pale text-primary flex items-center justify-center mx-auto mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                {tool.icon}
              </div>
              <h3 className="font-display text-sm font-bold text-foreground mb-2">{t(`items.${tool.key}.title`)}</h3>
              <p className="font-body text-xs text-muted-foreground leading-relaxed">{t(`items.${tool.key}.desc`)}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PregnancyToolsSection;
