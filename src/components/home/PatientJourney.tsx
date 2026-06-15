"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import {
  Stethoscope,
  Microscope,
  ClipboardCheck,
  Syringe,
  FlaskRound,
  Baby,
  Heart,
  Sparkles,
  Check,
  type LucideIcon,
} from "lucide-react";

type StepKey =
  | "consultation"
  | "investigations"
  | "plan"
  | "treatment"
  | "transfer"
  | "followUp";

type Node = {
  key: StepKey;
  /** Lucide icon shown in the orb (clean, scales well at every size) */
  icon: LucideIcon;
  /** Real illustrated asset — shown in the right card's hero block. */
  image: string;
  /** Short alt text for the image */
  imageAlt: string;
  /** Percent across the SVG viewBox (0–100) */
  x: number;
  /** Percent down the SVG viewBox (0–100) */
  y: number;
  /** Per-step accent color (used on the orb halo, icon, number, etc.) */
  accent: string;
  /** Deeper version of the accent — used for borders, badges, text. */
  accentDeep: string;
};

// Compact landscape serpentine so the whole flow fits in one screen.
// Reads top-row → right curve → bottom-row (left).
const NODES: Node[] = [
  // Consultation — calming teal (first conversation, trust)
  { key: "consultation",   icon: Stethoscope,    image: "/journey/journey-01-consultation.png",  imageAlt: "Doctor consulting with a couple",          x:  9, y: 24, accent: "#14B8A6", accentDeep: "#0E7B72" },
  // Investigations — analytical violet (science)
  { key: "investigations", icon: Microscope,     image: "/journey/journey-02-investigations.png", imageAlt: "Microscope, hormone report and ultrasound", x: 33, y: 24, accent: "#8B5CF6", accentDeep: "#6D28D9" },
  // Plan — optimistic amber (clarity, decisions)
  { key: "plan",           icon: ClipboardCheck, image: "/journey/journey-03-plan.png",           imageAlt: "Treatment plan clipboard and calendar",     x: 57, y: 24, accent: "#F59E0B", accentDeep: "#B45309" },
  // Treatment — brand pink (this IS Abha) — sits on the right curve
  { key: "treatment",      icon: Syringe,        image: "/journey/journey-04-stimulation.png",    imageAlt: "Syringe and maturing ovarian follicles",    x: 88, y: 50, accent: "#E0156F", accentDeep: "#B91059" },
  // Transfer / fertilisation — warm rose (sperm meets egg)
  { key: "transfer",       icon: FlaskRound,     image: "/journey/journey-05-transfer.png",       imageAlt: "Sperm fertilising egg with embryo",         x: 50, y: 76, accent: "#F43F5E", accentDeep: "#BE123C" },
  // Follow-up — gold (a baby is born — precious!)
  { key: "followUp",       icon: Baby,           image: "/journey/journey-06-followup.png",       imageAlt: "Positive pregnancy test with mother",       x:  9, y: 76, accent: "#F59E0B", accentDeep: "#92400E" },
];

/** ms for the sperm to travel from one node to the next */
const TRAVEL_MS = 2400;
/** ms the sperm waits at each node (and the orb stays highlighted) */
const PAUSE_MS = 1600;
/** Extra hold at the final orb so the baby-celebration can breathe */
const FINAL_CELEBRATE_MS = 1600;
/** Fade-out time for the old sperm before the new one spawns */
const SPERM_FADE_OUT_MS = 700;

const PINK = "#E0156F";
const PINK_DEEP = "#B91059";
const NAVY = "#0E2958";
/** Subtle body sway around the path (real swim motion comes from the tail).
 *  Reduced + slower for a smoother, more lifelike glide. */
const SWIM_AMPLITUDE = 1.1;
const SWIM_FREQ_HZ = 1.35;

// ── Flagellum (tail) wave parameters ──────────────────────────────────────
const TAIL_FRAMES = 10;
const TAIL_LEN = 80;
const TAIL_WAVELENGTH = 38;
const TAIL_BASE_X = -32;
const TAIL_POINTS = 28;
const TAIL_BASE_W = 3.6;
const TAIL_TIP_W = 0.4;
const TAIL_AMP = 5;

/** Generate a FILLED tapering tail path with a traveling sine wave at a given
 *  phase. Returns a closed shape whose width tapers from TAIL_BASE_W at the
 *  midpiece down to TAIL_TIP_W at the tip — like a real flagellum.
 */
const generateTailFillPath = (phase: number): string => {
  // 1. Build the centreline of the tail (a smooth sine wave).
  const center: Array<{ x: number; y: number }> = [];
  for (let i = 0; i <= TAIL_POINTS; i++) {
    const t = i / TAIL_POINTS;
    const x = TAIL_BASE_X - t * TAIL_LEN;
    const distFromBody = t * TAIL_LEN;
    // amplitude grows toward the tip (anchored at the midpiece joint)
    const ampScale = 0.05 + t * 1;
    const amp = TAIL_AMP * ampScale;
    const y =
      Math.sin((distFromBody / TAIL_WAVELENGTH) * Math.PI * 2 - phase) * amp;
    center.push({ x, y });
  }

  // 2. For each centreline point, push out perpendicular by half the tapered
  //    width to produce two parallel side curves.
  const widthAt = (t: number) => TAIL_BASE_W * (1 - t) + TAIL_TIP_W * t;
  const sideA: Array<{ x: number; y: number }> = [];
  const sideB: Array<{ x: number; y: number }> = [];

  for (let i = 0; i < center.length; i++) {
    const t = i / TAIL_POINTS;
    const halfW = widthAt(t) / 2;

    let dx: number;
    let dy: number;
    if (i === 0) {
      dx = center[1].x - center[0].x;
      dy = center[1].y - center[0].y;
    } else if (i === center.length - 1) {
      dx = center[i].x - center[i - 1].x;
      dy = center[i].y - center[i - 1].y;
    } else {
      dx = center[i + 1].x - center[i - 1].x;
      dy = center[i + 1].y - center[i - 1].y;
    }
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;

    sideA.push({ x: center[i].x + nx * halfW, y: center[i].y + ny * halfW });
    sideB.push({ x: center[i].x - nx * halfW, y: center[i].y - ny * halfW });
  }

  // 3. Build a closed path: down sideA, back along sideB.
  const cmds: string[] = [];
  cmds.push(`M ${sideA[0].x.toFixed(2)} ${sideA[0].y.toFixed(2)}`);
  for (let i = 1; i < sideA.length; i++) {
    cmds.push(`L ${sideA[i].x.toFixed(2)} ${sideA[i].y.toFixed(2)}`);
  }
  for (let i = sideB.length - 1; i >= 0; i--) {
    cmds.push(`L ${sideB[i].x.toFixed(2)} ${sideB[i].y.toFixed(2)}`);
  }
  cmds.push("Z");
  return cmds.join(" ");
};

