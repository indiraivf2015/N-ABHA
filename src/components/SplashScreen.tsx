"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const TOTAL_DURATION_MS = 2500;
const FADE_OUT_START_MS = 1900;

export default function SplashScreen() {
  const [mounted, setMounted] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (typeof globalThis !== "undefined" && "matchMedia" in globalThis) {
      const prefersReduced = globalThis.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) {
        setMounted(false);
        return;
      }
    }

    const fadeTimer = setTimeout(() => setFading(true), FADE_OUT_START_MS);
    const unmountTimer = setTimeout(() => setMounted(false), TOTAL_DURATION_MS);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(unmountTimer);
    };
  }, []);

  if (!mounted) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-white"
      style={{
        opacity: fading ? 0 : 1,
        transition: "opacity 600ms cubic-bezier(0.4, 0, 0.2, 1)",
        pointerEvents: fading ? "none" : "auto",
      }}
    >
      <div
        className="absolute w-[260px] h-[260px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(closest-side, rgba(224, 21, 111, 0.14), transparent 70%)",
          animation: "splash-pulse 1.8s ease-in-out 0.7s infinite",
        }}
      />

      <div className="relative flex flex-col items-center gap-5">
        <div className="splash-logo">
          <Image
            src="/abha-logo.png"
            alt="Abha Surgy Centre"
            width={285}
            height={100}
            priority
            className="w-[170px] sm:w-[200px] h-auto"
          />
        </div>

        <div className="splash-dots flex items-center gap-2" aria-hidden="true">
          <span className="splash-dot splash-dot-1" />
          <span className="splash-dot splash-dot-2" />
          <span className="splash-dot splash-dot-3" />
        </div>
      </div>

      <style>{`
        .splash-logo {
          opacity: 0;
          animation: splash-drop 750ms cubic-bezier(0.34, 1.56, 0.64, 1) 100ms both;
        }

        .splash-dots {
          opacity: 0;
          animation: splash-fade 400ms ease-out 900ms both;
        }

        .splash-dot {
          width: 7px;
          height: 7px;
          border-radius: 9999px;
          background-color: #E0156F;
          display: inline-block;
          opacity: 0.35;
        }

        .splash-dot-1 { animation: splash-dot-bounce 1.1s ease-in-out 1000ms infinite; }
        .splash-dot-2 { animation: splash-dot-bounce 1.1s ease-in-out 1150ms infinite; }
        .splash-dot-3 { animation: splash-dot-bounce 1.1s ease-in-out 1300ms infinite; }

        @keyframes splash-drop {
          0% {
            opacity: 0;
            transform: translateY(-50px) scale(0.85);
          }
          60% {
            opacity: 1;
            transform: translateY(6px) scale(1.04);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes splash-fade {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes splash-dot-bounce {
          0%, 100% { opacity: 0.3; transform: translateY(0) scale(1); }
          50% { opacity: 1; transform: translateY(-5px) scale(1.25); }
        }

        @keyframes splash-pulse {
          0%, 100% { transform: scale(1); opacity: 0.4; }
          50% { transform: scale(1.15); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
