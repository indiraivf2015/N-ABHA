"use client";

import { memo } from "react";
import dynamic from "next/dynamic";
import { Phone, MapPin, Clock, ArrowRight, ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { clinic } from "@/config/clinic";
import { INDIA_STATE_PATHS } from "@/data/indiaMap";

// ── Centre location card ──────────────────────────────────────────────────
// Real interactive map (Leaflet + Carto Positron tiles — free, no API key,
// monochrome / minimal aesthetic) with a single custom pin. Leaflet touches
// `window` at import time, so we load the component only on the client.

const CentreLeafletMap = dynamic(() => import("./CentreLeafletMap"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 bg-muted animate-pulse" aria-hidden="true" />
  ),
});

const buildGoogleMapsUrl = (lat: number, lon: number): string =>
  `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`;

const CentreLocationCard = memo(function CentreLocationCard({
  centre,
  openInMapsLabel,
}: {
  centre: (typeof clinic.centres)[number];
  openInMapsLabel: string;
}) {
  const googleUrl = buildGoogleMapsUrl(centre.latitude, centre.longitude);

  return (
    <div className="relative aspect-[16/9] overflow-hidden bg-muted">
      <CentreLeafletMap
        latitude={centre.latitude}
        longitude={centre.longitude}
        centreName={centre.name}
      />

      {/* Single floating "Open in maps" action — the only overlay on the
          map. Keeps the surface clean while preserving the affordance to
          jump to a full-screen Google Maps. */}
      <a
        href={googleUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute top-3 right-3 z-[1000] inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 bg-white/95 hover:bg-white text-foreground shadow-sm transition-colors"
        aria-label={`${openInMapsLabel}: ${centre.name}`}
      >
        <MapPin className="w-3 h-3" strokeWidth={2} aria-hidden="true" />
        <span className="font-body text-[10px] uppercase tracking-[0.16em] font-semibold">
          {openInMapsLabel}
        </span>
        <ArrowUpRight className="w-3 h-3" strokeWidth={2} aria-hidden="true" />
      </a>
    </div>
  );
});

// ── India reach map ────────────────────────────────────────────────────────
// Real high-fidelity India outline (all 36 states + UTs, ~12 000 vertices)
// sourced from @svg-maps/india (CC-BY-4.0) — see src/data/indiaMap.ts.
// The source SVG uses viewBox "0 0 612 696" with an equirectangular-ish
// projection where India fills the bounds:
//   lon 68.05°E → x≈10, lon 97.40°E → x≈602
//   lat 37.10°N → y≈10, lat  6.75°N → y≈686
// We render the country into our own 600 × 500 viewBox via a transform
// group, then project lat/lon → our viewBox using the composed mapping.

const SRC_VB = { w: 612, h: 696 };
const SRC_LON_MIN = 68.05;
const SRC_LON_MAX = 97.4;
const SRC_LAT_MAX = 37.1;
const SRC_LAT_MIN = 6.75;
const SRC_X_MARGIN = 10;
const SRC_Y_MARGIN = 10;
const projSrcX = (lon: number) =>
  SRC_X_MARGIN +
  ((lon - SRC_LON_MIN) / (SRC_LON_MAX - SRC_LON_MIN)) * (SRC_VB.w - 2 * SRC_X_MARGIN);
const projSrcY = (lat: number) =>
  SRC_Y_MARGIN +
  ((SRC_LAT_MAX - lat) / (SRC_LAT_MAX - SRC_LAT_MIN)) * (SRC_VB.h - 2 * SRC_Y_MARGIN);

// Layout: India is right-aligned inside the 600 × 500 viewBox so the
// left ~36 % stays clear for the headline and the "20+ cities" stat.
//   • map zone:  x ≈ 220 – 580   (width 360, ≈ 60 % of viewBox)
//   • text zone: x ≈ 0  – 215    (width 220, ≈ 36 % of viewBox)
const MAP_BOX_W = 360;
const MAP_BOX_H = 410;
const FIT_SCALE_W = MAP_BOX_W / SRC_VB.w;          // ≈ 0.588
const FIT_SCALE_H = MAP_BOX_H / SRC_VB.h;          // ≈ 0.589
const FIT_SCALE = Math.min(FIT_SCALE_W, FIT_SCALE_H);
const FIT_WIDTH = SRC_VB.w * FIT_SCALE;            // ≈ 360
const FIT_HEIGHT = SRC_VB.h * FIT_SCALE;           // ≈ 409
const FIT_TX = 600 - FIT_WIDTH - 20;               // 20 px right padding
const FIT_TY = (500 - FIT_HEIGHT) / 2;             // vertically centred
const INDIA_TRANSFORM = `translate(${FIT_TX.toFixed(2)}, ${FIT_TY.toFixed(2)}) scale(${FIT_SCALE.toFixed(4)})`;

const projX = (lon: number) => FIT_TX + projSrcX(lon) * FIT_SCALE;
const projY = (lat: number) => FIT_TY + projSrcY(lat) * FIT_SCALE;

// Kolkata hub — derived from real lat/lon via the same projection
const KOLKATA = { x: projX(88.36), y: projY(22.57) };

// Cities ABHA's patients come from, each via real lat/lon
const CITY_LATLON: { name: string; lon: number; lat: number; delay: number }[] = [
  { name: "Srinagar",    lon: 74.79, lat: 34.08, delay: 0 },
  { name: "Delhi",       lon: 77.21, lat: 28.61, delay: 0.4 },
  { name: "Jaipur",      lon: 75.79, lat: 26.91, delay: 0.8 },
  { name: "Ahmedabad",   lon: 72.57, lat: 23.02, delay: 1.2 },
  { name: "Mumbai",      lon: 72.87, lat: 19.07, delay: 1.6 },
  { name: "Pune",        lon: 73.85, lat: 18.52, delay: 2 },
  { name: "Hyderabad",   lon: 78.48, lat: 17.38, delay: 2.4 },
  { name: "Bangalore",   lon: 77.59, lat: 12.97, delay: 2.8 },
  { name: "Chennai",     lon: 80.27, lat: 13.08, delay: 3.2 },
  { name: "Kochi",       lon: 76.27, lat: 9.93,  delay: 3.6 },
  { name: "Bhubaneswar", lon: 85.83, lat: 20.27, delay: 4 },
  { name: "Patna",       lon: 85.13, lat: 25.59, delay: 4.4 },
  { name: "Lucknow",     lon: 80.95, lat: 26.85, delay: 4.8 },
  { name: "Guwahati",    lon: 91.74, lat: 26.14, delay: 5.2 },
  { name: "Dhaka",       lon: 90.41, lat: 23.81, delay: 5.6 },
];

const REACH_CITIES = CITY_LATLON.map((c) => ({
  name: c.name,
  x: projX(c.lon),
  y: projY(c.lat),
  delay: c.delay,
}));

// Quadratic Bezier arc between two points — bows outward (perpendicular)
// so multiple arcs from the same origin don't overlap.
const buildArc = (
  from: { x: number; y: number },
  to: { x: number; y: number }
): string => {
  const mx = (from.x + to.x) / 2;
  const my = (from.y + to.y) / 2;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const dist = Math.hypot(dx, dy) || 1;
  // Subtle bow so multiple arcs from the same hub don't overlap perfectly
  const bow = dist * 0.08;
  const px = -dy / dist;
  const py = dx / dist;
  const cx = mx + px * bow;
  const cy = my + py * bow;
  return `M ${from.x} ${from.y} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${to.x} ${to.y}`;
};

// Dot tile size — pattern repeats every 10 px horizontally and 18 px
// vertically, with three dots inside producing a clean hexagonal stagger.
// One <pattern> + one <rect> renders the entire halftone silhouette
// natively in the browser, instead of mounting ~4 700 React-managed
// <circle> elements (which makes the page lag on every parent rerender).
const DOT_TILE_W = 10;
const DOT_TILE_H = 18;
const DOT_RADIUS = 2.3;

// Memoised so the entire India SVG tree (clipPath, pattern, 15 arcs,
// 15 city dots, hub, gradients) only ever renders once for the lifetime
// of the page — re-renders of OurCentres or its siblings won't touch it.
const CentreReachMap = memo(function CentreReachMap({
  headline,
  countLabel,
  countNumber,
  countSuffix,
  hubLabel,
}: {
  headline: string;
  countLabel: string;
  countNumber: string;
  countSuffix: string;
  hubLabel: string;
}) {
  return (
  <div
    className="relative w-full overflow-hidden rounded-2xl"
    style={{
      background: "linear-gradient(135deg, #0E2958 0%, #11377A 60%, #0E2958 100%)",
    }}
  >
    <div className="aspect-[6/5] lg:aspect-[12/5] w-full relative">
      <svg
        viewBox="0 0 600 500"
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
      >
        <defs>
          {/* clipPath in raw source coords (612 × 696). No transform inside —
              transforms inside <clipPath> are flaky in Safari/older WebKit. */}
          <clipPath id="india-clip" clipPathUnits="userSpaceOnUse">
            {INDIA_STATE_PATHS.map((d) => (
              <path key={d.slice(0, 32)} d={d} />
            ))}
          </clipPath>
          {/* Hex-staggered dot pattern. The browser tessellates this single
              tile across the rect below — that's why we get a halftone
              silhouette with effectively zero DOM cost. */}
          <pattern
            id="india-dot-pattern"
            width={DOT_TILE_W}
            height={DOT_TILE_H}
            patternUnits="userSpaceOnUse"
          >
            <circle cx={DOT_TILE_W / 2} cy={DOT_TILE_H / 4} r={DOT_RADIUS} fill="#FFA0C9" opacity="0.82" />
            <circle cx={0} cy={(DOT_TILE_H * 3) / 4} r={DOT_RADIUS} fill="#FFA0C9" opacity="0.82" />
            <circle cx={DOT_TILE_W} cy={(DOT_TILE_H * 3) / 4} r={DOT_RADIUS} fill="#FFA0C9" opacity="0.82" />
          </pattern>
          <radialGradient id="hub-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor="#ffffff" stopOpacity="0.45" />
            <stop offset="50%"  stopColor="#ffffff" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="arc-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"   stopColor="#ffffff" stopOpacity="0" />
            <stop offset="50%"  stopColor="#ffffff" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.55" />
          </linearGradient>
        </defs>

        {/* Dotted India silhouette — a single pattern-filled rect, clipped
            to the country outline and then transformed into our viewBox.
            (Was ~4 700 individual <circle> elements; the perf delta is
            roughly two orders of magnitude on layout + paint cost.) */}
        <g transform={INDIA_TRANSFORM}>
          <rect
            x={0}
            y={0}
            width={SRC_VB.w}
            height={SRC_VB.h}
            fill="url(#india-dot-pattern)"
            clipPath="url(#india-clip)"
          />
        </g>

        {/* Soft halo behind Kolkata */}
        <circle
          cx={KOLKATA.x}
          cy={KOLKATA.y}
          r={60}
          fill="url(#hub-glow)"
        />

        {/* Animated arcs Kolkata → each city */}
        {REACH_CITIES.map((city) => (
          <path
            key={`arc-${city.name}`}
            d={buildArc(KOLKATA, city)}
            stroke="url(#arc-grad)"
            strokeWidth={1.2}
            strokeLinecap="round"
            fill="none"
            className="animate-centre-arc-draw"
            style={{
              strokeDasharray: 600,
              animationDelay: `${city.delay}s`,
            }}
          />
        ))}

        {/* Destination city dots */}
        {REACH_CITIES.map((city) => (
          <g key={`city-${city.name}`}>
            <circle
              cx={city.x}
              cy={city.y}
              r={5}
              fill="#FF6BA8"
              opacity={0.25}
              className="animate-centre-city-pulse"
              style={{ animationDelay: `${city.delay * 0.6}s` }}
            />
            <circle
              cx={city.x}
              cy={city.y}
              r={2.6}
              fill="#ffffff"
              opacity={0.92}
            />
          </g>
        ))}

        {/* Kolkata hub — pulsing rings + bright dot */}
        <circle
          cx={KOLKATA.x}
          cy={KOLKATA.y}
          r={7}
          fill="none"
          stroke="#ffffff"
          strokeWidth={1.5}
          opacity={0.6}
          className="animate-centre-hub-pulse"
        />
        <circle
          cx={KOLKATA.x}
          cy={KOLKATA.y}
          r={7}
          fill="none"
          stroke="#ffffff"
          strokeWidth={1.5}
          opacity={0.6}
          className="animate-centre-hub-pulse"
          style={{ animationDelay: "1.2s" }}
        />
        <circle cx={KOLKATA.x} cy={KOLKATA.y} r={9} fill="#ffffff" />
        <circle cx={KOLKATA.x} cy={KOLKATA.y} r={3.5} fill="#0E2958" />
      </svg>

      {/* Kolkata label */}
      <div
        className="absolute pointer-events-none"
        style={{
          left: `${(KOLKATA.x / 600) * 100}%`,
          top: `${(KOLKATA.y / 500) * 100}%`,
          transform: "translate(12px, -50%)",
        }}
      >
        <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 bg-white/10 backdrop-blur-sm border border-white/15">
          <span className="font-body text-[10px] uppercase tracking-[0.18em] font-semibold text-white/90">
            {hubLabel}
          </span>
        </span>
      </div>

      {/* Headline overlay (top-left, kept inside the clear left zone so it
          never overlaps the India silhouette which now sits right-aligned). */}
      <div className="absolute top-6 left-6 lg:top-10 lg:left-10 max-w-[38%] sm:max-w-[36%] lg:max-w-[34%]">
        <h3 className="font-display text-[18px] sm:text-[22px] lg:text-[26px] leading-[1.15] tracking-[-0.01em] font-semibold text-white">
          {headline}
        </h3>
      </div>

      {/* Big number overlay (bottom-left, under the headline — also inside
          the clear left zone so it doesn't fight the map for space). */}
      <div className="absolute bottom-6 left-6 lg:bottom-10 lg:left-10 text-left">
        <p className="font-body text-[10px] sm:text-[11px] uppercase tracking-[0.22em] font-semibold text-white/60 mb-1">
          {countLabel}
        </p>
        <p className="flex items-baseline justify-start gap-1">
          <span className="font-display text-[44px] sm:text-[56px] lg:text-[72px] leading-none font-bold text-white tabular-nums">
            {countNumber}
          </span>
          <span className="font-display text-[20px] sm:text-[24px] lg:text-[30px] leading-none font-bold text-white/70">
            +
          </span>
        </p>
        <p className="font-body text-[12px] sm:text-[13px] text-white/70 mt-1">
          {countSuffix}
        </p>
      </div>
    </div>
  </div>
  );
});

const OurCentres = () => {
  const t = useTranslations("ourCentres");

  return (
    <section id="centres" className="bg-background">
      <div className="container py-16 lg:py-24">
        <div className="mb-12 max-w-3xl">
          <p className="font-body text-[11px] uppercase tracking-[0.22em] text-brand-pink mb-4 font-semibold">
            {t("eyebrow")}
          </p>
          <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[44px] leading-[1.08] tracking-tight font-semibold text-foreground">
            {t("title")}
          </h2>
        </div>

        {/* Animated India-reach map — patients come from across the country */}
        <div className="mb-12 lg:mb-16">
          <CentreReachMap
            headline={t("mapHeadline")}
            countLabel={t("mapCountLabel")}
            countNumber={t("mapCountNumber")}
            countSuffix={t("mapCountSuffix")}
            hubLabel={t("mapHubLabel")}
          />
        </div>

        <ul className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {clinic.centres.map((centre, idx) => (
            <li
              key={centre.slug}
              className="bg-card border border-border overflow-hidden rounded-2xl"
            >
              {/* Interactive map header — sibling of the link (the map
                  itself contains an external <a> to Google Maps, so it
                  must not be nested inside another anchor). */}
              <CentreLocationCard
                centre={centre}
                openInMapsLabel={t("openInMaps")}
              />

              {/* Text body — this part is the link to the detail page. */}
              <Link
                href={`/centres/${centre.slug}` as never}
                className="block group hover:bg-muted/30 transition-colors"
              >
                <div className="p-7 lg:p-8">
                  <div className="flex items-baseline justify-between gap-4 mb-1">
                    <h3 className="font-display text-[22px] lg:text-[26px] font-semibold text-foreground tracking-tight">
                      {centre.name}
                    </h3>
                    <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                      {String(idx + 1).padStart(2, "0")} / {String(clinic.centres.length).padStart(2, "0")}
                    </span>
                  </div>
                  <ul className="mt-5 space-y-3.5">
                    <li className="flex items-start gap-3">
                      <MapPin
                        className="w-4 h-4 mt-1 text-muted-foreground flex-shrink-0"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <span className="font-body text-[14px] text-foreground/80 leading-snug">
                        {centre.streetAddress}, {centre.city} {centre.postalCode}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Clock
                        className="w-4 h-4 mt-1 text-muted-foreground flex-shrink-0"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <span className="font-body text-[14px] text-foreground/80 leading-snug">
                        {t("hours")}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Phone
                        className="w-4 h-4 mt-1 text-muted-foreground flex-shrink-0"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <span className="font-mono text-[14px] text-foreground/80 tabular-nums">
                        {clinic.phones.primary}
                      </span>
                    </li>
                  </ul>
                  <div className="border-t border-border mt-7 pt-5 flex justify-end">
                    <span className="inline-flex items-center gap-1.5 font-body text-[12px] uppercase tracking-[0.12em] font-semibold text-primary group-hover:text-brand-pink transition-colors">
                      {t("viewCentre")}
                      <ArrowRight className="w-3 h-3" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default OurCentres;
