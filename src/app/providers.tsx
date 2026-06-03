"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { PrivacyModeProvider } from "@/contexts/PrivacyModeContext";
import { GeoProvider } from "@/contexts/GeoContext";
import { NightModeProvider } from "@/contexts/NightModeContext";

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <NightModeProvider>
          <GeoProvider>
            <PrivacyModeProvider>
              <Toaster />
              <Sonner />
              {children}
            </PrivacyModeProvider>
          </GeoProvider>
        </NightModeProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}
