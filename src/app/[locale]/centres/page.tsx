import { Link } from "@/i18n/navigation";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { clinic } from "@/config/clinic";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Our Centres — Kolkata",
  description: "Visit Abha Surgy Centre in Kolkata. Two centres, family-led, NABH accredited.",
  path: "/centres",
});

export default function CentresIndexPage() {
  return (
    <SiteLayout>
      <article className="container py-12 lg:py-16">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Centres" }]} />

        <header className="max-w-3xl mb-12">
          <p className="font-body text-[11px] uppercase tracking-[0.18em] text-muted-foreground mb-4">
            Our locations
          </p>
          <h1 className="font-display text-3xl lg:text-5xl font-semibold text-foreground tracking-tight">
            Two centres in Kolkata.
          </h1>
          <p className="font-body text-base lg:text-lg text-muted-foreground leading-relaxed mt-6 max-w-2xl">
            Visit us at either of our centres for fertility consultation, investigations, or follow-up care. Walk-ins are accommodated but appointments are recommended.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {clinic.centres.map((centre) => (
            <Link
              key={centre.slug}
              href={`/centres/${centre.slug}` as never}
              className="block bg-card border border-border hover:border-primary/40 hover:shadow-card transition-all duration-150 p-7 lg:p-8"
              style={{ borderRadius: "6px" }}
            >
              <p className="font-body text-[11px] uppercase tracking-[0.18em] text-primary mb-3">
                Centre {centre.slug === "gariahat" ? "01" : "02"}
              </p>
              <h2 className="font-display text-2xl lg:text-3xl font-semibold text-foreground tracking-tight">
                {centre.name}
              </h2>
              <p className="font-body text-sm text-muted-foreground mt-4 leading-relaxed">
                {centre.streetAddress}, {centre.city} {centre.postalCode}
              </p>
              <div className="border-t border-border mt-6 pt-5 flex items-baseline justify-between">
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                  {clinic.phones.primary}
                </span>
                <span className="font-body text-[11px] uppercase tracking-[0.16em] text-primary group-hover:text-brand-pink">
                  View centre &rarr;
                </span>
              </div>
            </Link>
          ))}
        </div>

        <p className="font-body text-sm text-muted-foreground mt-12">
          Hours: Mon–Sat &middot; 09:00&ndash;19:00 IST. Sundays by prior appointment.
        </p>
      </article>
    </SiteLayout>
  );
}
