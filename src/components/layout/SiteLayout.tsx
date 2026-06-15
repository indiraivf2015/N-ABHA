"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import dynamic from "next/dynamic";

const ChatbotWidget = dynamic(() => import("@/components/ChatbotWidget"), { ssr: false });
import WhatsAppButton from "@/components/WhatsAppButton";
import MobileActionBar from "@/components/MobileActionBar";
import { BookConsultationProvider } from "@/components/BookConsultationProvider";

export function SiteLayout({
  children,
  showWidgets = true,
}: {
  children: React.ReactNode;
  showWidgets?: boolean;
}) {
  return (
    <BookConsultationProvider>
      <div className="min-h-screen bg-background">
        <Navbar />
        <main id="main-content" className="has-mobile-bar">{children}</main>
        <Footer />
        {showWidgets && (
          <>
            <ChatbotWidget />
            <WhatsAppButton />
            <MobileActionBar />
          </>
        )}
      </div>
    </BookConsultationProvider>
  );
}
