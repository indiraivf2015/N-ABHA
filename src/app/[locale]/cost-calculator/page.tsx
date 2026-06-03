import { buildMetadata } from "@/lib/metadata";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import CostCalculatorPage from "@/components/pages/CostCalculatorPage";

export const metadata = buildMetadata({
  title: "IVF Cost Calculator",
  description:
    "Transparent IVF, IUI, and ICSI cost estimates at Abha Surgy Centre, Kolkata. No bundled packages — itemised pricing only.",
  path: "/cost-calculator",
});

export default function CostCalculatorRoute() {
  return (
    <SiteLayout>
      <div className="container py-12 lg:py-16">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Cost Calculator" }]} />
        <h1 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-4">IVF Cost Calculator</h1>
        <p className="font-body text-muted-foreground max-w-2xl mb-10">
          Transparent, itemised pricing with no upsells. Use this tool for a rough estimate — your consultant will quote based on your tests.
        </p>
        <CostCalculatorPage />
      </div>
    </SiteLayout>
  );
}
