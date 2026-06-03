import { buildMetadata } from "@/lib/metadata";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import SuccessRatesPage from "@/components/pages/SuccessRatesPage";

export const metadata = buildMetadata({
  title: "IVF Success Rate Calculator",
  description:
    "Estimate your IVF success rate by age and diagnosis at Abha Surgy Centre, Kolkata. Based on 12,400+ cycles — for guidance only.",
  path: "/success-rates",
});

export default function SuccessRatesRoute() {
  return (
    <SiteLayout>
      <div className="container py-12 lg:py-16">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Success Rate Calculator" }]} />
        <h1 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-4">IVF Success Rate Calculator</h1>
        <p className="font-body text-muted-foreground max-w-2xl mb-10">
          A personalised estimate based on age, diagnosis, and prior cycles. Your consultant will give you a clinical assessment at consultation.
        </p>
        <SuccessRatesPage />
      </div>
    </SiteLayout>
  );
}
