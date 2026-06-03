"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

const STORY_KEYS = [
  { key: "majhi", filter: "IVF" },
  { key: "bose", filter: "IVF" },
  { key: "mitra", filter: "ICSI" },
  { key: "saha", filter: "IUI" },
  { key: "ghosh", filter: "Egg Freezing" },
  { key: "rahman", filter: "Male Factor" },
  { key: "chatterjee", filter: "After 35" },
  { key: "datta", filter: "IVF" },
] as const;

const FILTERS = [
  { key: "all", value: "All" },
  { key: "ivf", value: "IVF" },
  { key: "icsi", value: "ICSI" },
  { key: "iui", value: "IUI" },
  { key: "eggFreezing", value: "Egg Freezing" },
  { key: "maleFactor", value: "Male Factor" },
  { key: "after35", value: "After 35" },
] as const;

const StoriesSection = () => {
  const t = useTranslations("stories");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [activeFilter, setActiveFilter] = useState("All");
  const shelfRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const filtered = activeFilter === "All" ? STORY_KEYS : STORY_KEYS.filter((s) => s.filter === activeFilter);

  // Reset active dot to the first card whenever the filter changes so the
  // indicator stays in sync with the freshly-rendered set of cards.
  useEffect(() => {
    setActiveIndex(0);
    if (shelfRef.current) shelfRef.current.scrollTo({ left: 0, behavior: "auto" });
  }, [activeFilter]);

  // Sync the active dot with the closest card to the shelf's left edge.
  useEffect(() => {
    const shelf = shelfRef.current;
    if (!shelf) return;

    const updateActive = () => {
      const shelfLeft = shelf.getBoundingClientRect().left;
      let closest = 0;
      let smallest = Infinity;
      cardRefs.current.forEach((el, idx) => {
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
  }, [filtered.length]);

  const scrollToIndex = (idx: number) => {
    const target = cardRefs.current[idx];
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
  };

  return (
    <section id="stories" className="py-10 lg:py-14" ref={ref}>
      <div className="container">
        <div
          className="relative rounded-2xl overflow-hidden mb-10 h-48 sm:h-64 bg-gradient-to-br from-primary via-primary-light to-primary/80"
          role="img"
          aria-label={t("bannerAlt")}
        >
          <div
            className="absolute inset-0 opacity-30 mix-blend-overlay"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 30%, rgba(255,255,255,0.35) 0px, transparent 35%), radial-gradient(circle at 80% 70%, rgba(255,255,255,0.25) 0px, transparent 40%)",
            }}
            aria-hidden="true"
          />
          <div className="absolute inset-0 flex items-center">
            <div className="px-6 sm:px-10">
              <p className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground tracking-tight leading-tight">
                {t("bannerHeading")}
              </p>
              <p className="font-body text-base sm:text-lg text-primary-foreground/90 mt-2 max-w-xl">
                {t("bannerSub")}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => setActiveFilter(f.value)}
              className={`font-body text-sm px-4 py-1.5 rounded-pill border transition-all duration-200 ${
                activeFilter === f.value
                  ? "bg-primary text-primary-foreground border-primary"
                  : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {t(`filters.${f.key}`)}
            </button>
          ))}
        </div>

      </div>

      {/* Single horizontal scroll-snap shelf. All matching stories live in one
          row; overflow scrolls horizontally with snap-to-card behaviour. */}
      <div
        ref={shelfRef}
        className="snap-shelf no-scrollbar"
        aria-label={t("carouselAria")}
      >
        {filtered.map((story, i) => {
          const name = t(`items.${story.key}.name`);
          const city = t(`items.${story.key}.city`);
          const quote = t(`items.${story.key}.quote`);
          const tag = t(`items.${story.key}.tag`);
          return (
            <motion.div
              key={`${activeFilter}-${story.key}`}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="relative w-[78vw] sm:w-[360px] max-w-[360px] bg-card rounded-2xl shadow-soft p-6 border border-border hover:shadow-card transition-all duration-300"
            >
              <span className="absolute top-3 right-4 font-display text-[120px] leading-none text-primary-pale select-none pointer-events-none">"</span>

              <div className="flex mb-1">
                {[...Array(5)].map((_, j) => (
                  <span key={j} className="text-gold text-sm">⭐</span>
                ))}
              </div>

              <p className="font-body text-sm text-foreground leading-relaxed italic relative z-10 mb-4">
                &ldquo;{quote}&rdquo;
              </p>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary-light flex items-center justify-center text-primary-foreground font-body font-bold text-sm">
                  {name.charAt(0)}
                </div>
                <div>
                  <p className="font-body text-sm font-semibold text-foreground">{name}</p>
                  <p className="font-body text-xs text-muted-foreground">{city}</p>
                </div>
              </div>

              <span className="inline-block mt-3 font-body text-xs px-2.5 py-0.5 rounded-pill bg-primary-pale text-primary font-medium">
                {tag}
              </span>
            </motion.div>
          );
        })}
      </div>

      <div className="container">
        <div
          className="mt-6 flex items-center justify-center gap-2 flex-wrap"
          role="tablist"
          aria-label={t("carouselAria")}
        >
          {filtered.map((story, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={`dot-${activeFilter}-${story.key}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={t(`items.${story.key}.name`)}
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

export default StoriesSection;
