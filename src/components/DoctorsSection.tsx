"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useCallback, useEffect, type KeyboardEvent } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

const DOCTOR_KEYS = ["drBani", "drKonkon", "drRekha", "drSourav", "drNilotpal"] as const;
const DOCTOR_PHOTOS: Record<(typeof DOCTOR_KEYS)[number], string> = {
  drBani: "/doctors/DrBani.jpg",
  drKonkon: "/doctors/Konkana.jpg",
  drRekha: "/doctors/Rekha.jpg",
  drSourav: "/doctors/Sourav.jpg",
  drNilotpal: "/doctors/Nilotpal.jpg",
};

const DoctorsSection = () => {
  const t = useTranslations("doctors");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const shelfRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToIndex = useCallback((i: number) => {
    const el = shelfRef.current;
    if (!el) return;
    const tiles = el.querySelectorAll<HTMLElement>("[data-tile]");
    const tile = tiles[i];
    if (!tile) return;
    const target = tile.offsetLeft - el.clientWidth / 2 + tile.offsetWidth / 2;
    el.scrollTo({ left: Math.max(0, target), behavior: "smooth" });
  }, []);

  const scrollByTile = useCallback((dir: 1 | -1) => {
    const next = Math.min(DOCTOR_KEYS.length - 1, Math.max(0, activeIndex + dir));
    scrollToIndex(next);
  }, [activeIndex, scrollToIndex]);

  useEffect(() => {
    const el = shelfRef.current;
    if (!el) return;
    let raf: number | null = null;
    const onScroll = () => {
      if (raf !== null) return;
      raf = requestAnimationFrame(() => {
        const tiles = Array.from(el.querySelectorAll<HTMLElement>("[data-tile]"));
        const center = el.scrollLeft + el.clientWidth / 2;
        let closest = 0;
        let minDist = Infinity;
        tiles.forEach((tile, idx) => {
          const tCenter = tile.offsetLeft + tile.offsetWidth / 2;
          const dist = Math.abs(tCenter - center);
          if (dist < minDist) {
            minDist = dist;
            closest = idx;
          }
        });
        setActiveIndex(closest);
        raf = null;
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      if (raf !== null) cancelAnimationFrame(raf);
    };
  }, []);

  const onShelfKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollByTile(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollByTile(-1);
    }
  };

  return (
    <section id="doctors" className="py-10 lg:py-14" ref={ref}>
      <div className="container">
        <div className="text-center mb-12">
          <p className="font-body text-sm font-semibold text-primary mb-2 tracking-wide uppercase">{t("eyebrow")}</p>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-3">
            {t("heading")}
          </h2>
        </div>

        <div
          className="relative rounded-2xl overflow-hidden mb-10 h-48 sm:h-56 bg-gradient-to-br from-secondary via-secondary/95 to-primary/70"
          role="img"
          aria-label={t("bannerAlt")}
        >
          <div
            className="absolute inset-0 opacity-40 mix-blend-overlay"
            style={{
              backgroundImage:
                "radial-gradient(circle at 80% 20%, rgba(255,255,255,0.25) 0px, transparent 40%), radial-gradient(circle at 20% 80%, hsl(var(--primary-light) / 0.4) 0px, transparent 45%)",
            }}
            aria-hidden="true"
          />
          <div className="absolute inset-0 flex items-center">
            <div className="px-6 sm:px-10 max-w-xl">
              <p className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-primary-foreground tracking-tight leading-tight">
                {t("bannerHeading")}
              </p>
              <p className="font-body text-sm sm:text-base text-primary-foreground/85 mt-2">
                {t("bannerSub")}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="relative">
        <div
          ref={shelfRef}
          className="snap-shelf no-scrollbar [justify-content:safe_center]"
          role="region"
          aria-roledescription="carousel"
          aria-label={t("heading")}
          tabIndex={0}
          onKeyDown={onShelfKeyDown}
        >
          {DOCTOR_KEYS.map((key, i) => {
            const name = t(`list.${key}.name`);
            const specialty = t(`list.${key}.specialty`);
            const exp = t(`list.${key}.exp`);
            const rate = t(`list.${key}.rate`);
            const cycles = t(`list.${key}.cycles`);
            const city = t(`list.${key}.city`);
            const firstTwo = name.split(" ").slice(0, 2).join(" ");
            return (
              <motion.div
                key={key}
                data-tile
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="w-[80vw] max-w-[260px] sm:w-[260px] flex-shrink-0 bg-card rounded-2xl shadow-soft border border-border overflow-hidden hover:shadow-card hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="h-[220px] overflow-hidden bg-primary-pale">
                  <img
                    src={DOCTOR_PHOTOS[key]}
                    alt={t("altSuffix", { name, specialty, city })}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-display text-[15px] font-bold text-foreground">{name}</h3>
                  <p className="font-body text-xs text-primary font-medium">{specialty}</p>
                  <p className="font-body text-xs text-muted-foreground mt-1">{t("expSuffix", { exp, city })}</p>
                  <div className="flex items-center gap-3 mt-3 text-xs font-body">
                    <span className="text-muted-foreground">{t("successLabel")} <strong className="text-foreground">{rate}</strong></span>
                    <span className="text-muted-foreground">{t("cyclesLabel")} <strong className="text-foreground">{cycles}</strong></span>
                  </div>
                  <a href="#consult">
                    <Button variant="outline" size="sm" className="w-full mt-3 rounded-pill font-body text-xs font-semibold group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                      {t("bookWith", { name: firstTwo })} <ArrowRight className="w-3 h-3 ml-1" />
                    </Button>
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="container mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => scrollByTile(-1)}
            aria-label="Previous doctor"
            disabled={activeIndex === 0}
            className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-card border border-border text-foreground hover:bg-primary-pale focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Choose doctor">
            {DOCTOR_KEYS.map((key, i) => (
              <button
                key={key}
                type="button"
                role="tab"
                onClick={() => scrollToIndex(i)}
                aria-label={`Show doctor ${i + 1} of ${DOCTOR_KEYS.length}`}
                aria-selected={activeIndex === i}
                className={`h-2.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                  activeIndex === i
                    ? "w-8 bg-primary"
                    : "w-2.5 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollByTile(1)}
            aria-label="Next doctor"
            disabled={activeIndex === DOCTOR_KEYS.length - 1}
            className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-card border border-border text-foreground hover:bg-primary-pale focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default DoctorsSection;
