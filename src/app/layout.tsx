import type { Metadata } from "next";
import { Inter, IBM_Plex_Mono } from "next/font/google";
import { Providers } from "./providers";
import SplashScreen from "@/components/SplashScreen";
import "@/index.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const interBody = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Abha Surgy Centre — IVF & Gynaecology Hospital, Kolkata",
  description:
    "Abha Surgy Centre — Multispecialty IVF, fertility and gynaecology hospital in Kolkata. Two centres, family-led, NABH accredited, FRCOG qualified. Trusted care since 1995.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${interBody.variable} ${plexMono.variable} font-body antialiased`}>
        <SplashScreen />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
