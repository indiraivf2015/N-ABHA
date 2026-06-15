"use client";

import { useRef } from "react";
import { ArrowRight, BookOpen } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ScrollDots } from "@/components/home/ScrollDots";

const POSTS = [
  { slug: "types-of-infertility", category: "infertility", date: "Mar 2026", readTime: "6" },
  { slug: "ivf-success-factors", category: "ivf", date: "Feb 2026", readTime: "8" },
  { slug: "pcos-fertility", category: "pcos", date: "Jan 2026", readTime: "5" },
] as const;

const BlogTeaser = () => {
  const t = useTranslations("blogTeaser");
  const scrollerRef = useRef<HTMLUListElement>(null);

  return (
    <section className="bg-muted/40 border-y border-border">
      <div className="container py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-6 lg:gap-x-10 mb-12 items-end">
          <div className="lg:col-span-7">
            <p className="font-body text-[11px] uppercase tracking-[0.22em] text-brand-pink mb-4 font-semibold">
              {t("eyebrow")}
            </p>
            <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[44px] leading-[1.08] tracking-tight font-semibold text-foreground">
              {t("title")}
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="font-body text-base text-muted-foreground leading-relaxed">
              {t("subtitle")}
            </p>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 mt-4 font-body text-[12.5px] uppercase tracking-[0.12em] font-semibold text-primary hover:text-brand-pink transition-colors"
            >
              {t("viewAll")}
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <ul
          ref={scrollerRef}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 no-scrollbar lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:mx-0 lg:px-0 lg:pb-0 lg:snap-none"
        >
          {POSTS.map((post) => (
            <li
              key={post.slug}
              className="snap-start shrink-0 w-[85%] sm:w-[60%] md:w-[45%] lg:w-auto bg-card border border-border rounded-2xl overflow-hidden"
            >
              <Link
                href={`/blog/${post.slug}` as never}
                className="group block h-full p-6 lg:p-7 hover:bg-muted/30 transition-colors"
              >
                <div className="flex items-center justify-between mb-5">
                  <BookOpen className="w-5 h-5 text-primary" strokeWidth={1.5} aria-hidden="true" />
                  <span className="font-body text-[10.5px] uppercase tracking-[0.16em] text-muted-foreground font-semibold">
                    {t(`categories.${post.category}`)}
                  </span>
                </div>
                <h3 className="font-display text-[18px] lg:text-[20px] font-semibold text-foreground tracking-tight leading-snug">
                  {t(`posts.${post.slug}.title`)}
                </h3>
                <p className="font-body text-[14px] text-muted-foreground leading-relaxed mt-3 line-clamp-3">
                  {t(`posts.${post.slug}.excerpt`)}
                </p>
                <div className="border-t border-border mt-7 pt-4 flex items-center justify-between">
                  <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                    {post.date} · {post.readTime} {t("minRead")}
                  </span>
                  <span className="inline-flex items-center gap-1 font-body text-[11.5px] uppercase tracking-[0.12em] font-semibold text-primary group-hover:text-brand-pink transition-colors">
                    {t("read")}
                    <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <ScrollDots
          containerRef={scrollerRef}
          count={POSTS.length}
          label="Blog post cards"
        />
      </div>
    </section>
  );
};

export default BlogTeaser;
