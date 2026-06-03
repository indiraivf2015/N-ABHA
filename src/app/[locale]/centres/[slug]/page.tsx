import { notFound } from "next/navigation";
import { getCentre, getCentres } from "@/lib/content/loader";
import { buildMetadata } from "@/lib/metadata";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { AnswerFirstBlock } from "@/components/content/AnswerFirstBlock";
import { MdxContent } from "@/components/content/MdxContent";
import { EeatBlock } from "@/components/content/EeatBlock";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, medicalClinicSchema, organizationSchema } from "@/lib/schema";
import { clinic } from "@/config/clinic";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getCentres().map((c) => ({ slug: c.frontmatter.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const doc = getCentre(slug);
  if (!doc) return {};
  return buildMetadata({ title: doc.frontmatter.title, description: doc.frontmatter.description, path: `/centres/${slug}` });
}

export default async function CentrePage({ params }: Props) {
  const { slug } = await params;
  const doc = getCentre(slug);
  if (!doc) notFound();
  const { frontmatter, content } = doc;
  const schema = medicalClinicSchema(slug);
  return (
    <SiteLayout>
      <JsonLd data={[organizationSchema(), ...(schema ? [schema] : []), breadcrumbSchema([{ name: "Home", url: clinic.siteUrl }, { name: frontmatter.name, url: `${clinic.siteUrl}/centres/${slug}` }])]} />
      <article className="container py-12 lg:py-16 max-w-4xl">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: frontmatter.name }]} />
        <h1 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-6">{frontmatter.name}</h1>
        <div className="answer-first"><AnswerFirstBlock>{frontmatter.answerFirst}</AnswerFirstBlock></div>
        <p className="font-body text-sm text-muted-foreground mb-8">{clinic.phones.primary} · {clinic.email}</p>
        <MdxContent content={content} />
        <EeatBlock lastReviewedBy={frontmatter.lastReviewedBy} dateModified={frontmatter.dateModified} />
      </article>
    </SiteLayout>
  );
}
