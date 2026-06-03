import { notFound } from "next/navigation";
import { getDoctor, getDoctors } from "@/lib/content/loader";
import { buildMetadata } from "@/lib/metadata";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { AnswerFirstBlock } from "@/components/content/AnswerFirstBlock";
import { MdxContent } from "@/components/content/MdxContent";
import { EeatBlock } from "@/components/content/EeatBlock";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, organizationSchema, physicianSchema } from "@/lib/schema";
import { clinic } from "@/config/clinic";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getDoctors().map((d) => ({ slug: d.frontmatter.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const doc = getDoctor(slug);
  if (!doc) return {};
  return buildMetadata({ title: doc.frontmatter.title, description: doc.frontmatter.description, path: `/doctors/${slug}` });
}

export default async function DoctorPage({ params }: Props) {
  const { slug } = await params;
  const doc = getDoctor(slug);
  if (!doc) notFound();
  const { frontmatter, content } = doc;
  const url = `${clinic.siteUrl}/doctors/${slug}`;
  return (
    <SiteLayout>
      <JsonLd
        data={[
          organizationSchema(),
          physicianSchema({
            name: frontmatter.name,
            credentials: frontmatter.credentials,
            role: frontmatter.role,
            bio: frontmatter.bio,
            slug: frontmatter.slug,
          }),
          breadcrumbSchema([
            { name: "Home", url: clinic.siteUrl },
            { name: "Doctors", url: `${clinic.siteUrl}/doctors` },
            { name: frontmatter.name, url },
          ]),
        ]}
      />
      <article className="container py-12 lg:py-16 max-w-4xl">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Doctors", href: "/doctors" }, { label: frontmatter.name }]} />
        <h1 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-2">{frontmatter.name}</h1>
        <p className="font-body text-primary font-medium mb-6">{frontmatter.credentials} · {frontmatter.role}</p>
        <div className="answer-first"><AnswerFirstBlock>{frontmatter.answerFirst}</AnswerFirstBlock></div>
        <MdxContent content={content} />
        <EeatBlock lastReviewedBy={frontmatter.lastReviewedBy} dateModified={frontmatter.dateModified} />
      </article>
    </SiteLayout>
  );
}
