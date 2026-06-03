import fs from "fs";
import path from "path";

const app = "src/app";

const pages = {
  "doctors/page.tsx": `import Link from "next/link";
import { getDoctors } from "@/lib/content/loader";
import { buildMetadata } from "@/lib/metadata";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";

export const metadata = buildMetadata({
  title: "Our Doctors",
  description: "Five doctors. One family practice. FRCOG-led IVF and gynaecology in Kolkata since 1995.",
  path: "/doctors",
});

export default function DoctorsIndexPage() {
  const doctors = getDoctors();
  return (
    <SiteLayout>
      <motion.div className="container py-12 lg:py-16">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Doctors" }]} />
        <h1 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-10">Five doctors. One family practice.</h1>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {doctors.map((d) => (
            <li key={d.frontmatter.slug}>
              <Link href={\`/doctors/\${d.frontmatter.slug}\`} className="block bg-card rounded-2xl border border-border p-6 hover:border-primary/40 transition-all">
                <h2 className="font-display text-lg font-bold">{d.frontmatter.name}</h2>
                <p className="font-body text-sm text-primary">{d.frontmatter.role}</p>
                <p className="font-body text-xs text-muted-foreground mt-1">{d.frontmatter.credentials}</p>
              </Link>
            </li>
          ))}
        </ul>
      </motion.div>
    </SiteLayout>
  );
}
`.replace(/motion\.div/g, "motion.div").replace(/<motion\.motion\.motion\.motion\.div/g, "<motion.div").replace(/<\/motion\.motion\.motion\.motion\.motion\.motion\.div>/g, "</motion.div>"),

};

// Fix the script - use div not motion.div
function write(file, content) {
  const fixed = content.replace(/motion\.div/g, "motion.div");
  const final = fixed.replace(/<motion\.motion\.motion\.motion\.div/g, "<motion.div");
  fs.mkdirSync(path.dirname(path.join(app, file)), { recursive: true });
  fs.writeFileSync(path.join(app, file), content.replace(/motion\.motion\.motion\.motion\.div/g, "motion.div").replace(/<motion\.div/g, "<motion.div").replace(/<\/motion\.div>/g, "</motion.div>"));
}

// Manual writes instead - script is error prone
