import Link from "next/link";
import { clinic } from "@/config/clinic";
import { buildMetadata } from "@/lib/metadata";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationSchema } from "@/lib/schema";
import BookConsultationLink from "@/components/BookConsultationLink";

export const metadata = buildMetadata({
  title: "About Us",
  description: `${clinic.positioning} ${clinic.affiliation}. NABH accredited, FRCOG-led, established ${clinic.establishedYear}.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <SiteLayout>
      <JsonLd data={organizationSchema()} />
      <div className="container py-12 lg:py-16 max-w-4xl">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />
        <h1 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-4">About {clinic.name}</h1>
        <p className="font-body text-lg text-muted-foreground italic mb-6">{clinic.tagline}</p>
        <p className="font-body text-foreground leading-relaxed mb-6">{clinic.positioning}</p>
        <p className="font-body text-muted-foreground mb-8">{clinic.affiliation}</p>

        <div className="grid sm:grid-cols-3 gap-4 mb-10">
          {clinic.credentials.map((cred) => (
            <div key={cred} className="bg-card rounded-2xl border border-border p-5 text-center">
              <p className="font-display text-base font-bold text-foreground">{cred}</p>
            </div>
          ))}
        </div>

        <div className="bg-muted/30 rounded-2xl p-6 mb-10">
          <h2 className="font-display text-xl font-bold text-foreground mb-4">By the numbers</h2>
          <ul className="grid sm:grid-cols-2 gap-3 font-body text-sm text-muted-foreground">
            <li>
              <strong className="text-foreground">{clinic.stats.successfulPregnancies.toLocaleString()}+</strong> successful
              pregnancies
            </li>
            <li>
              <strong className="text-foreground">{clinic.stats.yearsOfCare}</strong> years of family-led care
            </li>
            <li>
              <strong className="text-foreground">{clinic.stats.centresCount}</strong> centres in Kolkata
            </li>
            <li>
              <strong className="text-foreground">{clinic.stats.clinicalPregnancyRatePercent}%</strong> clinical pregnancy
              rate ({clinic.stats.clinicalPregnancyRateNote})
            </li>
          </ul>
        </div>

        <div className="mb-10">
          <h2 className="font-display text-xl font-bold text-foreground mb-3">As featured in</h2>
          <p className="font-body text-sm text-muted-foreground">{clinic.press.join(" · ")}</p>
        </div>

        <p>
          <Link href="/doctors" className="font-body text-sm font-semibold text-primary hover:underline mr-6">
            Meet our doctors →
          </Link>
          <BookConsultationLink className="font-body text-sm font-semibold text-primary hover:underline">
            Book a consultation →
          </BookConsultationLink>
        </p>
      </div>
    </SiteLayout>
  );
}
