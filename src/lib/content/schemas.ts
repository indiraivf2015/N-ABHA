import { z } from "zod";

const seoFields = {
  title: z.string(),
  description: z.string(),
  canonical: z.string().optional(),
};

export const treatmentSchema = z.object({
  ...seoFields,
  slug: z.string(),
  summary: z.string(),
  answerFirst: z.string(),
  priceFrom: z.string().optional(),
  datePublished: z.string(),
  dateModified: z.string(),
  lastReviewedBy: z.string(),
  author: z.string(),
});

export const doctorSchema = z.object({
  ...seoFields,
  slug: z.string(),
  name: z.string(),
  credentials: z.string(),
  role: z.string(),
  bio: z.string(),
  answerFirst: z.string(),
  yearsExperience: z.string(),
  datePublished: z.string(),
  dateModified: z.string(),
  lastReviewedBy: z.string(),
});

export const centreSchema = z.object({
  ...seoFields,
  slug: z.string(),
  name: z.string(),
  answerFirst: z.string(),
  datePublished: z.string(),
  dateModified: z.string(),
  lastReviewedBy: z.string(),
});

export const storySchema = z.object({
  ...seoFields,
  slug: z.string(),
  couple: z.string(),
  location: z.string(),
  treatment: z.string(),
  year: z.string(),
  quote: z.string(),
  datePublished: z.string(),
  dateModified: z.string(),
});

export const faqEntrySchema = z.object({
  slug: z.string(),
  question: z.string(),
  answer: z.string(),
  category: z.string(),
  dateModified: z.string(),
  lastReviewedBy: z.string(),
});

export const blogSchema = z.object({
  ...seoFields,
  slug: z.string(),
  summary: z.string(),
  answerFirst: z.string(),
  category: z.string(),
  readTime: z.string(),
  datePublished: z.string(),
  dateModified: z.string(),
  lastReviewedBy: z.string(),
  author: z.string(),
});

export const pressSchema = z.object({
  slug: z.string(),
  outlet: z.string(),
  title: z.string(),
  datePublished: z.string(),
});

export type TreatmentFrontmatter = z.infer<typeof treatmentSchema>;
export type DoctorFrontmatter = z.infer<typeof doctorSchema>;
export type CentreFrontmatter = z.infer<typeof centreSchema>;
export type StoryFrontmatter = z.infer<typeof storySchema>;
export type FaqEntryFrontmatter = z.infer<typeof faqEntrySchema>;
export type BlogFrontmatter = z.infer<typeof blogSchema>;
