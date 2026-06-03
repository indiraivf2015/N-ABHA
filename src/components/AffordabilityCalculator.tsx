"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { IndianRupee, ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";

const treatmentData: Record<string, Record<string, { low: number; high: number }>> = {
  IUI: { Metro: { low: 10000, high: 15000 }, "Tier-2": { low: 8000, high: 12000 }, "Tier-3": { low: 8000, high: 10000 } },
  IVF: { Metro: { low: 120000, high: 150000 }, "Tier-2": { low: 100000, high: 130000 }, "Tier-3": { low: 90000, high: 120000 } },
  ICSI: { Metro: { low: 150000, high: 180000 }, "Tier-2": { low: 130000, high: 160000 }, "Tier-3": { low: 120000, high: 150000 } },
  "Egg Freezing": { Metro: { low: 100000, high: 150000 }, "Tier-2": { low: 80000, high: 120000 }, "Tier-3": { low: 70000, high: 100000 } },
  FET: { Metro: { low: 50000, high: 80000 }, "Tier-2": { low: 40000, high: 65000 }, "Tier-3": { low: 35000, high: 55000 } },
};

const treatments = Object.keys(treatmentData);
const TIERS = [
  { key: "metro", value: "Metro" },
  { key: "tier2", value: "Tier-2" },
  { key: "tier3", value: "Tier-3" },
] as const;

const COST_CARDS = [
  { key: "iui", hasBadge: false },
  { key: "ivf", hasBadge: true },
  { key: "ivfIcsi", hasBadge: false },
] as const;

const AffordabilityCalculator = () => {
  const t = useTranslations("afford");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [treatment, setTreatment] = useState("IVF");
  const [tier, setTier] = useState("Metro");
  const [emiMonths, setEmiMonths] = useState([12]);

  const cost = treatmentData[treatment][tier];
  const avgCost = Math.round((cost.low + cost.high) / 2);
  const emi = Math.round(avgCost / emiMonths[0]);

  return (
    <section id="cost" className="py-10 lg:py-14" ref={ref}>
      <div className="container max-w-5xl">
        <div className="text-center mb-12">
          <p className="font-body text-sm font-semibold text-primary mb-2 tracking-wide uppercase">{t("eyebrow")}</p>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-3">
            {t("heading")}
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="bg-card rounded-2xl shadow-card border border-border p-6 sm:p-8 mb-8"
        >
          <div className="grid sm:grid-cols-3 gap-4 mb-6">
            {/* Treatment */}
            <div>
              <label className="font-body text-sm font-semibold text-foreground mb-2 block">{t("treatmentLabel")}</label>
              <div className="flex flex-wrap gap-1.5">
                {treatments.map((tr) => (
                  <button key={tr} onClick={() => setTreatment(tr)}
                    className={`font-body text-xs px-3 py-1.5 rounded-pill border transition-all duration-200 ${
                      treatment === tr ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:border-primary/40"
                    }`}
                  >{tr}</button>
                ))}
              </div>
            </div>
            {/* City tier */}
            <div>
              <label className="font-body text-sm font-semibold text-foreground mb-2 block">{t("cityTierLabel")}</label>
              <div className="flex gap-1.5">
                {TIERS.map((trTier) => (
                  <button key={trTier.value} onClick={() => setTier(trTier.value)}
                    className={`font-body text-xs px-3 py-1.5 rounded-pill border transition-all duration-200 ${
                      tier === trTier.value ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:border-primary/40"
                    }`}
                  >{t(`tiers.${trTier.key}`)}</button>
                ))}
              </div>
            </div>
            {/* EMI */}
            <div>
              <label className="font-body text-sm font-semibold text-foreground mb-2 block">{t("emiTenureLabel", { months: emiMonths[0] })}</label>
              <Slider value={emiMonths} onValueChange={setEmiMonths} min={6} max={24} step={6} className="w-full" />
              <div className="flex justify-between text-xs text-muted-foreground font-body mt-1">
                <span>6m</span><span>24m</span>
              </div>
            </div>
          </div>

          {/* Output */}
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="bg-primary-pale rounded-2xl p-5 text-center">
              <p className="font-body text-xs text-muted-foreground mb-1">{t("treatmentCost")}</p>
              <p className="font-display text-2xl font-bold text-foreground tabular-nums">
                <IndianRupee className="w-5 h-5 inline -mt-1" />{cost.low.toLocaleString("en-IN")} – {cost.high.toLocaleString("en-IN")}
              </p>
            </div>
            <div className="bg-primary/5 rounded-2xl p-5 text-center border-2 border-primary/20">
              <p className="font-body text-xs text-muted-foreground mb-1">{t("monthlyEmi")}</p>
              <p className="font-display text-2xl font-bold text-primary tabular-nums">
                ₹{emi.toLocaleString("en-IN")}{t("emiSuffix")}
              </p>
            </div>
            <div className="bg-gold-pale rounded-2xl p-5 text-center">
              <p className="font-body text-xs text-muted-foreground mb-1">{t("vsWait")}</p>
              <p className="font-body text-sm font-medium text-foreground">
                {t("vsWaitBody")}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Static cost cards */}
        <div className="grid sm:grid-cols-3 gap-5 mb-8">
          {COST_CARDS.map((c) => (
            <div key={c.key} className={`bg-card rounded-2xl shadow-soft p-5 border relative ${c.hasBadge ? "border-primary" : "border-border"}`}>
              {c.hasBadge && (
                <span className="absolute -top-3 left-4 bg-primary text-primary-foreground font-body text-xs font-semibold px-3 py-0.5 rounded-pill">
                  {t(`cards.${c.key}.badge`)}
                </span>
              )}
              <h3 className="font-display text-lg font-bold text-foreground mb-1">{t(`cards.${c.key}.name`)}</h3>
              <p className="font-display text-xl font-bold text-primary mb-2 tabular-nums">{t(`cards.${c.key}.range`)}</p>
              <p className="font-body text-sm text-muted-foreground">{t("includesPrefix")} {t(`cards.${c.key}.includes`)}</p>
            </div>
          ))}
        </div>

        {/* EMI banner */}
        <div className="bg-primary-pale rounded-2xl p-5 text-center border border-primary/20">
          <p className="font-body text-sm font-semibold text-foreground">
            {t("emiBanner")}
          </p>
          <a href="#consult">
            <Button className="mt-3 rounded-pill bg-primary text-primary-foreground hover:bg-primary-light font-body font-semibold transition-all duration-300">
              {t("ctaBanner")} <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default AffordabilityCalculator;
