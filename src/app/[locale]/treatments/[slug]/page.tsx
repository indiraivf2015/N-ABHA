import { notFound } from "next/navigation";
import { getTreatment, getTreatments } from "@/lib/content/loader";
import { buildMetadata } from "@/lib/metadata";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { AnswerFirstBlock } from "@/components/content/AnswerFirstBlock";
import { MdxContent } from "@/components/content/MdxContent";
import { EeatBlock } from "@/components/content/EeatBlock";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, organizationSchema } from "@/lib/schema";
import { clinic } from "@/config/clinic";
import BookConsultationLink from "@/components/BookConsultationLink";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getTreatments().map((t) => ({ slug: t.frontmatter.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const doc = getTreatment(slug);
  if (!doc) return {};
  return buildMetadata({
    title: doc.frontmatter.title,
    description: doc.frontmatter.description,
    path: `/treatments/${slug}`,
  });
}

export default async function TreatmentPage({ params }: Props) {
  const { slug } = await params;
  const doc = getTreatment(slug);
  if (!doc) notFound();

  const { frontmatter, content } = doc;
  const url = `${clinic.siteUrl}/treatments/${slug}`;

  return (
    <SiteLayout>
      <JsonLd
        data={[
          organizationSchema(),
          breadcrumbSchema([
            { name: "Home", url: clinic.siteUrl },
            { name: "Treatments", url: `${clinic.siteUrl}/treatments` },
            { name: frontmatter.title, url },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "MedicalWebPage",
            name: frontmatter.title,
            description: frontmatter.description,
            url,
            dateModified: frontmatter.dateModified,
            lastReviewed: frontmatter.dateModified,
          },
        ]}
      />
      <article className="container py-12 lg:py-16 max-w-4xl">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Treatments", href: "/treatments" },
            { label: frontmatter.title.replace(/ · Abha Surgy Centre$/, "") },
          ]}
        />
        <h1 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-6">
          {frontmatter.title.replace(/ · Abha Surgy Centre$/, "")}
        </h1>
        <div className="answer-first">
          <AnswerFirstBlock>{frontmatter.answerFirst}</AnswerFirstBlock>
        </div>
        {frontmatter.priceFrom && (
          <p className="font-body text-sm text-primary font-semibold mb-8">From {frontmatter.priceFrom}</p>
        )}
        <MdxContent content={content} />
        <EeatBlock
          author={frontmatter.author}
          lastReviewedBy={frontmatter.lastReviewedBy}
          dateModified={frontmatter.dateModified}
        />
        <p className="mt-8">
          <BookConsultationLink className="font-body text-sm font-semibold text-primary hover:underline">
            Book a free consultation →
          </BookConsultationLink>
        </p>
      </article>
    </SiteLayout>
  );
}
