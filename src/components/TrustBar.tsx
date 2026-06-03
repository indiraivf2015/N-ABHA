"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ShieldCheck, Newspaper, Tv, GraduationCap, Network } from "lucide-react";
import { useTranslations } from "next-intl";

type ItemKey = "nabh" | "toi" | "abp" | "frcog" | "indira";

const ITEMS: { key: ItemKey; Icon: React.ComponentType<{ className?: string }> }[] = [
  { key: "nabh", Icon: ShieldCheck },
  { key: "toi", Icon: Newspaper },
  { key: "abp", Icon: Tv },
  { key: "frcog", Icon: GraduationCap },
  { key: "indira", Icon: Network },
];

const TrustBar = () => {
  const t = useTranslations("trustBar");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <section className="bg-secondary py-12 lg:py-14 border-y border-white/5" ref={ref}>
      <div className="container">
        <motion.p
          className="text-center font-body text-[11px] font-semibold tracking-[0.18em] uppercase text-primary-light mb-8"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4 }}
        >
          {t("eyebrow")}
        </motion.p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-10 lg:gap-x-0 lg:divide-x lg:divide-white/10">
          {ITEMS.map(({ key, Icon }, i) => (
            <motion.div
              key={key}
              className="text-center px-2 lg:px-6 flex flex-col items-center"
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: i * 0.07 }}
            >
              <div className="w-11 h-11 rounded-full bg-white/5 ring-1 ring-white/10 flex items-center justify-center mb-3">
                <Icon className="w-5 h-5 text-primary-light" />
              </div>
              <p className="font-display text-base lg:text-lg font-semibold text-secondary-foreground tracking-tight leading-tight">
                {t(`items.${key}.number`)}
              </p>
              <p className="font-body text-[11px] uppercase tracking-wider text-primary-light/80 font-medium mt-1">
                {t(`items.${key}.label`)}
              </p>
              <p className="font-body text-xs text-secondary-foreground/55 mt-1.5 leading-snug max-w-[180px]">
                {t(`items.${key}.sub`)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBar;
