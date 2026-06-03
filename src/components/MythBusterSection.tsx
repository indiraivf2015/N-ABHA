"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { useTranslations } from "next-intl";

const MYTH_KEYS = ["painful", "twins", "male", "once", "afford", "age"] as const;

type MythCardProps = {
  mythKey: string;
  myth: string;
  fact: string;
  mythLabel: string;
  factLabel: string;
  tapHint: string;
  index: number;
  isInView: boolean;
};

const MythCard = ({ myth, fact, mythLabel, factLabel, tapHint, index, isInView }: MythCardProps) => {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="cursor-pointer min-h-[200px]"
      style={{ perspective: "1000px" }}
      onClick={() => setFlipped(!flipped)}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
    >
      <div
        className="relative w-full h-full transition-transform duration-500"
        style={{ transformStyle: "preserve-3d", transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
      >
        <div className="absolute inset-0 rounded-2xl p-5 flex flex-col bg-red-pale border border-red-accent/20" style={{ backfaceVisibility: "hidden" }}>
          <div className="w-8 h-8 rounded-full bg-red-accent/10 flex items-center justify-center mb-3">
            <span className="text-red-accent font-bold text-sm">✗</span>
          </div>
          <p className="font-body text-xs font-semibold text-red-accent uppercase mb-1">{mythLabel}</p>
          <p className="font-display text-base font-bold text-foreground leading-snug">{myth}</p>
          <p className="font-body text-xs text-muted-foreground mt-auto pt-3">{tapHint}</p>
        </div>

        <div className="absolute inset-0 rounded-2xl p-5 flex flex-col bg-success/5 border border-success/20" style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}>
          <div className="w-8 h-8 rounded-full bg-success/10 flex items-center justify-center mb-3">
            <span className="text-success font-bold text-sm">✓</span>
          </div>
          <p className="font-body text-xs font-semibold text-success uppercase mb-1">{factLabel}</p>
          <p className="font-body text-sm text-foreground leading-relaxed">{fact}</p>
        </div>
      </div>
    </motion.div>
  );
};

const MythBusterSection = () => {
  const t = useTranslations("myth");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="py-10 lg:py-14" ref={ref}>
      <div className="container">
        <div className="text-center mb-12">
          <p className="font-body text-sm font-semibold text-primary mb-2 tracking-wide uppercase">{t("eyebrow")}</p>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground">
            {t("heading")}
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {MYTH_KEYS.map((key, i) => (
            <MythCard
              key={key}
              mythKey={key}
              myth={t(`items.${key}.myth`)}
              fact={t(`items.${key}.fact`)}
              mythLabel={t("mythLabel")}
              factLabel={t("factLabel")}
              tapHint={t("tapHint")}
              index={i}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MythBusterSection;