/** Precomputed tail-shape snapshots that SMIL <animate> interpolates between. */
const TAIL_PATH_VALUES = Array.from(
  { length: TAIL_FRAMES + 1 },
  (_, i) =>
    generateTailFillPath(((i % TAIL_FRAMES) / TAIL_FRAMES) * Math.PI * 2)
).join(";");

const VB_W = 1100;
const VB_H = 480;

/** Build a smooth cubic-Bezier path through all node centers using a
 *  Catmull-Rom spline. This guarantees C1 continuity (tangent direction is
 *  the same coming into and leaving each node) — so there is NO sudden
 *  "U-turn" snap at the apex of the serpentine bend. The cell can swim
 *  through every node on a single, flowing curve.
 */
const buildFlowPath = (vbW: number, vbH: number): string => {
  const pts = NODES.map((n) => ({
    x: (n.x / 100) * vbW,
    y: (n.y / 100) * vbH,
  }));
  const n = pts.length;

  // Tangent at each node = average direction from prev → next neighbour.
  // Endpoint tangents reuse the adjacent segment direction.
  // SPECIAL CASE for node (n-2): force its tangent to match the OUTGOING
  //   direction. This makes the final segment perfectly aligned at both
  //   ends, so the sperm doesn't dip / rotate as it travels from the
  //   second-last node to the last node (the bottom row).
  const tangents = pts.map((_, i) => {
    if (i === 0) {
      return { x: pts[1].x - pts[0].x, y: pts[1].y - pts[0].y };
    }
    if (i === n - 1) {
      return { x: pts[n - 1].x - pts[n - 2].x, y: pts[n - 1].y - pts[n - 2].y };
    }
    if (i === n - 2) {
      // Match the outgoing segment direction — keeps the last leg straight
      return { x: pts[i + 1].x - pts[i].x, y: pts[i + 1].y - pts[i].y };
    }
    return {
      x: (pts[i + 1].x - pts[i - 1].x) * 0.5,
      y: (pts[i + 1].y - pts[i - 1].y) * 0.5,
    };
  });

  // Tension: how far the Bezier control points sit along each tangent.
  // ~0.33 is the canonical Catmull-Rom equivalent; bumped slightly for
  // more sweep through the right-side bend so it reads as a flowing river.
  const TENSION = 0.4;

  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < n - 1; i++) {
    const c1x = pts[i].x + tangents[i].x * TENSION;
    const c1y = pts[i].y + tangents[i].y * TENSION;
    const c2x = pts[i + 1].x - tangents[i + 1].x * TENSION;
    const c2y = pts[i + 1].y - tangents[i + 1].y * TENSION;
    d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${pts[i + 1].x.toFixed(1)} ${pts[i + 1].y.toFixed(1)}`;
  }
  return d;
};

const FLOW_PATH = buildFlowPath(VB_W, VB_H);

type DustParticle = { left: number; top: number; size: number; delay: number; duration: number };

const buildDustParticles = (count: number): DustParticle[] => {
  const arr: DustParticle[] = [];
  for (let i = 0; i < count; i++) {
    arr.push({
      left: (i * 97) % 100,
      top: 30 + ((i * 53) % 50),
      size: 1.5 + ((i * 13) % 4) * 0.5,
      delay: (i * 0.45) % 5,
      duration: 4.5 + ((i * 0.31) % 2.5),
    });
  }
  return arr;
};

/** Flat white background for every orb. Differentiation happens via the
 *  border colour, not by stacked gradients. */
const orbGradient = (
  _isHighlighted: boolean,
  _isDone: boolean,
  _accent: string
): string => "#ffffff";

/** Convert a hex color to an `rgba(...)` string. */
const hexToRgba = (hex: string, alpha: number): string => {
  const h = hex.replace("#", "");
  const r = Number.parseInt(h.slice(0, 2), 16);
  const g = Number.parseInt(h.slice(2, 4), 16);
  const b = Number.parseInt(h.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

type OrbProps = {
  node: Node;
  idx: number;
  isHighlighted: boolean;
  isDone: boolean;
  isFinal: boolean;
  label: string;
  /** Short callout text that floats up from the orb when sperm arrives */
  tip: string;
  /** Bumped every time the journey cycles — used to retrigger the tip animation
   *  even when the user visits the same orb on subsequent cycles. */
  cycle: number;
  onClick: () => void;
};

const FINAL_HEART_COLORS = ["#E0156F", "#F43F5E", "#F59E0B", "#8B5CF6", "#14B8A6"];

/** A soft "callout pill" that rises above an orb when the sperm arrives. */
const RisingTip = ({
  text,
  accent,
  accentDeep,
  orbSize,
}: {
  text: string;
  accent: string;
  accentDeep: string;
  orbSize: number;
}) => (
  <div
    className="absolute pointer-events-none animate-journey-tip-rise"
    style={{
      left: "50%",
      top: -orbSize * 0.35,
      zIndex: 7,
      whiteSpace: "nowrap",
    }}
    aria-hidden="true"
  >
    <div
      className="flex items-center gap-1.5 rounded-full px-3 py-1.5 backdrop-blur-sm"
      style={{
        background: "rgba(255, 255, 255, 0.96)",
        border: `1px solid ${hexToRgba(accent, 0.35)}`,
        boxShadow: `0 10px 24px -10px ${hexToRgba(accent, 0.45)}, 0 4px 8px -3px rgba(15, 23, 42, 0.10)`,
      }}
    >
      <span
        className="w-1.5 h-1.5 rounded-full"
        style={{ background: accent, boxShadow: `0 0 6px ${hexToRgba(accent, 0.7)}` }}
        aria-hidden="true"
      />
      <span
        className="font-body text-[11px] font-semibold tracking-[0.02em]"
        style={{ color: accentDeep }}
      >
        {text}
      </span>
    </div>
  </div>
);

/** Tiny rising hearts + sparkle that crowns the final orb when the baby is "born". */
const BabyCelebration = ({ orbSize }: { orbSize: number }) => (
  <div
    className="absolute pointer-events-none"
    style={{
      left: "50%",
      top: -orbSize * 0.2,
      width: 1,
      height: 1,
      zIndex: 6,
    }}
    aria-hidden="true"
  >
    {FINAL_HEART_COLORS.map((color, i) => (
      <Heart
        key={`heart-${color}`}
        className="absolute animate-journey-celebrate"
        style={{
          left: (i - 2) * 14,
          color,
          fill: color,
          width: 14,
          height: 14,
          animationDelay: `${i * 0.18}s`,
          animationIterationCount: "infinite",
          filter: `drop-shadow(0 2px 4px ${hexToRgba(color, 0.35)})`,
        }}
        strokeWidth={0}
        aria-hidden="true"
      />
    ))}
    <Sparkles
      className="absolute animate-journey-celebrate"
      style={{
        left: -8,
        top: -10,
        color: "#FBBF24",
        width: 14,
        height: 14,
        animationDelay: "0.9s",
        animationIterationCount: "infinite",
        filter: "drop-shadow(0 2px 4px rgba(251, 191, 36, 0.45))",
      }}
      strokeWidth={1.8}
      aria-hidden="true"
    />
  </div>
);

/** Light blue "frame" color used by every orb's outer ring — matches the IVF
 *  illustration reference (soft pastel blue). */
const ORB_FRAME = "#DCE7F2";
const ORB_FRAME_DEEP = "#B7CAE0";

/** All the "active orb" overlays bundled together so the Orb component itself
 *  stays simple. Renders the dashed annotation ring, the two pulsing halos,
 *  the rising tip pill, and the baby celebration (when final). */
const ActiveOrbOrnaments = ({
  node,
  outerSize,
  tip,
  cycle,
  isFinal,
}: {
  node: Node;
  outerSize: number;
  tip: string;
  cycle: number;
  isFinal: boolean;
}) => {
  return (
    <>
      {/* ONE calm pulsing ring — soft outline that breathes, no static glow,
          no stacked halos. Reads as a tasteful "you are here" cue. */}
      <span
        className="absolute rounded-full animate-journey-pulse-ring pointer-events-none"
        style={{
          width: outerSize + 14,
          height: outerSize + 14,
          border: `1.5px solid ${hexToRgba(node.accent, 0.4)}`,
          background: "transparent",
        }}
        aria-hidden="true"
      />
      {/* Per-step rising tip pill */}
      <RisingTip
        key={`tip-${node.key}-${cycle}`}
        text={tip}
        accent={node.accent}
        accentDeep={node.accentDeep}
        orbSize={outerSize}
      />
      {/* Baby celebration on the final orb */}
      {isFinal && <BabyCelebration orbSize={outerSize} />}
    </>
  );
};

const Orb = ({ node, idx, isHighlighted, isDone, isFinal, label, tip, cycle, onClick }: OrbProps) => {
  const Icon = node.icon;
  // Compact orbs so the whole serpentine fits in one screen.
  const outerSize = isHighlighted ? 92 : 76;
  const innerSize = outerSize - 16;
  const iconSize = isHighlighted ? 30 : 24;

  // Icon colour: ABHA navy by default, accent only when this step is
  // currently in focus. Done steps use the accent at a softer tone.
  let iconColor: string;
  if (isHighlighted) iconColor = node.accentDeep;
  else if (isDone) iconColor = hexToRgba(node.accentDeep, 0.65);
  else iconColor = "rgba(14, 41, 88, 0.42)";

  // Flat white orb. Differentiation comes from a SINGLE crisp border colour.
  const frameBg = "#ffffff";
  let frameBorder: string;
  if (isHighlighted) frameBorder = `2px solid ${node.accent}`;
  else if (isDone) frameBorder = `1.5px solid ${hexToRgba(node.accent, 0.55)}`;
  else frameBorder = "1px solid rgba(15, 23, 42, 0.1)";

  // One soft shadow under every orb — same shape, slightly lifted for active.
  const idleShadow = "0 8px 18px -10px rgba(15, 23, 42, 0.12)";
  const activeShadow = `0 14px 28px -14px ${hexToRgba(node.accent, 0.3)}, 0 4px 10px -6px rgba(15, 23, 42, 0.1)`;

  // Minimal number badge — small white circle with a number, or a small
  // accent-tinted dot with a check / number when this step is done/active.
  let badgeBg: string;
  if (isHighlighted) badgeBg = node.accent;
  else if (isDone) badgeBg = hexToRgba(node.accent, 0.18);
  else badgeBg = "#ffffff";

  let badgeColor: string;
  if (isHighlighted) badgeColor = "#ffffff";
  else if (isDone) badgeColor = node.accentDeep;
  else badgeColor = "rgba(14, 41, 88, 0.55)";

  const badgeBorder = isHighlighted ? "none" : "1px solid rgba(15, 23, 42, 0.1)";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Jump to step ${idx + 1}: ${label}`}
      aria-current={isHighlighted ? "step" : undefined}
      className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-pink/40 rounded-full"
      style={{
        left: `${node.x}%`,
        top: `${node.y}%`,
      }}
    >
      <div className="relative flex items-center justify-center">
        {/* All active-state overlays bundled into one helper */}
        {isHighlighted && (
          <ActiveOrbOrnaments
            node={node}
            outerSize={outerSize}
            tip={tip}
            cycle={cycle}
            isFinal={isFinal}
          />
        )}

        {/* OUTER FRAME — soft blue ring (mirrors the reference illustration) */}
        <span
          key={`orb-${node.key}-${isHighlighted ? "on" : "off"}`}
          className={`relative flex items-center justify-center rounded-full transition-all duration-500 ${isHighlighted ? "animate-orb-arrive-bounce" : ""}`}
          style={{
            width: outerSize,
            height: outerSize,
            background: frameBg,
            boxShadow: isHighlighted ? activeShadow : idleShadow,
            border: frameBorder,
          }}
        >
          {/* INNER DISC — flat white, just enough offset to read as a frame */}
          <span
            className="relative flex items-center justify-center rounded-full"
            style={{
              width: innerSize,
              height: innerSize,
              background: "#ffffff",
            }}
          >
            <Icon
              className={isHighlighted ? "animate-orb-icon-pulse" : ""}
              style={{
                width: iconSize,
                height: iconSize,
                color: iconColor,
              }}
              strokeWidth={isHighlighted ? 1.8 : 1.6}
              aria-hidden="true"
            />
          </span>

          {/* MINIMAL NUMBER BADGE — small chip, no shadow, no gradient */}
          <span
            className="absolute -top-0.5 -right-0.5 flex items-center justify-center rounded-full font-mono font-semibold tabular-nums"
            style={{
              width: 20,
              height: 20,
              fontSize: 10,
              background: badgeBg,
              color: badgeColor,
              border: badgeBorder,
            }}
            aria-hidden="true"
          >
            {isDone && !isHighlighted ? (
              <Check className="w-2.5 h-2.5" strokeWidth={3} />
            ) : (
              idx + 1
            )}
          </span>
        </span>
      </div>

      {/* Title under the orb */}
      <span
        className="font-body text-[10.5px] lg:text-[11px] uppercase tracking-[0.10em] font-semibold text-center max-w-[120px] mt-3 transition-colors leading-tight"
        style={{
          color: isHighlighted ? NAVY : "rgba(14, 41, 88, 0.55)",
        }}
      >
        {label}
      </span>
    </button>
  );
};

