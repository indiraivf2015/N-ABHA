"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Heart, GraduationCap, Trees, Users, Handshake } from "lucide-react";
import { useTranslations } from "next-intl";

const INITIATIVES = [
  { key: "camps", icon: <Heart className="w-6 h-6" /> },
  { key: "subsidy", icon: <Users className="w-6 h-6" /> },
  { key: "education", icon: <GraduationCap className="w-6 h-6" /> },
  { key: "green", icon: <Trees className="w-6 h-6" /> },
  { key: "mental", icon: <Handshake className="w-6 h-6" /> },
] as const;

const CSRSection = () => {
  const t = useTranslations("csr");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const shelfRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  // Sync the active dot with the card closest to the shelf's left edge.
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
  }, []);

  const scrollToIndex = (idx: number) => {
    const target = cardRefs.current[idx];
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
  };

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
          <p className="font-body text-base text-muted-foreground max-w-2xl mx-auto">
            {t("subheading")}
          </p>
        </div>

        {/* Hero CSR banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="relative rounded-2xl overflow-hidden mb-10 h-52 sm:h-64 bg-gradient-to-br from-secondary via-secondary/90 to-primary/60"
          role="img"
          aria-label={t("bannerAlt")}
        >
          <div
            className="absolute inset-0 opacity-35 mix-blend-overlay"
            style={{
              backgroundImage:
                "radial-gradient(circle at 75% 25%, hsl(var(--primary-light) / 0.5) 0px, transparent 45%), radial-gradient(circle at 15% 80%, rgba(255,255,255,0.25) 0px, transparent 40%)",
            }}
            aria-hidden="true"
          />
          <div className="absolute inset-0 flex items-center">
            <div className="px-6 sm:px-10 lg:px-12 max-w-xl">
              <p className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-primary-foreground tracking-tight leading-tight mb-2">
                {t("bannerHeading")}
              </p>
              <p className="font-body text-sm sm:text-base text-primary-foreground/85">
                {t("bannerSub")}
              </p>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Initiative cards — single horizontal scroll-snap row on every viewport. */}
      <div
        ref={shelfRef}
        className="snap-shelf no-scrollbar"
        role="region"
        aria-roledescription="carousel"
        aria-label={t("heading")}
      >
        {INITIATIVES.map((item, i) => (
          <motion.div
            key={item.key}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
            className="w-[78vw] sm:w-[360px] max-w-[360px] bg-card rounded-2xl shadow-soft border border-border p-6 hover:shadow-card transition-all duration-300"
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-primary-pale text-primary flex items-center justify-center flex-shrink-0">
                {item.icon}
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-foreground mb-1">{t(`initiatives.${item.key}.title`)}</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">{t(`initiatives.${item.key}.desc`)}</p>
              </div>
            </div>
            <div className="border-t border-border pt-3 mt-auto">
              <p className="font-display text-xl font-bold text-primary tabular-nums">{t(`initiatives.${item.key}.stat`)}</p>
              <p className="font-body text-xs text-muted-foreground">{t(`initiatives.${item.key}.statLabel`)}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="container">
        <div
          className="mt-6 flex items-center justify-center gap-2"
          role="tablist"
          aria-label={t("heading")}
        >
          {INITIATIVES.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={`dot-${item.key}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={t(`initiatives.${item.key}.title`)}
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

export default CSRSection;
