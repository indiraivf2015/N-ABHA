"use client";

import * as React from "react";
import dynamic from "next/dynamic";

const BookConsultationDialog = dynamic(
  () => import("@/components/BookConsultationDialog"),
  { ssr: false }
);

type BookConsultationContextValue = {
  open: () => void;
  close: () => void;
  isOpen: boolean;
};

const BookConsultationContext =
  React.createContext<BookConsultationContextValue | null>(null);

export function useBookConsultation(): BookConsultationContextValue {
  const ctx = React.useContext(BookConsultationContext);
  if (!ctx) {
    throw new Error(
      "useBookConsultation must be used inside <BookConsultationProvider />"
    );
  }
  return ctx;
}

export function BookConsultationProvider({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [isOpen, setIsOpen] = React.useState(false);

  const value = React.useMemo<BookConsultationContextValue>(
    () => ({
      open: () => setIsOpen(true),
      close: () => setIsOpen(false),
      isOpen,
    }),
    [isOpen]
  );

  return (
    <BookConsultationContext.Provider value={value}>
      {children}
      <BookConsultationDialog open={isOpen} onOpenChange={setIsOpen} />
    </BookConsultationContext.Provider>
  );
}
