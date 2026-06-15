"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useMemo } from "react";
import { Search, MapPin, Monitor } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

const CITIES = [
  { key: "gariahat", emoji: "📍", centers: 1 },
  { key: "behala", emoji: "📍", centers: 1 },
] as const;

const CentersSection = () => {
  const t = useTranslations("centers");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [search, setSearch] = useState("");

  const filtered = useMemo(
    () =>
      CITIES.filter((c) =>
        t(`list.${c.key}.name`).toLowerCase().includes(search.toLowerCase())
      ),
    [search, t]
  );

  return (
    <section id="centers" className="py-10 lg:py-14" ref={ref}>
      <div className="container">
        <div className="text-center mb-10">
          <p className="font-body text-sm font-semibold text-primary mb-2 tracking-wide uppercase">{t("eyebrow")}</p>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-3">
            {t("heading")}
          </h2>
          <p className="font-body text-muted-foreground text-base max-w-2xl mx-auto">
            {t("subheading")}
          </p>
        </div>

        <div className="max-w-md mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder={t("searchPlaceholder")}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full font-body text-sm bg-card rounded-2xl pl-11 pr-4 py-3 border border-border focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all duration-200"
              aria-label={t("searchAria")}
            />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 mb-10"
        >
          {filtered.map((city) => (
            <a
              key={city.key}
              href="#consult"
              className="flex items-center gap-2 bg-card rounded-2xl p-3 border border-border hover:border-primary/40 hover:bg-primary-pale transition-all duration-200 group"
            >
              <span className="text-lg">{city.emoji}</span>
              <div>
                <p className="font-body text-sm font-semibold text-foreground group-hover:text-primary transition-colors">{t(`list.${city.key}.name`)}</p>
                <p className="font-body text-xs text-muted-foreground">{t("centersCountSuffix", { n: city.centers })}</p>
              </div>
            </a>
          ))}
        </motion.div>

        <div className="bg-primary-pale rounded-2xl p-6 sm:p-8 text-center border border-primary/20">
          <div className="flex justify-center mb-3">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Monitor className="w-6 h-6 text-primary" />
            </div>
          </div>
          <h3 className="font-display text-xl font-bold text-foreground mb-2">{t("ctaHeading")}</h3>
          <p className="font-body text-sm text-muted-foreground mb-4 max-w-lg mx-auto">
            {t("ctaBody")}
          </p>
          <a href="#consult">
            <Button className="rounded-pill bg-primary text-primary-foreground hover:bg-primary-light font-body font-semibold transition-all duration-300">
              <MapPin className="w-4 h-4 mr-1" /> {t("ctaButton")}
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default CentersSection;
