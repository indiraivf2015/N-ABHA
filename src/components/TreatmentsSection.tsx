"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const TREATMENTS = [
  { key: "ivf", icon: "🌸", slug: "ivf" },
  { key: "iuiIcsi", icon: "💉", slug: "iui-icsi" },
  { key: "freezing", icon: "❄️", slug: "egg-freezing" },
  { key: "pcos", icon: "🌿", slug: "pcod-pcos" },
  { key: "testing", icon: "🔬", slug: "fertility-testing" },
  { key: "menopause", icon: "💊", slug: "menopause" },
] as const;

const TreatmentsSection = () => {
  const t = useTranslations("treatments");
  const shelfRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  // Track which card is closest to the shelf's left edge so the dots stay in
  // sync with swipe / scroll-snap interactions on every viewport.
  useEffect(() => {
    const shelf = shelfRef.current;
    if (!shelf) return;

    const updateActive = () => {
      const shelfLeft = shelf.getBoundingClientRect().left;
      let closest = 0;
      let smallest = Infinity;
      itemRefs.current.forEach((el, idx) => {
        if (!el) return;
        const distance = Math.abs(el.getBoundingClientRect().left - shelfLeft);
        if (distance < smallest) {
          smallest = distance;
          closest = idx;
        }
      });
      setActiveIndex(closest);
    };

    updateActive();
    shelf.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      shelf.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  const scrollToIndex = (idx: number) => {
    const target = itemRefs.current[idx];
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
  };

  return (
    <section id="treatments" className="py-10 lg:py-14 bg-muted/30">
      <div className="container">
        <div className="text-center mb-10 lg:mb-12">
          <p className="font-body text-sm font-semibold text-primary mb-2 tracking-wide uppercase">{t("eyebrow")}</p>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-3">
            {t("heading")}
          </h2>
          <p className="font-body text-muted-foreground text-lg max-w-2xl mx-auto">
            {t("subheading")}
          </p>
        </div>
      </div>

      {/* Single horizontal scroll-snap shelf for every viewport. All six tiles
          render in one row and overflow scrolls horizontally. */}
      <div
        ref={shelfRef}
        className="snap-shelf no-scrollbar"
        role="region"
        aria-roledescription="carousel"
        aria-label={t("carouselAria")}
        tabIndex={0}
      >
        {TREATMENTS.map((tr, idx) => (
          <Link
            key={tr.key}
            href={`/treatments/${tr.slug}`}
            aria-label={t(`items.${tr.key}.name`)}
            ref={(el) => {
              itemRefs.current[idx] = el;
            }}
            className="block w-[78vw] sm:w-[320px] max-w-[320px] min-h-[220px] bg-card rounded-2xl shadow-soft p-5 border border-border hover:border-primary/40 hover:shadow-card transition-all duration-300 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <div className="w-[52px] h-[52px] rounded-xl bg-primary-pale flex items-center justify-center text-2xl mb-4" aria-hidden="true">
              {tr.icon}
            </div>
            <h3 className="font-display text-base font-bold text-foreground mb-2">{t(`items.${tr.key}.name`)}</h3>
            <p className="font-body text-sm text-muted-foreground leading-relaxed mb-3">{t(`items.${tr.key}.desc`)}</p>
            <span className="inline-flex items-center gap-1 font-body text-sm font-semibold text-primary group-hover:text-primary-light transition-colors min-h-[44px]">
              {t("learnMore")} <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
        ))}
      </div>

      <div className="container">
        <div
          className="mt-6 flex items-center justify-center gap-2"
          role="tablist"
          aria-label={t("carouselAria")}
        >
          {TREATMENTS.map((tr, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={tr.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={t(`items.${tr.key}.name`)}
                onClick={() => scrollToIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                  isActive ? "w-6 bg-primary" : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TreatmentsSection;
