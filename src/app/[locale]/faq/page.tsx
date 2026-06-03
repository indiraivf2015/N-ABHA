import FaqSection from "@/components/FaqSection";
import { buildMetadata } from "@/lib/metadata";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";

export const metadata = buildMetadata({
  title: "FAQ",
  description:
    "Honest answers to IVF, IUI, ICSI, cost, safety, and emotional questions from Abha Surgy Centre, Kolkata.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <SiteLayout>
      <div className="container py-12 lg:py-16 max-w-4xl">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "FAQ" }]} />
        <h1 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-2">FAQ</h1>
        <p className="font-body text-muted-foreground mb-8 max-w-2xl">
          IVF patients do more research than almost any other healthcare patients. These are the questions we hear every day — answered honestly.
        </p>
      </div>
      <FaqSection />
    </SiteLayout>
  );
}
