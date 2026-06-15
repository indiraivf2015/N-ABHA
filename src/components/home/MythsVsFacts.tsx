"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { X, Check, RotateCw } from "lucide-react";
import { ScrollDots } from "@/components/home/ScrollDots";

// Order matters: opens with the most commonly held myth (pain), closes with
// the one that quietly stops the most patients from booking (age).
const MYTH_KEYS = ["painful", "twins", "male", "once", "afford", "age"] as const;

type MythCardProps = {
  myth: string;
  fact: string;
  mythLabel: string;
  factLabel: string;
  tapHint: string;
  index: number;
  isInView: boolean;
};

function MythCard({
  myth,
  fact,
  mythLabel,
  factLabel,
  tapHint,
  index,
  isInView,
}: Readonly<MythCardProps>) {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative w-full text-left min-h-[230px] lg:min-h-[250px] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-pink/40 rounded-2xl"
      style={{ perspective: "1100px" }}
      onClick={() => setFlipped((f) => !f)}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
      aria-pressed={flipped}
      aria-label={`${mythLabel}: ${myth}. ${factLabel}: ${fact}`}
    >
      <div
        className="relative w-full h-full min-h-[230px] lg:min-h-[250px] transition-transform duration-500 ease-out"
        style={{
          transformStyle: "preserve-3d",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* FRONT (Myth) — sits in the neutral card family so it visually
            matches Blog, Stories, Doctor, etc. The flip affordance lives
            quietly in the top-right corner. */}
        <div
          className="absolute inset-0 rounded-2xl p-6 lg:p-7 flex flex-col bg-background border border-border transition-all duration-300 group-hover:border-brand-pink/30 group-hover:shadow-[0_18px_36px_-18px_rgba(15,23,42,0.18)]"
          style={{ backfaceVisibility: "hidden" }}
        >
          <div className="flex items-start justify-between mb-5">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
                <X className="w-4 h-4" strokeWidth={2.25} aria-hidden="true" />
              </span>
              <span className="font-body text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground font-semibold">
                {mythLabel}
              </span>
            </div>
            <RotateCw
              className="w-3.5 h-3.5 text-muted-foreground/40 group-hover:text-brand-pink transition-colors"
              strokeWidth={2}
              aria-hidden="true"
            />
          </div>

          <p className="font-display text-[17px] lg:text-[19px] font-bold text-foreground leading-snug tracking-tight">
            {myth}
          </p>

          <p className="font-body text-[11px] uppercase tracking-[0.16em] text-muted-foreground/60 font-medium mt-auto pt-6 group-hover:text-brand-pink transition-colors">
            {tapHint}
          </p>
        </div>

        {/* BACK (Fact) — brand-pink wash makes the answer feel like a reward
            and ties the card straight into the page's accent palette. */}
        <div
          className="absolute inset-0 rounded-2xl p-6 lg:p-7 flex flex-col bg-brand-pink-pale border border-brand-pink/20"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="w-8 h-8 rounded-full bg-brand-pink/15 flex items-center justify-center text-brand-pink">
              <Check className="w-4 h-4" strokeWidth={2.5} aria-hidden="true" />
            </span>
            <span className="font-body text-[10.5px] uppercase tracking-[0.22em] text-brand-pink font-semibold">
              {factLabel}
            </span>
          </div>

          <p className="font-body text-[14px] lg:text-[14.5px] text-foreground leading-relaxed">
            {fact}
          </p>
        </div>
      </div>
    </motion.button>
  );
}

const MythsVsFacts = () => {
  const t = useTranslations("myth");
  const ref = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLUListElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="myths"
      aria-label="IVF myths versus facts"
      className="bg-background"
      ref={ref}
    >
      <div className="container py-16 lg:py-24">
        <div className="max-w-3xl mb-12 lg:mb-14">
          <p className="font-body text-[11px] uppercase tracking-[0.22em] text-brand-pink font-semibold mb-4">
            {t("eyebrow")}
          </p>
          <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[44px] leading-[1.08] tracking-[-0.02em] font-bold text-foreground">
            {t("heading")}
          </h2>
        </div>

        <ul
          ref={scrollerRef}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 no-scrollbar lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:mx-0 lg:px-0 lg:pb-0 lg:snap-none"
        >
          {MYTH_KEYS.map((key, i) => (
            <li
              key={key}
              className="snap-start shrink-0 w-[85%] sm:w-[55%] md:w-[42%] lg:w-auto"
            >
              <MythCard
                myth={t(`items.${key}.myth`)}
                fact={t(`items.${key}.fact`)}
                mythLabel={t("mythLabel")}
                factLabel={t("factLabel")}
                tapHint={t("tapHint")}
                index={i}
                isInView={isInView}
              />
            </li>
          ))}
        </ul>

        <ScrollDots
          containerRef={scrollerRef}
          count={MYTH_KEYS.length}
          label="Myths vs facts cards"
        />
      </div>
    </section>
  );
};

export default MythsVsFacts;
