import Link from "next/link";
import { getTreatments } from "@/lib/content/loader";
import { buildMetadata } from "@/lib/metadata";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { clinic } from "@/config/clinic";

export const metadata = buildMetadata({
  title: "Fertility Treatments",
  description:
    "IVF, IUI, ICSI, egg freezing, PCOS care, and more at Abha Surgy Centre, Kolkata. Transparent, itemised pricing — no bundled packages.",
  path: "/treatments",
});

export default function TreatmentsIndexPage() {
  const treatments = getTreatments();

  return (
    <SiteLayout>
      <div className="container py-12 lg:py-16">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Treatments" }]} />
        <h1 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-4">Fertility Treatments</h1>
        <p className="font-body text-muted-foreground max-w-2xl mb-10">
          No bundled packages, no upsells — only what your tests and history call for. {clinic.affiliation}
        </p>
        <ul className="grid sm:grid-cols-2 gap-4">
          {treatments.map((t) => (
            <li key={t.frontmatter.slug}>
              <Link
                href={`/treatments/${t.frontmatter.slug}`}
                className="block bg-card rounded-2xl border border-border p-6 hover:border-primary/40 hover:shadow-soft transition-all"
              >
                <h2 className="font-display text-lg font-bold text-foreground mb-2">{t.frontmatter.summary}</h2>
                {t.frontmatter.priceFrom && (
                  <p className="font-body text-sm text-primary font-semibold">From {t.frontmatter.priceFrom}</p>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </SiteLayout>
  );
}