/** A swimming sperm cell — 3D-shaded, realistic. Soft cool-grey body
 *  gradients give depth, a bright acrosome cap and specular highlight sell
 *  the spherical head, the midpiece reads as a real cylinder, and the
 *  filled tail has a luminous centreline. Smooth glide motion. */
const SPERM_OUTLINE = "#334155"; // slate-700, softer than pure black for 3D feel
const SPERM_STROKE_W = 0.9;

const HEAD_PATH =
  // Sperm-shaped head: gently CURVED front (slight rounded acrosome tip)
  // flowing back into a wider rounded body and tapering smoothly into the
  // midpiece. The control points just after the tip (3.5 -4, -1 -8) keep
  // the tangent mostly vertical, giving a gentle rounded curve at the
  // front — not a sharp spike.
  //   • Tip at x = +4 — soft curved front, not a point
  //   • Max body width (±12) around x ≈ -13 (broadest part of the cell)
  //   • Tapers to ±3.6 at x = -23 where the midpiece joins
  "M 4 0 " +
  "C 3.5 -4, -1 -8, -7 -11 " +
  "C -13 -12, -19 -10, -23 -3.6 " +
  "C -23 -1, -23 1, -23 3.6 " +
  "C -19 10, -13 12, -7 11 " +
  "C -1 8, 3.5 4, 4 0 " +
  "Z";

