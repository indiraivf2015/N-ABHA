import { SiteLayout } from "@/components/layout/SiteLayout";
import HeroSection from "@/components/HeroSection";
import TrustStrip from "@/components/home/TrustStrip";
import SpecialtyHubGrid from "@/components/home/SpecialtyHubGrid";
import FindADoctorLite from "@/components/home/FindADoctorLite";
import OurCentres from "@/components/home/OurCentres";
import StatsStrip from "@/components/home/StatsStrip";
import PatientJourney from "@/components/home/PatientJourney";
import SuccessStories from "@/components/home/SuccessStories";
import WhyAbha from "@/components/home/WhyAbha";
import BlogTeaser from "@/components/home/BlogTeaser";
import MythsVsFacts from "@/components/home/MythsVsFacts";
import YourQuestionsAnswered from "@/components/home/YourQuestionsAnswered";
import BangladeshStrip from "@/components/home/BangladeshStrip";
import CtaBand from "@/components/home/CtaBand";

// Section order follows the classic Attention → Interest → Desire → Action
// funnel, adapted for a fertility clinic where the visitor's emotional
// journey matters as much as the conversion logic:
//
//   HOOK         Hero — capture attention, primary CTA
//   TRUST        Trust strip — accreditation/press logos (2-sec credibility)
//   AUTHORITY    Stats strip — years, patients, success rate (numerical proof)
//   OFFERING     Specialty hub — what treatments we actually run
//   DEMYSTIFY    Patient journey — what care with us feels like
//   DIFFERENTIATE Why Abha — what makes us different from other clinics
//   SOCIAL PROOF Success stories — real patient outcomes that validate the claims
//   LOCATION     Our centres — Behala / Rash Behari (practical info kicks in)
//   PEOPLE       Find a doctor — meet the team
//   AUDIENCE     Bangladesh strip — outreach for our largest overseas segment
//   EDUCATION    Blog teaser — depth content for researchers / SEO
//   MYTHS        Myths vs facts — clear up the misconceptions that block booking
//   OBJECTIONS   Full FAQ — answer every common worry in plain language
//   ACTION       CTA band — focused final conversion ask
export default function HomePage() {
  return (
    <SiteLayout>
      <HeroSection />
      <TrustStrip />
      <StatsStrip />
      <SpecialtyHubGrid />
      <PatientJourney />
      <WhyAbha />
      <SuccessStories />
      <OurCentres />
      <FindADoctorLite />
      <BangladeshStrip />
      <BlogTeaser />
      <MythsVsFacts />
      <YourQuestionsAnswered />
      <CtaBand />
    </SiteLayout>
  );
}
