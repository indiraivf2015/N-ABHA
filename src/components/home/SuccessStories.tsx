"use client";

import Image from "next/image";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ScrollDots } from "@/components/home/ScrollDots";

const STORIES = [
  { slug: "story-1", photo: "/specialties/ivf.png", treatment: "IVF", year: "2024", duration: "2 cycles" },
  { slug: "story-2", photo: "/specialties/icsi.png", treatment: "ICSI", year: "2023", duration: "1 cycle" },
  { slug: "story-3", photo: "/specialties/iui.png", treatment: "FET", year: "2024", duration: "1 cycle" },
] as const;

const SuccessStories = () => {
  const t = useTranslations("successStories");
  const scrollerRef = useRef<HTMLUListElement>(null);

  return (
    <section id="stories" className="bg-muted border-y border-border">
      <div className="container py-16 lg:py-24">
        <div className="max-w-3xl mb-12">
          <p className="font-body text-[11px] uppercase tracking-[0.22em] text-brand-pink mb-4 font-semibold">
            {t("eyebrow")}
          </p>
          <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[44px] leading-[1.08] tracking-tight font-semibold text-foreground">
            {t("title")}
          </h2>
        </div>

        <ul
          ref={scrollerRef}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 no-scrollbar lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:mx-0 lg:px-0 lg:pb-0 lg:snap-none"
        >
          {STORIES.map((s, idx) => (
            <li
              key={s.slug}
              className="snap-start shrink-0 w-[85%] sm:w-[60%] md:w-[45%] lg:w-auto bg-background border border-border rounded-2xl overflow-hidden"
            >
              <article className="h-full flex flex-col">
                <div className="relative aspect-[4/3] bg-muted overflow-hidden">
                  <Image
                    src={s.photo}
                    alt={t(`items.${idx}.imageAlt`)}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 lg:p-7 flex-1 flex flex-col">
                  <div className="flex items-center gap-3 mb-4 font-body text-[10.5px] uppercase tracking-[0.16em] text-muted-foreground font-semibold">
                    <span>{s.treatment}</span>
                    <span aria-hidden="true" className="text-muted-foreground/40">|</span>
                    <span>{s.year}</span>
                    <span aria-hidden="true" className="text-muted-foreground/40">|</span>
                    <span>{s.duration}</span>
                  </div>
                  <h3 className="font-display text-[19px] lg:text-[20px] font-semibold text-foreground tracking-tight leading-snug">
                    {t(`items.${idx}.headline`)}
                  </h3>
                  <blockquote className="font-body text-[14.5px] text-muted-foreground leading-relaxed mt-3 flex-1">
                    &ldquo;{t(`items.${idx}.quote`)}&rdquo;
                  </blockquote>
                  <p className="font-body text-[12.5px] text-foreground/70 mt-5 font-medium">
                    &mdash; {t(`items.${idx}.author`)}
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ul>

        <ScrollDots
          containerRef={scrollerRef}
          count={STORIES.length}
          label="Patient story cards"
        />

        <div className="mt-10 text-right">
          <Link
            href="/stories"
            className="inline-flex items-center gap-1.5 font-body text-[12.5px] uppercase tracking-[0.12em] font-semibold text-primary hover:text-brand-pink transition-colors"
          >
            {t("viewAll")}
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default SuccessStories;
