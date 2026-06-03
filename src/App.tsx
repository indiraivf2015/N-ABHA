import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { PrivacyModeProvider } from "@/contexts/PrivacyModeContext";
import { GeoProvider } from "@/contexts/GeoContext";
import { NightModeProvider } from "@/contexts/NightModeContext";
import Index from "./pages/Index.tsx";
import BlogArticle from "./pages/BlogArticle.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <NightModeProvider>
        <GeoProvider>
          <PrivacyModeProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/blog/types-of-infertility" element={<BlogArticle />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          </PrivacyModeProvider>
        </GeoProvider>
      </NightModeProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;