"use client";

import { useRef } from "react";
import { ShieldCheck, GraduationCap, Users, Award } from "lucide-react";
import { useTranslations } from "next-intl";
import { ScrollDots } from "@/components/home/ScrollDots";

type TileKind = "credential" | "stat";

type Tile = {
  key: string;
  kind: TileKind;
  bg: string;
  fg: string;
  badge?: typeof ShieldCheck;
  badgeAccent?: string;
  badgeBg?: string;
  figure?: string;
  suffix?: string;
};

const TILES: Tile[] = [
  {
    key: "frcog",
    kind: "credential",
    bg: "bg-primary",
    fg: "text-primary-foreground",
    badge: GraduationCap,
    badgeAccent: "text-primary-foreground",
  },
  {
    key: "nabh",
    kind: "credential",
    bg: "bg-[hsl(38,75%,94%)]",
    fg: "text-foreground",
    badge: ShieldCheck,
    badgeAccent: "text-[hsl(38,75%,45%)]",
    badgeBg: "bg-[hsl(38,75%,86%)]",
  },
  {
    key: "indira",
    kind: "credential",
    bg: "bg-secondary",
    fg: "text-secondary-foreground",
    badge: Users,
    badgeAccent: "text-[hsl(38,75%,55%)]",
  },
  {
    key: "established",
    kind: "credential",
    bg: "bg-[hsl(225,45%,93%)]",
    fg: "text-foreground",
    badge: Award,
    badgeAccent: "text-primary",
    badgeBg: "bg-[hsl(225,45%,86%)]",
  },
  {
    key: "pregnancies",
    kind: "stat",
    bg: "bg-[hsl(215,18%,93%)]",
    fg: "text-foreground",
    figure: "3,200",
    suffix: "+",
  },
  {
    key: "cycles",
    kind: "stat",
    bg: "bg-[hsl(215,18%,93%)]",
    fg: "text-foreground",
    figure: "12,400",
    suffix: "+",
  },
  {
    key: "rate",
    kind: "stat",
    bg: "bg-[hsl(155,40%,90%)]",
    fg: "text-foreground",
    figure: "68",
    suffix: "%",
  },
  {
    key: "years",
    kind: "stat",
    bg: "bg-destructive",
    fg: "text-destructive-foreground",
    figure: "30",
    suffix: "+",
  },
];

const OFFSETS: Record<number, string> = {
  0: "lg:-translate-y-3",
  2: "lg:translate-y-3",
  5: "lg:-translate-y-2",
  7: "lg:translate-y-2",
};

const isInverseBg = (bg: string) =>
  bg.includes("primary") || bg.includes("secondary") || bg.includes("destructive");

const WhyAbha = () => {
  const t = useTranslations("whyAbhaTiles");
  const scrollerRef = useRef<HTMLUListElement>(null);

  return (
    <section className="bg-muted/40 border-y border-border">
      <div className="container py-16 lg:py-24">
        <div className="text-center mb-12 lg:mb-14 max-w-3xl mx-auto">
          <h2 className="font-display text-[32px] sm:text-[40px] lg:text-[48px] leading-[1.08] tracking-tight font-semibold text-foreground">
            {t("title")}
          </h2>
          <p className="font-body text-[15px] lg:text-[17px] text-muted-foreground mt-3 italic">
            {t("subtitle")}
          </p>
        </div>

        <ul
          ref={scrollerRef}
          className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 no-scrollbar lg:grid lg:grid-cols-4 lg:gap-4 lg:overflow-visible lg:mx-0 lg:px-0 lg:pb-0 lg:snap-none max-w-6xl mx-auto"
        >
          {TILES.map((tile, idx) => {
            const Icon = tile.badge;
            const offsetClass = OFFSETS[idx] ?? "";
            const inverse = isInverseBg(tile.bg);
            const mutedDescClass = inverse ? "opacity-75" : "text-foreground/60";
            const statSuffixClass = tile.bg.includes("destructive") ? "opacity-75" : "text-foreground/55";
            const statLabelClass = tile.bg.includes("destructive") ? "opacity-80" : "text-foreground/60";

            return (
              <li
                key={tile.key}
                className={`${tile.bg} ${tile.fg} ${offsetClass} snap-start shrink-0 w-[68%] sm:w-[42%] md:w-[32%] lg:w-auto p-6 lg:p-7 min-h-[180px] lg:min-h-[210px] flex flex-col justify-between transition-transform rounded-2xl`}
              >
                {tile.kind === "credential" ? (
                  <>
                    {Icon && (
                      <div
                        className={`w-12 h-12 ${tile.badgeBg ?? "bg-white/12"} flex items-center justify-center mb-4 rounded-xl`}
                      >
                        <Icon className={`w-6 h-6 ${tile.badgeAccent ?? tile.fg}`} strokeWidth={1.5} aria-hidden="true" />
                      </div>
                    )}
                    <div>
                      <h3 className="font-display text-[19px] lg:text-[22px] leading-[1.15] font-bold tracking-tight">
                        {t(`items.${tile.key}.title`)}
                      </h3>
                      <p className={`font-body text-[12.5px] mt-3 leading-snug ${mutedDescClass}`}>
                        {t(`items.${tile.key}.description`)}
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-baseline gap-1 font-display font-semibold">
                      <span className="text-[44px] lg:text-[54px] leading-none tracking-tight">{tile.figure}</span>
                      <span className={`text-[28px] lg:text-[34px] leading-none ${statSuffixClass}`}>
                        {tile.suffix}
                      </span>
                    </div>
                    <p className={`font-body text-[12.5px] mt-4 leading-snug ${statLabelClass}`}>
                      {t(`items.${tile.key}.label`)}
                    </p>
                  </>
                )}
              </li>
            );
          })}
        </ul>

        <ScrollDots
          containerRef={scrollerRef}
          count={TILES.length}
          label="Why Abha cards"
        />
      </div>
    </section>
  );
};

export default WhyAbha;
