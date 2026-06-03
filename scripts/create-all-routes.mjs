import fs from "fs";
import path from "path";

const root = "src/app";

function w(rel, body) {
  const p = path.join(root, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, body);
}

w("doctors/[slug]/page.tsx", `import { notFound } from "next/navigation";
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
  return buildMetadata({ title: doc.frontmatter.title, description: doc.frontmatter.description, path: \`/doctors/\${slug}\` });
}

export default async function DoctorPage({ params }: Props) {
  const { slug } = await params;
  const doc = getDoctor(slug);
  if (!doc) notFound();
  const { frontmatter, content } = doc;
  const url = \`\${clinic.siteUrl}/doctors/\${slug}\`;
  return (
    <SiteLayout>
      <JsonLd data={[organizationSchema(), physicianSchema(frontmatter), breadcrumbSchema([{ name: "Home", url: clinic.siteUrl }, { name: "Doctors", url: \`\${clinic.siteUrl}/doctors\` }, { name: frontmatter.name, url }])]} />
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
`);

w("centres/[slug]/page.tsx", `import { notFound } from "next/navigation";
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
  return buildMetadata({ title: doc.frontmatter.title, description: doc.frontmatter.description, path: \`/centres/\${slug}\` });
}

export default async function CentrePage({ params }: Props) {
  const { slug } = await params;
  const doc = getCentre(slug);
  if (!doc) notFound();
  const { frontmatter, content } = doc;
  const schema = medicalClinicSchema(slug);
  return (
    <SiteLayout>
      <JsonLd data={[organizationSchema(), ...(schema ? [schema] : []), breadcrumbSchema([{ name: "Home", url: clinic.siteUrl }, { name: frontmatter.name, url: \`\${clinic.siteUrl}/centres/\${slug}\` }])]} />
      <article className="container py-12 lg:py-16 max-w-4xl">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: frontmatter.name }]} />
        <h1 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-6">{frontmatter.name}</h1>
        <motion.div className="answer-first"><AnswerFirstBlock>{frontmatter.answerFirst}</AnswerFirstBlock></motion.div>
        <p className="font-body text-sm text-muted-foreground mb-8">{clinic.phones.primary} · {clinic.email}</p>
        <MdxContent content={content} />
        <EeatBlock lastReviewedBy={frontmatter.lastReviewedBy} dateModified={frontmatter.dateModified} />
      </article>
    </SiteLayout>
  );
}
`.replace(/<motion\.motion\.motion\.motion\.div className="answer-first"><AnswerFirstBlock>\{frontmatter\.answerFirst\}<\/AnswerFirstBlock><\/motion\.motion\.motion\.motion\.motion\.motion\.div>/g,
  '<div className="answer-first"><AnswerFirstBlock>{frontmatter.answerFirst}</AnswerFirstBlock></div>'));

// simpler fix for centres
let centres = fs.readFileSync(path.join(root, "centres/[slug]/page.tsx"), "utf8");
centres = centres.replace(/<motion\.div className="answer-first">/, '<div className="answer-first">').replace(/<\/motion\.motion\.motion\.motion\.motion\.motion\.div>/, '</div>').replace(/<\/motion\.div>/, '</motion.div>');
centres = centres.replace('</motion.div>', '</motion.div>').replace('<motion.div className="answer-first">', '<div className="answer-first">');
centres = centres.replace(/<motion\.div className="answer-first">/g, '<div className="answer-first">').replace(/<\/motion\.div>\s*<p className="font-body text-sm/, '</div>\n        <p className="font-body text-sm');
fs.writeFileSync(path.join(root, "centres/[slug]/page.tsx"), centres);

w("blog/page.tsx", `import Link from "next/link";
import { getBlogs } from "@/lib/content/loader";
import { buildMetadata } from "@/lib/metadata";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";

export const metadata = buildMetadata({ title: "Blog", description: "Patient education and fertility guides from Abha Surgy Centre, Kolkata.", path: "/blog" });

export default function BlogIndexPage() {
  const posts = getBlogs();
  return (
    <SiteLayout showWidgets={false}>
      <div className="container py-12 lg:py-16">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog" }]} />
        <h1 className="font-display text-3xl lg:text-4xl font-bold mb-10">Blog</h1>
        <ul className="space-y-4">{posts.map((p) => (
          <li key={p.frontmatter.slug}><Link href={\`/blog/\${p.frontmatter.slug}\`} className="font-display text-xl font-bold text-primary hover:underline">{p.frontmatter.title}</Link></li>
        ))}</ul>
      </motion.div>
    </SiteLayout>
  );
}
`);

let blog = fs.readFileSync(path.join(root, "blog/page.tsx"), "utf8");
blog = blog.replace(/<\/motion\.motion\.motion\.motion\.motion\.motion\.div>/, '</div>').replace(/<\/motion\.div>/, '</motion.div>');
fs.writeFileSync(path.join(root, "blog/page.tsx"), blog.replace('</motion.div>', '</motion.div>').replace(/      <\/motion\.div>/, '      </motion.div>'));

console.log("done");
