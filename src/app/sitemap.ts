import type { MetadataRoute } from "next";
import { clinic } from "@/config/clinic";
import { getBlogs, getCentres, getDoctors, getTreatments } from "@/lib/content/loader";

const staticPaths = [
  "",
  "/treatments",
  "/doctors",
  "/blog",
  "/stories",
  "/faq",
  "/about",
  "/contact",
  "/community",
  "/bangladesh-corridor",
  "/success-rates",
  "/cost-calculator",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = clinic.siteUrl;
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.8,
  }));

  const treatmentEntries = getTreatments().map((t) => ({
    url: `${base}/treatments/${t.frontmatter.slug}`,
    lastModified: new Date(t.frontmatter.dateModified),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const doctorEntries = getDoctors().map((d) => ({
    url: `${base}/doctors/${d.frontmatter.slug}`,
    lastModified: new Date(d.frontmatter.dateModified),
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const centreEntries = getCentres().map((c) => ({
    url: `${base}/centres/${c.frontmatter.slug}`,
    lastModified: new Date(c.frontmatter.dateModified),
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const blogEntries = (await getBlogs()).map((b) => ({
    url: `${base}/blog/${b.frontmatter.slug}`,
    lastModified: new Date(b.frontmatter.dateModified),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticEntries, ...treatmentEntries, ...doctorEntries, ...centreEntries, ...blogEntries];
}
