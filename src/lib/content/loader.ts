import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { z } from "zod";
import {
  treatmentSchema,
  doctorSchema,
  centreSchema,
  storySchema,
  faqEntrySchema,
  blogSchema,
  type TreatmentFrontmatter,
  type DoctorFrontmatter,
  type CentreFrontmatter,
  type StoryFrontmatter,
  type FaqEntryFrontmatter,
  type BlogFrontmatter,
} from "./schemas";

const CONTENT_DIR = path.join(process.cwd(), "content");

export type ContentDoc<T> = {
  frontmatter: T;
  content: string;
  filePath: string;
};

function loadCollection<T extends z.ZodTypeAny>(
  subdir: string,
  schema: T
): ContentDoc<z.infer<T>>[] {
  const dir = path.join(CONTENT_DIR, subdir);
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"))
    .map((filename) => {
      const filePath = path.join(dir, filename);
      const raw = fs.readFileSync(filePath, "utf8");
      const { data, content } = matter(raw);
      const frontmatter = schema.parse(data);
      return { frontmatter, content, filePath };
    })
    .sort((a, b) => a.frontmatter.slug.localeCompare(b.frontmatter.slug));
}

export const getTreatments = () => loadCollection("treatments", treatmentSchema);
export const getTreatment = (slug: string) => getTreatments().find((d) => d.frontmatter.slug === slug);

export const getDoctors = () => loadCollection("doctors", doctorSchema);
export const getDoctor = (slug: string) => getDoctors().find((d) => d.frontmatter.slug === slug);

export const getCentres = () => loadCollection("centres", centreSchema);
export const getCentre = (slug: string) => getCentres().find((d) => d.frontmatter.slug === slug);

export const getStories = () => loadCollection("stories", storySchema);
export const getStory = (slug: string) => getStories().find((d) => d.frontmatter.slug === slug);

export const getFaqs = () => loadCollection("faqs", faqEntrySchema);

// ─── Blog: Strapi-backed with MDX fallback ───────────────────────────────────
//
// When STRAPI_URL is set in the environment, blog posts are fetched from the
// Strapi backend (the canonical source). When it is not set, we fall back to
// the local content/blog/*.mdx files so the site keeps building and running
// without a Strapi instance.

const STRAPI_URL = process.env.STRAPI_URL?.replace(/\/$/, "");
const STRAPI_TOKEN = process.env.STRAPI_TOKEN;
const REVALIDATE_SECONDS = Number(process.env.STRAPI_REVALIDATE ?? 60);

type StrapiBlogEntry = {
  id: number;
  documentId?: string;
  slug: string;
  title: string;
  description: string;
  summary: string;
  answerFirst: string;
  category: string;
  readTime: string;
  datePublished: string;
  dateModified: string;
  lastReviewedBy: string;
  author: string;
  canonical?: string | null;
  body: string | null;
};

async function fetchFromStrapi<T>(apiPath: string): Promise<T> {
  const url = `${STRAPI_URL}${apiPath}`;
  const res = await fetch(url, {
    headers: STRAPI_TOKEN ? { Authorization: `Bearer ${STRAPI_TOKEN}` } : {},
    next: { revalidate: REVALIDATE_SECONDS, tags: ["strapi:blog"] },
  });
  if (!res.ok) {
    throw new Error(
      `Strapi request failed: ${res.status} ${res.statusText} (${url})`
    );
  }
  return res.json() as Promise<T>;
}

function strapiEntryToDoc(entry: StrapiBlogEntry): ContentDoc<BlogFrontmatter> {
  const fm: BlogFrontmatter = blogSchema.parse({
    slug: entry.slug,
    title: entry.title,
    description: entry.description,
    summary: entry.summary,
    answerFirst: entry.answerFirst,
    category: entry.category,
    readTime: entry.readTime,
    datePublished: entry.datePublished,
    dateModified: entry.dateModified,
    lastReviewedBy: entry.lastReviewedBy,
    author: entry.author,
    canonical: entry.canonical ?? undefined,
  });
  return {
    frontmatter: fm,
    content: entry.body ?? "",
    filePath: `strapi://blogs/${entry.slug}`,
  };
}

export async function getBlogs(): Promise<ContentDoc<BlogFrontmatter>[]> {
  if (!STRAPI_URL) {
    return loadCollection("blog", blogSchema);
  }
  const json = await fetchFromStrapi<{ data: StrapiBlogEntry[] }>(
    "/api/blogs?pagination[pageSize]=100&sort=datePublished:desc"
  );
  return json.data.map(strapiEntryToDoc);
}

export async function getBlog(
  slug: string
): Promise<ContentDoc<BlogFrontmatter> | undefined> {
  if (!STRAPI_URL) {
    return loadCollection("blog", blogSchema).find(
      (d) => d.frontmatter.slug === slug
    );
  }
  const json = await fetchFromStrapi<{ data: StrapiBlogEntry[] }>(
    `/api/blogs?filters[slug][$eq]=${encodeURIComponent(slug)}&pagination[pageSize]=1`
  );
  const entry = json.data[0];
  return entry ? strapiEntryToDoc(entry) : undefined;
}

export type {
  TreatmentFrontmatter,
  DoctorFrontmatter,
  CentreFrontmatter,
  StoryFrontmatter,
  FaqEntryFrontmatter,
  BlogFrontmatter,
};
