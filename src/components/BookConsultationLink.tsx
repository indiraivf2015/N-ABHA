"use client";

import * as React from "react";
import { useBookConsultation } from "@/components/BookConsultationProvider";

type BookConsultationLinkProps = Readonly<{
  children: React.ReactNode;
  className?: string;
  ariaLabel?: string;
  style?: React.CSSProperties;
}>;

export default function BookConsultationLink({
  children,
  className,
  ariaLabel,
  style,
}: BookConsultationLinkProps) {
  const { open } = useBookConsultation();
  return (
    <button
      type="button"
      onClick={open}
      aria-label={ariaLabel}
      className={className}
      style={style}
    >
      {children}
    </button>
  );
}