const MIDPIECE_PATH =
  // bottle/cone — wider at the head joint, narrower at the tail joint
  "M -23 -3.6 " +
  "C -27 -3.5, -30 -2.6, -32 -1.85 " +
  "L -32 1.85 " +
  "C -30 2.6, -27 3.5, -23 3.6 " +
  "Z";

const Sperm = () => (
  <svg
    viewBox="-130 -28 134 56"
    width="126"
    height="52"
    style={{ overflow: "visible" }}
    aria-hidden="true"
  >
    <defs>
      {/* HEAD: pearl gradient — bright top-left highlight, soft cool shadow
          on the bottom-right. This is what gives the 3D sphere illusion. */}
      <radialGradient id="head-3d" cx="32%" cy="26%" r="85%">
        <stop offset="0%"   stopColor="#ffffff" />
        <stop offset="35%"  stopColor="#f6f8fb" />
        <stop offset="75%"  stopColor="#d6dde7" />
        <stop offset="100%" stopColor="#aab4c2" />
      </radialGradient>

      {/* Acrosome dome — soft radial wash so the front of the head reads
          slightly brighter than the back, no hard edge. */}
      <radialGradient id="acrosome-grad" cx="50%" cy="50%" r="50%">
        <stop offset="0%"   stopColor="#ffffff" stopOpacity="0.55" />
        <stop offset="70%"  stopColor="#ffffff" stopOpacity="0.15" />
        <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
      </radialGradient>

      {/* MIDPIECE: top-lit cylinder — bright top, dark bottom */}
      <linearGradient id="midpiece-3d" x1="50%" y1="0%" x2="50%" y2="100%">
        <stop offset="0%"   stopColor="#ffffff" />
        <stop offset="45%"  stopColor="#eef2f7" />
        <stop offset="100%" stopColor="#a8b2c1" />
      </linearGradient>

      {/* TAIL: tube shading — bright centreline, soft shadow on the edges */}
      <linearGradient id="tail-3d" x1="50%" y1="0%" x2="50%" y2="100%">
        <stop offset="0%"   stopColor="#ffffff" stopOpacity="0.85" />
        <stop offset="50%"  stopColor="#ffffff" />
        <stop offset="100%" stopColor="#b8c2d1" />
      </linearGradient>

      {/* Soft glow / sub-surface aura behind the body — gives lift */}
      <radialGradient id="body-aura" cx="50%" cy="50%" r="50%">
        <stop offset="0%"   stopColor="#dbe4f0" stopOpacity="0.65" />
        <stop offset="60%"  stopColor="#dbe4f0" stopOpacity="0.15" />
        <stop offset="100%" stopColor="#dbe4f0" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Soft aura halo — subtle, just enough to lift the cell off the bg */}
    <ellipse
      cx="-12"
      cy="0"
      rx="32"
      ry="16"
      fill="url(#body-aura)"
      style={{ filter: "blur(5px)" }}
    />

    {/* Soft ambient shadow underneath the body */}
    <ellipse
      cx="-18"
      cy="14"
      rx="22"
      ry="2.2"
      fill="#0f172a"
      opacity="0.15"
      style={{ filter: "blur(3px)" }}
    />

    {/* Flagellum — filled tube with vertical 3D shading and centreline glow */}
    <path
      d={generateTailFillPath(0)}
      fill="url(#tail-3d)"
      stroke={SPERM_OUTLINE}
      strokeWidth={SPERM_STROKE_W}
      strokeLinejoin="round"
      strokeOpacity="0.7"
      style={{ filter: "drop-shadow(0 1.2px 1.6px rgba(15, 23, 42, 0.20))" }}
    >
      <animate
        attributeName="d"
        values={TAIL_PATH_VALUES}
        dur="0.7s"
        repeatCount="indefinite"
        calcMode="spline"
        keySplines={Array.from({ length: TAIL_FRAMES }, () => "0.42 0 0.58 1").join(";")}
        keyTimes={Array.from(
          { length: TAIL_FRAMES + 1 },
          (_, i) => (i / TAIL_FRAMES).toFixed(3)
        ).join(";")}
      />
    </path>

    {/* Midpiece — cylinder with top-lit gradient */}
    <path
      d={MIDPIECE_PATH}
      fill="url(#midpiece-3d)"
      stroke={SPERM_OUTLINE}
      strokeWidth={SPERM_STROKE_W}
      strokeLinejoin="round"
      strokeOpacity="0.7"
      style={{ filter: "drop-shadow(0 1.5px 2px rgba(15, 23, 42, 0.18))" }}
    />
    {/* Midpiece — thin top highlight stripe for the cylinder look */}
    <path
      d="M -23 -2.6 C -26 -2.5, -29 -1.9, -31.5 -1.3"
      stroke="#ffffff"
      strokeWidth="0.9"
      strokeLinecap="round"
      fill="none"
      opacity="0.85"
    />

    {/* Head — single egg shape with pearl gradient & soft outline */}
    <path
      d={HEAD_PATH}
      fill="url(#head-3d)"
      stroke={SPERM_OUTLINE}
      strokeWidth={SPERM_STROKE_W}
      strokeLinejoin="round"
      strokeOpacity="0.75"
      style={{ filter: "drop-shadow(0 2.5px 3.5px rgba(15, 23, 42, 0.22))" }}
    />

    {/* Soft acrosome shine — gentle radial wash on the front half */}
    <ellipse cx="-3" cy="-2" rx="10" ry="9" fill="url(#acrosome-grad)" />

    {/* Primary specular highlight — bright crescent up on the front-top of
        the head, sitting just above the widest section. */}
    <ellipse cx="-8" cy="-8" rx="5.5" ry="2.6" fill="#ffffff" opacity="0.9" />

    {/* Pinpoint glint inside the highlight — sells the wet / glossy 3D feel */}
    <ellipse cx="-7" cy="-8.5" rx="1.5" ry="0.8" fill="#ffffff" opacity="1" />

    {/* Lower rim light — bounced light from beneath, along the bottom curve */}
    <ellipse cx="-12" cy="9" rx="7.5" ry="1.2" fill="#ffffff" opacity="0.45" />
  </svg>
);

