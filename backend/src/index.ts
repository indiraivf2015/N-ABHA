import type { Core } from "@strapi/strapi";
import fs from "node:fs";
import path from "node:path";

// ─── Helpers ─────────────────────────────────────────────────────────────────

// Tiny YAML-frontmatter parser. Avoids pulling gray-matter into backend deps;
// the project's MDX files only use simple `key: "value"` lines, so a regex
// parser is sufficient. Returns trimmed body content after the closing `---`.
function parseFrontmatter(raw: string): {
  data: Record<string, string>;
  content: string;
} {
  const match = raw.match(/^---\r?\n([\s\S]+?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { data: {}, content: raw };
  const [, fmBlock, content] = match;
  const data: Record<string, string> = {};
  for (const line of fmBlock.split(/\r?\n/)) {
    const kv = line.match(/^\s*([A-Za-z0-9_]+)\s*:\s*"?(.*?)"?\s*$/);
    if (kv) data[kv[1]] = kv[2];
  }
  return { data, content: content.trim() };
}

// Grant the Public role read access to the blog endpoints so the Next.js
// frontend can fetch /api/blogs without an API token (default local setup).
// For production hardening, lock these down and use a read-only API token
// instead — see README.md and .env.example at the repo root.
async function setPublicBlogPermissions(strapi: Core.Strapi) {
  const publicRole = await strapi.db
    .query("plugin::users-permissions.role")
    .findOne({ where: { type: "public" } });
  if (!publicRole) {
    strapi.log.warn("[bootstrap] Public role not found; skipping perms.");
    return;
  }

  const actions = ["api::blog.blog.find", "api::blog.blog.findOne"];
  for (const action of actions) {
    const existing = await strapi.db
      .query("plugin::users-permissions.permission")
      .findOne({ where: { role: publicRole.id, action } });

    if (existing) {
      if (!existing.enabled) {
        await strapi.db
          .query("plugin::users-permissions.permission")
          .update({ where: { id: existing.id }, data: { enabled: true } });
        strapi.log.info(`[bootstrap] Enabled public permission: ${action}`);
      }
    } else {
      await strapi.db.query("plugin::users-permissions.permission").create({
        data: { role: publicRole.id, action, enabled: true },
      });
      strapi.log.info(`[bootstrap] Created public permission: ${action}`);
    }
  }
}

// Idempotently seed blog posts from the project's existing MDX files in
// content/blog/. Only inserts entries whose slug is not already present.
async function seedBlogsFromMdx(strapi: Core.Strapi) {
  const blogDir = path.join(strapi.dirs.app.root, "..", "content", "blog");
  if (!fs.existsSync(blogDir)) {
    strapi.log.info(`[bootstrap] No content/blog/ dir at ${blogDir}; skipping seed.`);
    return;
  }

  const files = fs
    .readdirSync(blogDir)
    .filter((f) => /\.(md|mdx)$/.test(f));

  for (const filename of files) {
    const raw = fs.readFileSync(path.join(blogDir, filename), "utf8");
    const { data, content } = parseFrontmatter(raw);
    const slug = data.slug;
    if (!slug) {
      strapi.log.warn(`[seed] ${filename} has no slug; skipping.`);
      continue;
    }

    const existing = await strapi.documents("api::blog.blog").findFirst({
      filters: { slug: { $eq: slug } },
    } as Parameters<ReturnType<Core.Strapi["documents"]>["findFirst"]>[0]);
    if (existing) continue;

    await strapi.documents("api::blog.blog").create({
      data: {
        slug,
        title: data.title,
        description: data.description,
        summary: data.summary,
        answerFirst: data.answerFirst,
        category: data.category,
        readTime: data.readTime,
        datePublished: data.datePublished,
        dateModified: data.dateModified,
        lastReviewedBy: data.lastReviewedBy,
        author: data.author,
        canonical: data.canonical || null,
        body: content,
      },
      status: "published",
    } as Parameters<ReturnType<Core.Strapi["documents"]>["create"]>[0]);

    strapi.log.info(`[seed] Blog: created "${slug}" from ${filename}`);
  }
}

// ─── Lifecycle ───────────────────────────────────────────────────────────────

export default {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   */
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * Runs on every boot but each step is idempotent.
   */
  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    try {
      await setPublicBlogPermissions(strapi);
    } catch (err) {
      strapi.log.error("[bootstrap] Failed to set public blog permissions:", err);
    }
    try {
      await seedBlogsFromMdx(strapi);
    } catch (err) {
      strapi.log.error("[bootstrap] Failed to seed blogs from MDX:", err);
    }
  },
};
