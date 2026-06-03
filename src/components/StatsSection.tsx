"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { clinic } from "@/config/clinic";

type StatItem = {
  key: "pregnancies" | "years" | "centres" | "rate";
  target: number;
  suffix: "+" | "" | "%";
  label: string;
  sub: string;
};

function useCountUp(target: number, trigger: boolean, duration = 2000) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    if (target <= 0) {
      setCount(target);
      return;
    }
    let start = 0;
    const step = Math.max(1, Math.ceil(target / (duration / 16)));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [trigger, target, duration]);
  return count;
}

// Each card runs its own count-up hook at the top level of its own
// component, which is the only place React allows hook calls.
const StatCard = ({ stat, trigger }: { stat: StatItem; trigger: boolean }) => {
  const count = useCountUp(stat.target, trigger);
  const display = stat.target >= 1000 ? count.toLocaleString("en-IN") : count;

  return (
    <motion.div
      className="text-center"
      initial={{ opacity: 0, y: 20 }}
      animate={trigger ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
    >
      <p className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground tabular-nums">
        {display}
        {stat.suffix}
      </p>
      <p className="font-body text-sm font-semibold text-primary-foreground/90 mt-1">
        {stat.label}
      </p>
      <p className="font-body text-xs text-primary-foreground/70 mt-0.5">
        {stat.sub}
      </p>
    </motion.div>
  );
};

const StatsSection = () => {
  const t = useTranslations("stats");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  // Translation values are resolved here and passed as plain props so the
  // child component doesn't need to know about i18n. The "rate" stat's sub
  // line is a clinical disclaimer that lives in clinic config (same string
  // in every language); everything else comes from messages/*.json.
  const stats: StatItem[] = [
    {
      key: "pregnancies",
      target: clinic.stats.successfulPregnancies,
      suffix: "+",
      label: t("items.pregnancies.label"),
      sub: t("items.pregnancies.sub"),
    },
    {
      key: "years",
      target: clinic.stats.yearsOfCare,
      suffix: "+",
      label: t("items.years.label"),
      sub: t("items.years.sub"),
    },
    {
      key: "centres",
      target: clinic.stats.centresCount,
      suffix: "",
      label: t("items.centres.label"),
      sub: t("items.centres.sub"),
    },
    {
      key: "rate",
      target: clinic.stats.clinicalPregnancyRatePercent,
      suffix: "%",
      label: t("items.rate.label"),
      sub: clinic.stats.clinicalPregnancyRateNote,
    },
  ];

  return (
    <section className="py-10 lg:py-14 bg-gradient-to-r from-primary to-primary/80" ref={ref}>
      <div className="container">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <StatCard key={stat.key} stat={stat} trigger={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
