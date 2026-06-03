import { SiteLayout } from "@/components/layout/SiteLayout";
import HeroSection from "@/components/HeroSection";
import TrustBar from "@/components/TrustBar";
import IntentSection from "@/components/IntentSection";
import TreatmentsSection from "@/components/TreatmentsSection";
import JourneyTimeline from "@/components/JourneyTimeline";
import WhyIndiraSection from "@/components/WhyIndiraSection";
import StatsSection from "@/components/StatsSection";
import DoctorsSection from "@/components/DoctorsSection";
import LeadershipSection from "@/components/LeadershipSection";
import StoriesSection from "@/components/StoriesSection";
import VideoTestimonialsSection from "@/components/VideoTestimonialsSection";
import { HomeCalculators } from "@/components/pages/HomeInteractive";
import MythBusterSection from "@/components/MythBusterSection";
import FaqSection from "@/components/FaqSection";
import CentersSection from "@/components/CentersSection";
import BlogSection from "@/components/BlogSection";
import PregnancyToolsSection from "@/components/PregnancyToolsSection";
import CSRSection from "@/components/CSRSection";
import EmpathyBar from "@/components/EmpathyBar";
import CtaSection from "@/components/CtaSection";

export default function HomePage() {
  return (
    <SiteLayout>
      <HeroSection />
      <TrustBar />
      <IntentSection />
      <TreatmentsSection />
      <JourneyTimeline />
      <WhyIndiraSection />
      <StatsSection />
      <LeadershipSection />
      <DoctorsSection />
      <VideoTestimonialsSection />
      <StoriesSection />
      <BlogSection />
      <HomeCalculators />
      <MythBusterSection />
      <FaqSection />
      <CentersSection />
      <CSRSection />
      <PregnancyToolsSection />
      <EmpathyBar />
      <CtaSection />
    </SiteLayout>
  );
}
