import { getStories } from "@/lib/content/loader";
import { buildMetadata } from "@/lib/metadata";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import BookConsultationLink from "@/components/BookConsultationLink";

export const metadata = buildMetadata({
  title: "Success Stories",
  description:
    "Real patient stories from Abha Surgy Centre, Kolkata — couples who became parents with IVF, ICSI, and family-led care since 1995.",
  path: "/stories",
});

export default function StoriesPage() {
  const stories = getStories();

  return (
    <SiteLayout>
      <div className="container py-12 lg:py-16">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Success Stories" }]} />
        <h1 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-4">Success Stories</h1>
        <p className="font-body text-muted-foreground max-w-2xl mb-10">
          Families across Kolkata and beyond who trusted Abha Surgy Centre on their journey to parenthood.
        </p>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {stories.map((s) => (
            <li key={s.frontmatter.slug}>
              <blockquote className="bg-card rounded-2xl border border-border p-6 h-full flex flex-col">
                <p className="font-body text-sm text-foreground italic leading-relaxed mb-4">
                  &ldquo;{s.frontmatter.quote}&rdquo;
                </p>
                <footer className="mt-auto">
                  <p className="font-display text-base font-bold text-foreground">{s.frontmatter.couple}</p>
                  <p className="font-body text-xs text-muted-foreground">
                    {s.frontmatter.location} · {s.frontmatter.treatment} · {s.frontmatter.year}
                  </p>
                </footer>
              </blockquote>
            </li>
          ))}
        </ul>
        <p className="mt-10">
          <BookConsultationLink className="font-body text-sm font-semibold text-primary hover:underline">
            Start your story — book a free consultation →
          </BookConsultationLink>
        </p>
      </div>
    </SiteLayout>
  );
}
