"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useTranslations } from "next-intl";

const TEAM_KEYS = ["drBani", "drKonkon"] as const;
const TEAM_PHOTOS: Record<(typeof TEAM_KEYS)[number], string> = {
  drBani: "/doctors/DrBani.jpg",
  drKonkon: "/doctors/Konkana.jpg",
};

const LeadershipSection = () => {
  const t = useTranslations("leadership");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="py-10 lg:py-14" ref={ref}>
      <div className="container">
        <div className="text-center mb-10">
          <p className="font-body text-sm font-semibold text-primary mb-2 tracking-wide uppercase">{t("eyebrow")}</p>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground">
            {t("heading")}
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {TEAM_KEYS.map((key, i) => {
            const name = t(`team.${key}.name`);
            const role = t(`team.${key}.role`);
            const bio = t(`team.${key}.bio`);
            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.12 }}
                className="bg-card rounded-2xl shadow-soft border border-border overflow-hidden hover:shadow-card hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="h-[260px] overflow-hidden">
                  <img
                    src={TEAM_PHOTOS[key]}
                    alt={`${name} — ${role}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-bold text-foreground">{name}</h3>
                  <p className="font-body text-sm font-semibold text-primary mb-2">{role}</p>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">{bio}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default LeadershipSection;