/** Smoother than cubic — gentle sinusoidal acceleration. */
const easeInOutSine = (t: number): number => -(Math.cos(Math.PI * t) - 1) / 2;

type SpermPos = { x: number; y: number; angle: number; flipY: boolean };

type CyclePhase = "running" | "resetting";

// ── Editorial right-side step card ────────────────────────────────────────
type RightContentCardProps = {
  t: ReturnType<typeof useTranslations>;
  displayed: Node;
  displayedIdx: number;
  arrived: boolean;
};

/**
 * Minimal editorial card. No hero image, no stripe, no step ticker, no
 * up-next footer — just step number, title, duration, body, hairline
 * progress bar. Designed to feel hand-crafted, not generated.
 */
const RightContentCard = ({
  t,
  displayed,
  displayedIdx,
  arrived,
}: RightContentCardProps) => {
  const totalSteps = NODES.length;
  const stepNum = String(displayedIdx + 1).padStart(2, "0");
  const totalNum = String(totalSteps).padStart(2, "0");

  return (
    <aside
      key={`detail-${displayed.key}`}
      className="lg:sticky lg:top-24 lg:-mt-6 animate-journey-slide-in"
      aria-label="Step details"
    >
      <div
        className="relative bg-white rounded-2xl overflow-hidden"
        style={{
          boxShadow:
            "0 20px 40px -24px rgba(15, 23, 42, 0.14), 0 6px 14px -8px rgba(15, 23, 42, 0.05)",
          border: "1px solid rgba(15, 23, 42, 0.06)",
        }}
      >
        {/* Illustration — clean, no background wash, just the artwork sitting
            on white. Animates in on each new step via the card's slide-in. */}
        <div className="relative w-full" style={{ height: 180 }}>
          <Image
            key={`hero-${displayed.key}`}
            src={displayed.image}
            alt={displayed.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 400px"
            className="object-contain p-5 animate-journey-slide-in"
            priority={displayedIdx === 0}
          />
        </div>

      <div className="px-7 pt-2 pb-7 lg:px-9 lg:pt-2 lg:pb-9">
        {/* Step indicator + duration on one tight line */}
        <div className="flex items-baseline gap-3 mb-4">
          <span
            className="font-mono text-[12px] uppercase tracking-[0.22em] font-bold tabular-nums"
            style={{ color: displayed.accentDeep }}
          >
            {stepNum} / {totalNum}
          </span>
          <span
            className="w-6 h-px"
            style={{ background: hexToRgba(displayed.accent, 0.5) }}
            aria-hidden="true"
          />
          <span className="font-body text-[11px] uppercase tracking-[0.16em] text-muted-foreground font-semibold">
            {t(`steps.${displayed.key}.duration`)}
          </span>
        </div>

        {/* Title — single big focal point */}
        <h3
          className="font-display text-[26px] lg:text-[30px] font-bold tracking-[-0.015em] leading-[1.12] mb-5"
          style={{ color: NAVY }}
        >
          {t(`steps.${displayed.key}.title`)}
        </h3>

        {/* Body */}
        <p className="font-body text-[14.5px] lg:text-[15px] text-muted-foreground leading-[1.7]">
          {t(`steps.${displayed.key}.description`)}
        </p>

        </div>

        {/* Auto-advance progress bar — hairline at the very bottom of the card */}
        <div
          className="absolute left-0 right-0 bottom-0 h-[2px] bg-muted/20"
          aria-hidden="true"
        >
          <div
            key={`bar-${displayed.key}-${arrived ? "a" : "t"}`}
            className={arrived ? "h-full animate-journey-progress" : "h-full"}
            style={{
              background: `linear-gradient(90deg, ${displayed.accent} 0%, ${displayed.accentDeep} 100%)`,
              animationDuration: `${PAUSE_MS}ms`,
              transform: arrived ? undefined : "scaleX(0)",
              transformOrigin: "left center",
            }}
          />
        </div>
      </div>
    </aside>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
 * MobileJourneyTimeline
 *
 * The SVG serpentine diagram cannot fit on a phone screen — the orbs
 * collide, labels overlap, and tooltips bleed into the title. On
 * mobile we render this vertical timeline stepper instead, driven by
 * the exact same state machine (activeIdx / arrived / cycle) so the
 * auto-advance still works and tapping a row still jumps to that step.
 * ────────────────────────────────────────────────────────────────────────── */
type MobileJourneyProps = {
  t: ReturnType<typeof useTranslations>;
  displayedIdx: number;
  arrived: boolean;
  cycle: number;
  onStepClick: (idx: number) => void;
};

type MobileRowVisuals = {
  circleBg: string;
  circleBorder: string;
  iconColor: string;
  titleColor: string;
  connectorColor: string;
};

/** Pre-compute the colour palette for a single timeline row based on its
 *  position vs. the active step. Keeps `MobileJourneyTimeline` lean and
 *  below the project's cognitive-complexity ceiling. */
const computeRowVisuals = (
  node: Node,
  isActive: boolean,
  isDone: boolean
): MobileRowVisuals => {
  let circleBg: string;
  let circleBorder: string;
  let iconColor: string;
  if (isActive) {
    circleBg = node.accent;
    circleBorder = `2px solid ${node.accent}`;
    iconColor = "#ffffff";
  } else if (isDone) {
    circleBg = hexToRgba(node.accent, 0.14);
    circleBorder = `1.5px solid ${hexToRgba(node.accent, 0.45)}`;
    iconColor = node.accentDeep;
  } else {
    circleBg = "#ffffff";
    circleBorder = "1.5px solid rgba(15, 23, 42, 0.12)";
    iconColor = "rgba(14, 41, 88, 0.45)";
  }

  let titleColor: string;
  if (isActive) titleColor = node.accentDeep;
  else if (isDone) titleColor = NAVY;
  else titleColor = "rgba(14, 41, 88, 0.55)";

  const connectorColor = isDone || isActive
    ? hexToRgba(node.accent, 0.35)
    : "rgba(15, 23, 42, 0.08)";

  return { circleBg, circleBorder, iconColor, titleColor, connectorColor };
};

const MobileJourneyTimeline = ({
  t,
  displayedIdx,
  arrived,
  cycle,
  onStepClick,
}: MobileJourneyProps) => {
  const totalNum = String(NODES.length).padStart(2, "0");

  return (
    <ol
      aria-label="Patient journey steps"
      className="relative py-2"
    >
      {NODES.map((node, idx) => {
        const Icon = node.icon;
        const isActive = idx === displayedIdx;
        const isDone = idx < displayedIdx;
        const isFirst = idx === 0;
        const isLast = idx === NODES.length - 1;
        const { circleBg, circleBorder, iconColor, titleColor, connectorColor } =
          computeRowVisuals(node, isActive, isDone);
        const stepTitle = t(`steps.${node.key}.title`);
        const ariaLabel = `Jump to step ${idx + 1}: ${stepTitle}`;

        return (
          <li key={node.key} className="relative">
            <button
              type="button"
              onClick={() => onStepClick(idx)}
              aria-label={ariaLabel}
              aria-current={isActive ? "step" : undefined}
              className="group relative flex items-start gap-4 w-full text-left py-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink/40 rounded-lg"
            >
              {/* Left rail: vertical connectors above + below the circle */}
              <div className="relative flex flex-col items-center shrink-0 w-11">
                {!isFirst && (
                  <span
                    aria-hidden="true"
                    className="absolute left-1/2 -translate-x-1/2 top-0 h-3 w-px"
                    style={{ background: connectorColor }}
                  />
                )}
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className="absolute left-1/2 -translate-x-1/2 bottom-0 h-[calc(100%-2.75rem-0.75rem)] w-px"
                    style={{
                      background: idx < displayedIdx
                        ? hexToRgba(NODES[idx + 1].accent, 0.35)
                        : "rgba(15, 23, 42, 0.08)",
                    }}
                  />
                )}

                {/* Step circle */}
                <span
                  className={`relative z-10 mt-3 inline-flex items-center justify-center w-11 h-11 rounded-full transition-all duration-300 ${
                    isActive ? "animate-orb-arrive-bounce" : ""
                  }`}
                  style={{
                    background: circleBg,
                    border: circleBorder,
                    boxShadow: isActive
                      ? `0 8px 18px -10px ${hexToRgba(node.accent, 0.45)}`
                      : "0 2px 6px -3px rgba(15, 23, 42, 0.08)",
                  }}
                >
                  {isDone && !isActive ? (
                    <Check size={16} style={{ color: iconColor }} strokeWidth={2.5} />
                  ) : (
                    <Icon
                      size={18}
                      style={{ color: iconColor }}
                      strokeWidth={isActive ? 2 : 1.7}
                      aria-hidden="true"
                    />
                  )}
                </span>
              </div>

              {/* Right column: number / duration / title / progress */}
              <div className="flex-1 min-w-0 pt-3 pb-1">
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span
                    className="font-mono text-[11px] tabular-nums font-bold"
                    style={{
                      color: isActive ? node.accentDeep : "rgba(14, 41, 88, 0.55)",
                    }}
                  >
                    {String(idx + 1).padStart(2, "0")} / {totalNum}
                  </span>
                  <span
                    aria-hidden="true"
                    className="w-4 h-px"
                    style={{
                      background: isActive
                        ? hexToRgba(node.accent, 0.5)
                        : "rgba(15, 23, 42, 0.15)",
                    }}
                  />
                  <span className="font-body text-[10px] uppercase tracking-[0.16em] text-muted-foreground font-semibold">
                    {t(`steps.${node.key}.duration`)}
                  </span>
                </div>
                <h3
                  className="font-display text-[15px] font-bold leading-tight mt-1.5"
                  style={{ color: titleColor }}
                >
                  {stepTitle}
                </h3>

                {/* Auto-advance progress bar — only on the active row, only
                    while the sperm is "paused" at this step (arrived). */}
                {isActive && arrived && (
                  <div
                    className="mt-2.5 h-[2px] bg-muted/30 rounded-full overflow-hidden"
                    aria-hidden="true"
                  >
                    <div
                      key={`mbar-${node.key}-${cycle}`}
                      className="h-full animate-journey-progress"
                      style={{
                        background: `linear-gradient(90deg, ${node.accent} 0%, ${node.accentDeep} 100%)`,
                        animationDuration: `${PAUSE_MS}ms`,
                        transformOrigin: "left center",
                      }}
                    />
                  </div>
                )}
              </div>
            </button>
          </li>
        );
      })}
    </ol>
  );
};

const PatientJourney = () => {
  const t = useTranslations("journeyV3");
  const [activeIdx, setActiveIdx] = useState(0);
  const [arrived, setArrived] = useState(true);
  /** Bumped every time a new sperm spawns — used as the React key so the
   *  spawn-in CSS animation re-fires. */
  const [cycle, setCycle] = useState(0);
  /** "resetting" hides the current sperm so it can fade out before respawning. */
  const [phase, setPhase] = useState<CyclePhase>("running");
  const prevIdxRef = useRef(0);
  const pathRef = useRef<SVGPathElement | null>(null);
  /** Last frame's angle (radians) — used to smoothly lerp toward the next
   *  target angle so the head turns gracefully instead of snapping. */
  const lastAngleRef = useRef<number | null>(null);
  /** Cached per-node progress (length-along-path / totalLen). Computed once
   *  per cycle so the sperm actually stops AT each orb, not at fixed
   *  fractions of the total path (which would skew when segments differ in
   *  length and cause a "flip" on shorter segments). */
  const nodeProgressRef = useRef<number[] | null>(null);

  // Sperm position in viewBox coordinates (follows the actual flow curve)
  const [spermPos, setSpermPos] = useState<SpermPos>(() => ({
    x: (NODES[0].x / 100) * VB_W,
    y: (NODES[0].y / 100) * VB_H,
    angle: 0,
    flipY: false,
  }));
  /** Hysteresis state for the vertical mirror flip. The sperm sprite is
   *  naturally drawn head-right / top-up. When motion is leftward we mirror
   *  the body vertically so the visual "top" still points up — otherwise
   *  the body cartwheels and reads as a full 360° rotation through the
   *  right-side bend (steps 4→5→6). A small dead band avoids any flicker
   *  near the exact 90° boundary. */
  const flipYRef = useRef(false);

  const dust = useMemo(() => buildDustParticles(15), []);

  // Auto-advance state machine
  useEffect(() => {
    if (phase === "resetting") return; // wait for the reset effect below

    if (arrived) {
      const isAtEnd = activeIdx === NODES.length - 1;

      if (isAtEnd) {
        // Baby has been "born" — celebrate, then trigger the reset.
        const timer = setTimeout(() => setPhase("resetting"), FINAL_CELEBRATE_MS);
        return () => clearTimeout(timer);
      }

      // Sperm rests at the active node — schedule advance to next
      const timer = setTimeout(() => {
        prevIdxRef.current = activeIdx;
        setActiveIdx((i) => i + 1);
        setArrived(false);
      }, PAUSE_MS);
      return () => clearTimeout(timer);
    }

    // Sperm is traveling — schedule arrival
    const timer = setTimeout(() => setArrived(true), TRAVEL_MS);
    return () => clearTimeout(timer);
  }, [activeIdx, arrived, phase]);

  // Reset phase: fade out the current sperm, then respawn a fresh one at step 1.
  useEffect(() => {
    if (phase !== "resetting") return;

    const t1 = setTimeout(() => {
      // Clear the smoothed-angle and flip state so the freshly spawned
      // sperm starts cleanly at angle 0° (facing right) instead of
      // "spinning back" from the 180° angle it ended the cycle at.
      lastAngleRef.current = null;
      flipYRef.current = false;
      prevIdxRef.current = 0;
      setActiveIdx(0);
      setArrived(true);
      setCycle((c) => c + 1); // remount the sperm → spawn-in animation
      setPhase("running");
    }, SPERM_FADE_OUT_MS);

    return () => clearTimeout(t1);
  }, [phase]);

  // Sperm path-following animation — moves along the actual curve WITH continuous swim wiggle
  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;

    const totalLen = path.getTotalLength();

    // Build (once) a table mapping nodeIdx → its actual progress along the
    // path. Without this, `idx / lastIdx` would assume uniform segment
    // lengths — which is wrong, and causes the sperm to "arrive" past a
    // node on shorter segments and then snap-rotate to catch up.
    if (!nodeProgressRef.current) {
      const SAMPLES = 600;
      const progresses: number[] = [];
      for (const node of NODES) {
        const nx = (node.x / 100) * VB_W;
        const ny = (node.y / 100) * VB_H;
        let bestLen = 0;
        let bestDist = Infinity;
        for (let i = 0; i <= SAMPLES; i++) {
          const len = (i / SAMPLES) * totalLen;
          const pt = path.getPointAtLength(len);
          const dist = Math.hypot(pt.x - nx, pt.y - ny);
          if (dist < bestDist) {
            bestDist = dist;
            bestLen = len;
          }
        }
        progresses.push(bestLen / totalLen);
      }
      nodeProgressRef.current = progresses;
    }
    const nodeProgress = nodeProgressRef.current;

    const startProg = nodeProgress[prevIdxRef.current];
    const endProg = nodeProgress[activeIdx];
    const traveling = !arrived && startProg !== endProg;

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;

      // Base progress along the curve
      let progress: number;
      if (traveling) {
        const t = Math.min(elapsed / TRAVEL_MS, 1);
        progress = startProg + (endProg - startProg) * easeInOutSine(t);
      } else {
        progress = endProg;
      }

      // Position: sample the path at current progress
      const len = totalLen * Math.max(0, Math.min(1, progress));
      const p = path.getPointAtLength(len);

      // Tangent: sample WELL ahead + slightly behind for a smooth, averaged
      // direction. The forward bias (LOOK_AHEAD > LOOK_BACK) makes the head
      // *anticipate* the curve, which reads as a real, lifelike swimmer.
      const LOOK_AHEAD = 14;
      const LOOK_BACK = 4;
      const behindPt = path.getPointAtLength(Math.max(len - LOOK_BACK, 0));
      const aheadPt = path.getPointAtLength(Math.min(len + LOOK_AHEAD, totalLen));
      const targetAngle = Math.atan2(
        aheadPt.y - behindPt.y,
        aheadPt.x - behindPt.x
      );

      // Smoothly lerp the angle from last frame → target. Handle the ±π
      // wrap so the body never spins the wrong way through a vertical run.
      const prev = lastAngleRef.current ?? targetAngle;
      let diff = targetAngle - prev;
      if (diff > Math.PI) diff -= 2 * Math.PI;
      if (diff < -Math.PI) diff += 2 * Math.PI;
      // Higher = snappier turn, lower = smoother. 0.22 keeps the head in
      // sync with the path through tight bends without feeling jerky.
      const smoothed = prev + diff * 0.22;
      lastAngleRef.current = smoothed;

      // Perpendicular swim wave — full while traveling, gentle while paused
      // (real cells never sit perfectly still). Sway uses the smoothed angle
      // so it stays aligned with the body during turns.
      const swayScale = traveling ? 1 : 0.45;
      const sway =
        Math.sin((elapsed / 1000) * Math.PI * 2 * SWIM_FREQ_HZ) *
        SWIM_AMPLITUDE *
        swayScale;
      const perpX = -Math.sin(smoothed);
      const perpY = Math.cos(smoothed);

      // Decide whether to mirror the body vertically. The sprite is drawn
      // naturally head-right / top-up; without this flip, leftward motion
      // (cos(angle) < 0) makes the entire body cartwheel upside-down. We
      // use a small dead band so the flip doesn't flicker right at 90°.
      const cosAngle = Math.cos(smoothed);
      let nextFlip = flipYRef.current;
      if (!nextFlip && cosAngle < -0.12) nextFlip = true;
      else if (nextFlip && cosAngle > 0.12) nextFlip = false;
      flipYRef.current = nextFlip;

      setSpermPos({
        x: p.x + perpX * sway,
        y: p.y + perpY * sway,
        angle: smoothed * (180 / Math.PI),
        flipY: nextFlip,
      });

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [activeIdx, arrived]);

  const goToStep = (newIdx: number) => {
    if (newIdx === activeIdx && arrived) return;
    prevIdxRef.current = activeIdx;
    setActiveIdx(newIdx);
    setArrived(false);
  };

  // Displayed step (orb highlight + detail card) only updates after sperm arrives
  const displayedIdx = arrived ? activeIdx : prevIdxRef.current;
  const displayed = NODES[displayedIdx];

  return (
    <section id="journey" className="bg-background">
      <div className="container py-10 lg:py-14">
        {/* Header — compact, left-aligned on desktop so the title sits beside
            the stage rather than eating vertical room above it. */}
        <div className="max-w-3xl mb-10 lg:mb-14">
          <p className="font-body text-[11px] uppercase tracking-[0.22em] font-semibold mb-2 text-brand-pink">
            {t("eyebrow")}
          </p>
          <h2 className="font-display text-[26px] sm:text-[30px] lg:text-[34px] leading-[1.1] tracking-[-0.02em] font-bold text-foreground">
            {t("title")}
          </h2>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[7fr_3fr] gap-6 lg:gap-10 items-start">
          {/* ── LEFT (70%): Animated flow — no card, no background ─────────── */}
          <section
            aria-label="Patient journey flow"
            aria-live="polite"
            className="relative lg:pt-10"
          >
            {/* MOBILE: vertical stepper timeline — the SVG serpentine cannot
                fit on a phone, so on screens < lg we render this clean
                tap-friendly list instead. Same state machine drives it. */}
            <div className="lg:hidden">
              <MobileJourneyTimeline
                t={t}
                displayedIdx={displayedIdx}
                arrived={arrived}
                cycle={cycle}
                onStepClick={goToStep}
              />
            </div>

            {/* DESKTOP: the full animated serpentine diagram, hidden on mobile. */}
            {/* Floating ambient dust particles — softer/sparser on the white stage */}
            <div className="hidden lg:block absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
              {dust.slice(0, 8).map((p) => (
                <span
                  key={`dust-${p.left}-${p.top}-${p.delay}`}
                  className="animate-journey-dust absolute rounded-full bg-brand-pink/25"
                  style={{
                    left: `${p.left}%`,
                    top: `${p.top}%`,
                    width: p.size,
                    height: p.size,
                    animationDelay: `${p.delay}s`,
                    animationDuration: `${p.duration}s`,
                  }}
                />
              ))}
            </div>

            <div className="hidden lg:block relative w-full" style={{ aspectRatio: `${VB_W} / ${VB_H}` }}>
              {/* SVG: glowing energy stream (single, gentle) */}
              <svg
                className="absolute inset-0 w-full h-full"
                viewBox={`0 0 ${VB_W} ${VB_H}`}
                preserveAspectRatio="xMidYMid meet"
                aria-hidden="true"
              >
                <defs>
                  {/* Subtle pipe gradient — light blue to slightly deeper blue */}
                  <linearGradient id="pipe-tube" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%"   stopColor="#EEF3F9" />
                    <stop offset="50%"  stopColor="#E0E9F3" />
                    <stop offset="100%" stopColor="#EEF3F9" />
                  </linearGradient>
                </defs>

                {/* ONE clean tube — soft light-blue with rounded caps. */}
                <path
                  d={FLOW_PATH}
                  fill="none"
                  stroke="url(#pipe-tube)"
                  strokeWidth="14"
                  strokeLinecap="round"
                />
                {/* Inner gloss line — a single white highlight (no rainbow noise). */}
                <path
                  ref={pathRef}
                  d={FLOW_PATH}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="4"
                  strokeLinecap="round"
                  opacity="0.85"
                />
              </svg>

              {/* HTML orbs overlay */}
              {NODES.map((n, idx) => (
                <Orb
                  key={n.key}
                  node={n}
                  idx={idx}
                  isHighlighted={idx === displayedIdx}
                  isDone={idx < displayedIdx}
                  isFinal={idx === NODES.length - 1}
                  label={t(`steps.${n.key}.title`)}
                  tip={t(`steps.${n.key}.tip`)}
                  cycle={cycle}
                  onClick={() => goToStep(idx)}
                />
              ))}

              {/* The single sperm — follows the actual curve via getPointAtLength.
                  Outer div places it on the path; inner div handles spawn/fade
                  animations on cycle reset so old sperm fades out and new one
                  pops in at the start. */}
              <div
                className="absolute pointer-events-none"
                style={{
                  left: `${(spermPos.x / VB_W) * 100}%`,
                  top: `${(spermPos.y / VB_H) * 100}%`,
                  // scaleY(-1) mirrors the body vertically when the cell is
                  // moving leftward, so the head's pearl highlight stays on
                  // the visual TOP instead of flipping to the bottom — which
                  // is what previously read as the body "rotating 360°"
                  // between steps 5 and 6.
                  transform: `translate(-100%, -50%) rotate(${spermPos.angle}deg)${spermPos.flipY ? " scaleY(-1)" : ""}`,
                  transformOrigin: "100% 50%",
                  zIndex: 4,
                }}
                aria-hidden="true"
              >
                <div
                  key={`sperm-${cycle}`}
                  className={phase === "resetting" ? "animate-sperm-fade-out" : "animate-sperm-spawn-in"}
                >
                  <Sperm />
                </div>
              </div>
            </div>

          </section>

          {/* ── RIGHT (30%): Minimal editorial step card ─────────────────── */}
          <RightContentCard
            t={t}
            displayed={displayed}
            displayedIdx={displayedIdx}
            arrived={arrived}
          />
        </div>
      </div>
    </section>
  );
};

export default PatientJourney;
