"use client";

import { useRef, useState, useCallback, useEffect, type KeyboardEvent } from "react";
import { Play, X, ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";

const STORY_KEYS = [
  {
    key: "majhi",
    videoId: "dQw4w9WgXcQ",
    bgClass: "bg-gradient-to-br from-primary via-primary-light to-[hsl(340_75%_72%)]",
    accent: "radial-gradient(circle at 25% 30%, rgba(255,255,255,0.45) 0px, transparent 38%), radial-gradient(circle at 80% 75%, rgba(255,255,255,0.2) 0px, transparent 40%)",
  },
  {
    key: "bose",
    videoId: "dQw4w9WgXcQ",
    bgClass: "bg-gradient-to-br from-[hsl(280_55%_55%)] via-primary to-primary-light",
    accent: "radial-gradient(circle at 75% 25%, rgba(255,255,255,0.35) 0px, transparent 40%), radial-gradient(circle at 20% 85%, hsl(340_75%_85%/0.5) 0px, transparent 45%)",
  },
  {
    key: "mitra",
    videoId: "dQw4w9WgXcQ",
    bgClass: "bg-gradient-to-br from-[hsl(28_75%_60%)] via-primary-light to-primary",
    accent: "radial-gradient(circle at 30% 75%, rgba(255,255,255,0.4) 0px, transparent 42%), radial-gradient(circle at 80% 25%, hsl(43_70%_75%/0.55) 0px, transparent 45%)",
  },
] as const;

const VideoTestimonialsSection = () => {
  const t = useTranslations("videos");
  const shelfRef = useRef<HTMLDivElement | null>(null);
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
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
    const next = Math.min(STORY_KEYS.length - 1, Math.max(0, activeIndex + dir));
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
    <>
      <section id="video-stories" className="py-10 lg:py-14 bg-muted/30">
        <div className="container">
          <div className="text-center mb-10 lg:mb-12">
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
        </div>

        <div className="relative">
          <div
            ref={shelfRef}
            className="snap-shelf no-scrollbar [justify-content:safe_center]"
            role="region"
            aria-roledescription="carousel"
            aria-label={t("carouselAria")}
            tabIndex={0}
            onKeyDown={onShelfKeyDown}
          >
            {STORY_KEYS.map((story) => {
              const title = t(`items.${story.key}.title`);
              const couple = t(`items.${story.key}.couple`);
              const city = t(`items.${story.key}.city`);
              const tag = t(`items.${story.key}.tag`);
              return (
                <button
                  key={story.key}
                  type="button"
                  data-tile
                  onClick={() => setActiveVideo(story.videoId)}
                  aria-label={t("playStoryAria", { title })}
                  className="group cursor-pointer w-[80vw] max-w-[320px] sm:w-[320px] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-2xl"
                >
                  <div className="relative rounded-2xl overflow-hidden shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1">
                    <div
                      className={`aspect-video relative ${story.bgClass} group-hover:scale-[1.02] transition-transform duration-500`}
                      role="img"
                      aria-label={title}
                    >
                      <div
                        className="absolute inset-0 mix-blend-overlay"
                        style={{ backgroundImage: story.accent }}
                        aria-hidden="true"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-foreground/65 via-foreground/15 to-transparent" />

                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-14 h-14 rounded-full bg-white/95 flex items-center justify-center shadow-card group-hover:scale-110 transition-all duration-300">
                          <Play className="w-6 h-6 text-primary ml-0.5" fill="currentColor" aria-hidden="true" />
                        </div>
                      </div>

                      <span className="absolute top-3 left-3 font-body text-[11px] font-semibold px-2.5 py-1 rounded-pill bg-white/95 text-primary shadow-sm">
                        {tag}
                      </span>

                      <p className="absolute bottom-3 left-4 right-16 font-display text-sm font-semibold text-white drop-shadow-sm leading-snug line-clamp-2">
                        {couple}
                      </p>
                    </div>

                    <div className="bg-card p-4">
                      <h3 className="font-display text-sm font-bold text-foreground leading-snug mb-1.5 line-clamp-2 min-h-[2.5rem]">
                        {title}
                      </h3>
                      <p className="font-body text-xs text-muted-foreground">
                        {couple} • {city}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="container mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => scrollByTile(-1)}
              aria-label={t("prevAria")}
              disabled={activeIndex === 0}
              className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-card border border-border text-foreground hover:bg-primary-pale focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-2" role="tablist" aria-label="Choose testimonial">
              {STORY_KEYS.map((story, i) => (
                <button
                  key={story.key}
                  type="button"
                  role="tab"
                  onClick={() => scrollToIndex(i)}
                  aria-label={`Show testimonial ${i + 1} of ${STORY_KEYS.length}`}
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
              aria-label={t("nextAria")}
              disabled={activeIndex === STORY_KEYS.length - 1}
              className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-card border border-border text-foreground hover:bg-primary-pale focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {activeVideo && (
        <div
          className="fixed inset-0 z-50 bg-foreground/80 flex items-center justify-center p-4"
          onClick={() => setActiveVideo(null)}
          role="dialog"
          aria-modal="true"
          aria-label={t("patientStory")}
        >
          <div
            className="relative w-full max-w-4xl aspect-video rounded-2xl overflow-hidden shadow-card"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1&rel=0`}
              title={t("patientStory")}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
            <button
              onClick={() => setActiveVideo(null)}
              aria-label={t("closeAria")}
              className="absolute top-3 right-3 w-11 h-11 rounded-full bg-card/90 flex items-center justify-center text-foreground hover:bg-card transition-colors"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default VideoTestimonialsSection;
