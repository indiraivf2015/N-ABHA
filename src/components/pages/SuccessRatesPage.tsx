"use client";

import dynamic from "next/dynamic";

const SuccessRateCalculator = dynamic(() => import("@/components/SuccessRateCalculator"), { ssr: false });

export default function SuccessRatesPage() {
  return <SuccessRateCalculator />;
}
