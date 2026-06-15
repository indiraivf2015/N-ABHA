"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

const STEPS = [
  { key: "duration", optionKeys: ["lt1", "12", "25", "gt5"] as const },
  { key: "prior", optionKeys: ["none", "iui", "ivf", "multi"] as const },
  { key: "situation", optionKeys: ["pcos", "lowSperm", "endometriosis", "unexplained", "notSure"] as const },
] as const;

const IntentQuiz = () => {
  const t = useTranslations("intentQuiz");
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", phone: "", city: "" });

  const selectAnswer = (answer: string) => {
    const next = [...answers];
    next[step] = answer;
    setAnswers(next);
    if (step < 2) {
      setTimeout(() => setStep(step + 1), 300);
    } else {
      setTimeout(() => setStep(3), 300);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-card rounded-2xl shadow-card p-6 text-center"
      >
        <div className="w-12 h-12 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-3">
          <Check className="w-6 h-6 text-success" />
        </div>
        <h3 className="font-display text-lg font-bold text-foreground mb-1">{t("thankYou")}</h3>
        <p className="font-body text-sm text-muted-foreground">
          {t("thankYouBody")}
        </p>
      </motion.div>
    );
  }

  return (
    <div className="bg-card rounded-2xl shadow-card p-5 sm:p-6">
      {/* Progress */}
      <div className="flex items-center gap-1.5 mb-4">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-all duration-300 ${
              i <= step ? "bg-primary" : "bg-border"
            }`}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step < 3 ? (
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
          >
            <p className="font-body text-xs text-muted-foreground mb-1">{t("stepLabel", { n: step + 1 })}</p>
            <h3 className="font-display text-base sm:text-lg font-bold text-foreground mb-4">
              {t(`steps.${STEPS[step].key}.question`)}
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {STEPS[step].optionKeys.map((optKey) => {
                const opt = t(`steps.${STEPS[step].key}.options.${optKey}`);
                return (
                  <button
                    key={optKey}
                    onClick={() => selectAnswer(opt)}
                    className={`text-left text-sm font-body px-3 py-2.5 rounded-xl border transition-all duration-200 ${
                      answers[step] === opt
                        ? "border-primary bg-primary-pale text-primary font-medium"
                        : "border-border hover:border-primary/40 hover:bg-primary-pale/50 text-foreground"
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-3"
          >
            <h3 className="font-display text-base sm:text-lg font-bold text-foreground">
              {t("formHeading")}
            </h3>
            <p className="font-body text-xs text-muted-foreground">
              {t("formSub")}
            </p>
            <input
              type="text"
              placeholder={t("namePlaceholder")}
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full text-sm font-body bg-muted rounded-xl px-4 py-2.5 border border-border focus:outline-none focus:ring-2 focus:ring-primary/30"
              aria-label={t("namePlaceholder")}
            />
            <input
              type="tel"
              placeholder={t("phonePlaceholder")}
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full text-sm font-body bg-muted rounded-xl px-4 py-2.5 border border-border focus:outline-none focus:ring-2 focus:ring-primary/30"
              aria-label={t("phonePlaceholder")}
            />
            <input
              type="text"
              placeholder={t("cityPlaceholder")}
              required
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              className="w-full text-sm font-body bg-muted rounded-xl px-4 py-2.5 border border-border focus:outline-none focus:ring-2 focus:ring-primary/30"
              aria-label={t("cityPlaceholder")}
            />
            <Button
              type="submit"
              className="w-full rounded-pill bg-primary text-primary-foreground hover:bg-primary-light font-body font-semibold transition-all duration-300"
            >
              {t("submit")} <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
            <p className="text-[10px] text-muted-foreground text-center font-body">
              {t("privacyNote")}
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
};

export default IntentQuiz;
