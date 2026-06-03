"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useMemo } from "react";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Cell } from "recharts";

const DIAGNOSES = [
  { key: "pcos", value: "PCOS" },
  { key: "lowSperm", value: "Low Sperm Count" },
  { key: "endometriosis", value: "Endometriosis" },
  { key: "unexplained", value: "Unexplained" },
  { key: "tubal", value: "Tubal Factor" },
  { key: "lowAmh", value: "Low AMH" },
  { key: "advancedAge", value: "Advanced Age" },
  { key: "firstTime", value: "None (First Time)" },
] as const;

function calcRate(age: number, selectedDiagnoses: string[], prevCycles: number) {
  let low: number, high: number;
  if (age < 30) { low = 65; high = 72; }
  else if (age <= 34) { low = 58; high = 67; }
  else if (age <= 37) { low = 48; high = 56; }
  else if (age <= 40) { low = 35; high = 45; }
  else if (age <= 43) { low = 22; high = 33; }
  else { low = 12; high = 20; }

  if (selectedDiagnoses.includes("Endometriosis")) { low -= 8; high -= 8; }
  if (prevCycles > 0) { low -= 5 * Math.min(prevCycles, 3); high -= 5 * Math.min(prevCycles, 3); }

  return { low: Math.max(low, 5), high: Math.max(high, 10) };
}

const SuccessRateCalculator = () => {
  const t = useTranslations("successCalc");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [age, setAge] = useState([32]);
  const [selected, setSelected] = useState<string[]>([]);
  const [prevCycles, setPrevCycles] = useState(0);

  const toggleDiag = (d: string) => {
    setSelected((p) => p.includes(d) ? p.filter((x) => x !== d) : [...p, d]);
  };

  const rate = useMemo(() => calcRate(age[0], selected, prevCycles), [age, selected, prevCycles]);

  const chartData = [
    { name: t("chart.national"), value: 42, fill: "hsl(var(--muted-foreground))" },
    { name: t("chart.abha"), value: 68, fill: "hsl(var(--primary-light))" },
    { name: t("chart.you"), value: Math.round((rate.low + rate.high) / 2), fill: "hsl(var(--primary))" },
  ];

  return (
    <section id="success-calculator" className="py-10 lg:py-14 bg-muted/30" ref={ref}>
      <div className="container max-w-5xl">
        <div className="text-center mb-12">
          <p className="font-body text-sm font-semibold text-primary mb-2 tracking-wide uppercase">{t("eyebrow")}</p>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-3">
            {t("heading")}
          </h2>
          <p className="font-body text-muted-foreground text-base max-w-2xl mx-auto">
            {t("subheading")}
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="bg-card rounded-2xl shadow-card border border-border p-6 sm:p-8"
        >
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Inputs */}
            <div className="space-y-6">
              <div>
                <label className="font-body text-sm font-semibold text-foreground mb-3 block">
                  {t("ageLabel")} <span className="text-primary tabular-nums">{age[0]}</span>
                </label>
                <Slider value={age} onValueChange={setAge} min={22} max={46} step={1} className="w-full" />
                <div className="flex justify-between text-xs text-muted-foreground font-body mt-1">
                  <span>22</span><span>46</span>
                </div>
              </div>

              <div>
                <label className="font-body text-sm font-semibold text-foreground mb-3 block">{t("diagnosesLabel")}</label>
                <div className="flex flex-wrap gap-2">
                  {DIAGNOSES.map((d) => (
                    <button
                      key={d.value}
                      onClick={() => toggleDiag(d.value)}
                      className={`font-body text-xs px-3 py-1.5 rounded-pill border transition-all duration-200 ${
                        selected.includes(d.value)
                          ? "bg-primary text-primary-foreground border-primary"
                          : "border-border text-muted-foreground hover:border-primary/40"
                      }`}
                    >
                      {t(`diagnoses.${d.key}`)}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="font-body text-sm font-semibold text-foreground mb-3 block">{t("prevCyclesLabel")}</label>
                <div className="flex gap-2">
                  {[0, 1, 2, 3].map((n) => (
                    <button
                      key={n}
                      onClick={() => setPrevCycles(n)}
                      className={`font-body text-sm w-12 h-10 rounded-xl border transition-all duration-200 ${
                        prevCycles === n
                          ? "bg-primary text-primary-foreground border-primary"
                          : "border-border text-muted-foreground hover:border-primary/40"
                      }`}
                    >
                      {n === 3 ? "3+" : n}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Output */}
            <div className="space-y-6">
              <div className="text-center bg-primary-pale rounded-2xl p-6">
                <p className="font-body text-sm text-muted-foreground mb-1">{t("estimatedRangeLabel")}</p>
                <p className="font-display text-4xl sm:text-5xl font-bold text-primary tabular-nums">
                  {rate.low}% – {rate.high}%
                </p>
              </div>

              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} barSize={40}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="name" tick={{ fontSize: 11, fontFamily: "Inter" }} />
                    <YAxis domain={[0, 80]} tick={{ fontSize: 11 }} />
                    <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                      {chartData.map((entry, idx) => (
                        <Cell key={idx} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <p className="font-body text-xs text-muted-foreground text-center">
                {t("disclaimer")}
              </p>

              <a href="#consult">
                <Button className="w-full rounded-pill bg-primary text-primary-foreground hover:bg-primary-light font-body font-semibold transition-all duration-300">
                  {t("cta")} <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SuccessRateCalculator;
