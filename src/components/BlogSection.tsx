"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const BLOGS = [
  { key: "types", icon: "🌷", link: "/blog/types-of-infertility" as const },
  { key: "tww", icon: "💭", link: "#" as const },
  { key: "male", icon: "👨", link: "#" as const },
] as const;

const BlogSection = () => {
  const t = useTranslations("blog");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="py-10 lg:py-14 bg-muted/30" ref={ref}>
      <div className="container">
        <div className="text-center mb-12">
          <p className="font-body text-sm font-semibold text-primary mb-2 tracking-wide uppercase">{t("eyebrow")}</p>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground">
            {t("heading")}
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {BLOGS.map((b, i) => {
            const title = t(`items.${b.key}.title`);
            const category = t(`items.${b.key}.category`);
            const time = t(`items.${b.key}.time`);
            const excerpt = t(`items.${b.key}.excerpt`);
            const inner = (
              <>
                <div className="h-40 bg-gradient-to-br from-primary-pale to-primary/10 flex items-center justify-center text-5xl">
                  {b.icon}
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-body text-xs px-2.5 py-0.5 rounded-pill bg-primary-pale text-primary font-medium">{category}</span>
                    <span className="font-body text-xs text-muted-foreground">{time}</span>
                  </div>
                  <h3 className="font-display text-base font-bold text-foreground mb-2 group-hover:text-primary transition-colors">{title}</h3>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed mb-3">{excerpt}</p>
                  <span className="inline-flex items-center gap-1 font-body text-sm font-semibold text-primary group-hover:gap-2 transition-all">
                    {t("readMore")} <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </>
            );
            return (
              <motion.div
                key={b.key}
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                {b.link.startsWith("/") ? (
                  <Link
                    href={b.link as "/blog/types-of-infertility"}
                    className="block bg-card rounded-2xl shadow-soft border border-border overflow-hidden hover:shadow-card hover:-translate-y-1 transition-all duration-300 group h-full"
                  >
                    {inner}
                  </Link>
                ) : (
                  <a
                    href={b.link}
                    className="block bg-card rounded-2xl shadow-soft border border-border overflow-hidden hover:shadow-card hover:-translate-y-1 transition-all duration-300 group h-full"
                  >
                    {inner}
                  </a>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
