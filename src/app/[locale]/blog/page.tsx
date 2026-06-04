import Link from "next/link";
import { getBlogs } from "@/lib/content/loader";
import { buildMetadata } from "@/lib/metadata";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";

export const metadata = buildMetadata({
  title: "Blog",
  description: "Patient education and fertility guides from Abha Surgy Centre, Kolkata.",
  path: "/blog",
});

export default async function BlogIndexPage() {
  const posts = await getBlogs();
  return (
    <SiteLayout showWidgets={false}>
      <div className="container py-12 lg:py-16">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog" }]} />
        <h1 className="font-display text-3xl lg:text-4xl font-bold mb-10">Blog</h1>
        <ul className="space-y-4">
          {posts.map((p) => (
            <li key={p.frontmatter.slug}>
              <Link
                href={`/blog/${p.frontmatter.slug}`}
                className="font-display text-xl font-bold text-primary hover:underline"
              >
                {p.frontmatter.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </SiteLayout>
  );
}
