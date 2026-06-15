"use client";

import { type RefObject, useEffect, useState } from "react";

type ScrollDotsProps = {
  /** Ref to the horizontal-scroll container (the `<ul>` typically). */
  containerRef: RefObject<HTMLElement | null>;
  /** Total number of items in the scroller. */
  count: number;
  /**
   * Hide breakpoint — at this Tailwind breakpoint and above, dots are hidden
   * because the layout switches to a grid. Defaults to "lg" (1024px).
   */
  hideAt?: "sm" | "md" | "lg" | "xl";
  /**
   * CSS selector used to find each scroll item inside the container. Defaults
   * to direct children (`:scope > *`).
   */
  itemSelector?: string;
  /** Extra classes for the wrapper. */
  className?: string;
  /** Accessible label for screen readers, e.g. "Doctor cards". */
  label?: string;
};

const HIDE_AT_CLASS: Record<NonNullable<ScrollDotsProps["hideAt"]>, string> = {
  sm: "sm:hidden",
  md: "md:hidden",
  lg: "lg:hidden",
  xl: "xl:hidden",
};

/**
 * Pagination dots for a horizontal snap-scroll container.
 * Hidden at the grid breakpoint (`lg` by default). Active dot widens to a
 * brand-pink pill so the user can see exactly which card is centered.
 */
export function ScrollDots({
  containerRef,
  count,
  hideAt = "lg",
  itemSelector = ":scope > *",
  className = "",
  label = "Scroll items",
}: Readonly<ScrollDotsProps>) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof IntersectionObserver === "undefined") return;

    const items = Array.from(
      container.querySelectorAll<HTMLElement>(itemSelector),
    );
    if (items.length === 0) return;

    // Track the most-visible item. We re-evaluate on every intersection
    // change rather than picking the first crossed threshold so that the
    // "active" dot stays accurate even mid-swipe.
    const ratios = new Map<HTMLElement, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target as HTMLElement, entry.intersectionRatio);
        }
        let best = 0;
        let bestRatio = -1;
        items.forEach((item, idx) => {
          const r = ratios.get(item) ?? 0;
          if (r > bestRatio) {
            bestRatio = r;
            best = idx;
          }
        });
        setActive(best);
      },
      { root: container, threshold: [0.25, 0.5, 0.75, 1] },
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [containerRef, count, itemSelector]);

  const scrollToIndex = (idx: number) => {
    const container = containerRef.current;
    if (!container) return;
    const items = container.querySelectorAll<HTMLElement>(itemSelector);
    const target = items[idx];
    if (!target) return;
    container.scrollTo({
      left: target.offsetLeft - container.offsetLeft,
      behavior: "smooth",
    });
  };

  if (count <= 1) return null;

  return (
    <div
      role="tablist"
      aria-label={label}
      className={`flex justify-center items-center gap-1.5 mt-4 ${HIDE_AT_CLASS[hideAt]} ${className}`}
    >
      {Array.from({ length: count }).map((_, i) => {
        const isActive = i === active;
        return (
          <button
            key={`dot-${i.toString()}`}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-label={`Go to item ${(i + 1).toString()} of ${count.toString()}`}
            onClick={() => scrollToIndex(i)}
            className={`h-1.5 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink/40 focus-visible:ring-offset-2 ${
              isActive
                ? "w-6 bg-brand-pink"
                : "w-1.5 bg-foreground/20 hover:bg-foreground/40"
            }`}
          />
        );
      })}
    </div>
  );
}

export default ScrollDots;
