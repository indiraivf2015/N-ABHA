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
export const getBlogs = () => loadCollection("blog", blogSchema);
export const getBlog = (slug: string) => getBlogs().find((d) => d.frontmatter.slug === slug);

export type { TreatmentFrontmatter, DoctorFrontmatter, CentreFrontmatter, StoryFrontmatter, FaqEntryFrontmatter, BlogFrontmatter };
