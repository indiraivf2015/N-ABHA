"use client";

import dynamic from "next/dynamic";

const AffordabilityCalculator = dynamic(() => import("@/components/AffordabilityCalculator"), { ssr: false });

export default function CostCalculatorPage() {
  return <AffordabilityCalculator />;
}
