import { clinic } from "@/config/clinic";
import { getBlogs, getDoctors, getTreatments } from "@/lib/content/loader";

export function buildLlmsTxt(): string {
  const lines = [
    `# ${clinic.name}`,
    clinic.tagline,
    clinic.positioning,
    clinic.affiliation,
    "",
    `Website: ${clinic.siteUrl}`,
    `Phone: ${clinic.phones.primary}`,
    `Email: ${clinic.email}`,
    `Established: ${clinic.establishedYear}`,
    "",
    "## Credentials",
    ...clinic.credentials.map((c) => `- ${c}`),
    "",
    "## Centres (Kolkata)",
    ...clinic.centres.map(
      (c) =>
        `- ${c.name}: ${c.streetAddress}, ${c.city}, ${c.region} ${c.postalCode}, ${c.country} — ${clinic.siteUrl}/centres/${c.slug}`
    ),
    "",
    "## Key pages",
    `- Home: ${clinic.siteUrl}/`,
    `- Treatments: ${clinic.siteUrl}/treatments`,
    `- Doctors: ${clinic.siteUrl}/doctors`,
    `- FAQ: ${clinic.siteUrl}/faq`,
    `- Contact: ${clinic.siteUrl}/contact`,
    `- About: ${clinic.siteUrl}/about`,
    `- Blog: ${clinic.siteUrl}/blog`,
    `- Success rates calculator: ${clinic.siteUrl}/success-rates`,
    `- Cost calculator: ${clinic.siteUrl}/cost-calculator`,
    `- Bangladesh care corridor: ${clinic.siteUrl}/bangladesh-corridor`,
    "",
    "Full site map: /llms-full.txt",
  ];
  return lines.join("\n");
}

export async function buildLlmsFullTxt(): Promise<string> {
  const treatments = getTreatments();
  const doctors = getDoctors();
  const blogs = await getBlogs();

  const lines = [
    buildLlmsTxt(),
    "",
    "## Services (treatments)",
    ...treatments.map(
      (t) =>
        `- ${t.frontmatter.title}: ${t.frontmatter.summary} — ${clinic.siteUrl}/treatments/${t.frontmatter.slug}`
    ),
    "",
    "## Doctors",
    ...doctors.map(
      (d) =>
        `- ${d.frontmatter.name}, ${d.frontmatter.role} (${d.frontmatter.credentials}) — ${clinic.siteUrl}/doctors/${d.frontmatter.slug}`
    ),
    "",
    "## Blog",
    ...blogs.map((b) => `- ${b.frontmatter.title} — ${clinic.siteUrl}/blog/${b.frontmatter.slug}`),
    "",
    "## Stats",
    `- Successful pregnancies: ${clinic.stats.successfulPregnancies}+`,
    `- Years of care: ${clinic.stats.yearsOfCare}`,
    `- Clinical pregnancy rate: ${clinic.stats.clinicalPregnancyRatePercent}% (${clinic.stats.clinicalPregnancyRateNote})`,
    "",
    "## Community programmes",
    `- ${clinic.community.anyatama.title}: ${clinic.community.anyatama.url}`,
    `- ${clinic.community.blossom.title}: ${clinic.community.blossom.url}`,
  ];
  return lines.join("\n");
}
