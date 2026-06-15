import { notFound } from "next/navigation";
import { getBlog, getBlogs } from "@/lib/content/loader";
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
  const blogs = await getBlogs();
  return blogs.map((b) => ({ slug: b.frontmatter.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const doc = await getBlog(slug);
  if (!doc) return {};
  return buildMetadata({
    title: doc.frontmatter.title,
    description: doc.frontmatter.description,
    path: `/blog/${slug}`,
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const doc = await getBlog(slug);
  if (!doc) notFound();

  const { frontmatter, content } = doc;
  const url = `${clinic.siteUrl}/blog/${slug}`;

  return (
    <SiteLayout>
      <JsonLd
        data={[
          organizationSchema(),
          breadcrumbSchema([
            { name: "Home", url: clinic.siteUrl },
            { name: "Blog", url: `${clinic.siteUrl}/blog` },
            { name: frontmatter.title, url },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: frontmatter.title,
            description: frontmatter.description,
            url,
            datePublished: frontmatter.datePublished,
            dateModified: frontmatter.dateModified,
            author: {
              "@type": "Organization",
              name: frontmatter.author,
            },
            publisher: {
              "@type": "MedicalOrganization",
              name: clinic.name,
              url: clinic.siteUrl,
            },
          },
        ]}
      />
      <article className="container py-12 lg:py-16 max-w-4xl">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Blog", href: "/blog" },
            { label: frontmatter.title },
          ]}
        />
        <p className="font-body text-sm text-primary font-semibold mb-2">{frontmatter.category}</p>
        <h1 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-2">
          {frontmatter.title}
        </h1>
        <p className="font-body text-sm text-muted-foreground mb-6">{frontmatter.readTime}</p>
        <div className="answer-first">
          <AnswerFirstBlock>{frontmatter.answerFirst}</AnswerFirstBlock>
        </div>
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
