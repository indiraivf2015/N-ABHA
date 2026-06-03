"use client";

import dynamic from "next/dynamic";

const SuccessRateCalculator = dynamic(() => import("@/components/SuccessRateCalculator"), { ssr: false });
const AffordabilityCalculator = dynamic(() => import("@/components/AffordabilityCalculator"), { ssr: false });

export function HomeCalculators() {
  return (
    <>
      <SuccessRateCalculator />
      <AffordabilityCalculator />
    </>
  );
}
