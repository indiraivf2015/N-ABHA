# Content editing guide (MDX)

Abha Surgy Centre content lives in `/content` as MDX files with YAML frontmatter. Pages are server-rendered from these files via `src/lib/content/loader.ts` — no database required.

## Collections

| Folder | Route | Loader |
|--------|-------|--------|
| `content/treatments/` | `/treatments/[slug]` | `getTreatments()`, `getTreatment(slug)` |
| `content/doctors/` | `/doctors/[slug]` | `getDoctors()`, `getDoctor(slug)` |
| `content/centres/` | `/centres/[slug]` | `getCentres()`, `getCentre(slug)` |
| `content/blog/` | `/blog/[slug]` | `getBlogs()`, `getBlog(slug)` |
| `content/stories/` | `/stories` (listing) | `getStories()` |
| `content/faqs/` | (future MDX FAQ) | `getFaqs()` |

Clinic-wide NAP, phones, and credentials: edit **`src/config/clinic.ts`** only — do not duplicate in MDX or components.

## Add a new treatment page

1. Create `content/treatments/your-slug.mdx`
2. Add frontmatter matching `treatmentSchema` in `src/lib/content/schemas.ts`:

```yaml
---
slug: "your-slug"
title: "Page title for SEO"
description: "Meta description"
summary: "Short label for listings"
answerFirst: "Direct answer in plain prose, ≤200 words. No blockquote."
priceFrom: "₹1,00,000"  # optional
datePublished: "2026-01-01"
dateModified: "2026-05-01"
lastReviewedBy: "Dr. Name, Credentials"
author: "Abha Surgy Centre Medical Team"
---

## Section heading

Body markdown below the answer-first block.
```

3. Run `npm run build` — the page appears at `/treatments/your-slug` automatically.

## Add a blog post

Same pattern under `content/blog/` using `blogSchema` fields (`category`, `readTime`, etc.). See `content/blog/types-of-infertility.mdx` for a reference.

## Answer-first rule

Every treatment, doctor, centre, and blog page must include `answerFirst` in frontmatter: a complete, plain paragraph answering the page’s core question before any H2 sections. The site renders it in `.answer-first` for SEO and Speakable schema.

## Validation

Frontmatter is validated with Zod at build time. If `npm run build` fails, check the error for the missing or invalid field.

## After editing

```bash
npm run build
npm run typecheck
```

New MDX slugs are included in `src/app/sitemap.ts` automatically.
