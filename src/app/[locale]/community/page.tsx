import { clinic } from "@/config/clinic";
import { buildMetadata } from "@/lib/metadata";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";

export const metadata = buildMetadata({
  title: "Community",
  description: "Anyatama and Blossom — community programmes connected with Abha Surgy Centre and the Indira IVF family.",
  path: "/community",
});

export default function CommunityPage() {
  const programs = [clinic.community.anyatama, clinic.community.blossom];

  return (
    <SiteLayout>
      <div className="container py-12 lg:py-16 max-w-4xl">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Community" }]} />
        <h1 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-4">Community</h1>
        <p className="font-body text-muted-foreground mb-10 max-w-2xl">
          Beyond clinical care, we support couples through community recognition and peer connection — part of our commitment
          as a family-led practice in the Indira IVF network.
        </p>
        <div className="grid sm:grid-cols-2 gap-6">
          {programs.map((program) => (
            <a
              key={program.name}
              href={program.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-card rounded-2xl border border-border p-6 hover:border-primary/40 hover:shadow-soft transition-all"
            >
              <h2 className="font-display text-xl font-bold text-foreground mb-2">{program.title}</h2>
              <p className="font-body text-sm text-muted-foreground mb-4">{program.description}</p>
              <span className="font-body text-sm font-semibold text-primary">Visit {program.name} →</span>
            </a>
          ))}
        </div>
      </div>
    </SiteLayout>
  );
}
