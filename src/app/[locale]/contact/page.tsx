import { clinic } from "@/config/clinic";
import { buildMetadata } from "@/lib/metadata";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import ContactForm from "@/components/forms/ContactForm";

export const metadata = buildMetadata({
  title: "Contact Us",
  description: `Book a consultation at ${clinic.name}, Kolkata. Call ${clinic.phones.primary} or message on WhatsApp.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <SiteLayout>
      <div className="container py-12 lg:py-16 max-w-4xl">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
        <h1 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-4">Contact Us</h1>
        <p className="font-body text-muted-foreground mb-10 max-w-2xl">
          Reach our care team at Gariahat or Behala. We respond Mon–Sat, 9 AM – 7 PM. Bangladesh patients: dedicated line below.
        </p>

        <div className="grid lg:grid-cols-2 gap-10">
          <div className="space-y-6 font-body text-sm">
            <div>
              <h2 className="font-display text-lg font-bold text-foreground mb-2">{clinic.name}</h2>
              <p className="text-muted-foreground mb-4">{clinic.tagline}</p>
              <p>
                <a href={`tel:${clinic.phones.primaryTel}`} className="text-primary font-semibold hover:underline">
                  {clinic.phones.primary}
                </a>
                <br />
                <a href={`tel:${clinic.phones.secondaryTel}`} className="text-primary hover:underline">
                  {clinic.phones.secondary}
                </a>
              </p>
              <p className="mt-2">
                Bangladesh:{" "}
                <a href={`tel:${clinic.phones.bangladeshTel}`} className="text-primary hover:underline">
                  {clinic.phones.bangladesh}
                </a>
              </p>
              <p className="mt-2">
                <a href={`mailto:${clinic.email}`} className="text-primary hover:underline">
                  {clinic.email}
                </a>
              </p>
              <p className="mt-4">
                <a
                  href={clinic.phones.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex font-semibold text-green-wa hover:underline"
                >
                  WhatsApp us →
                </a>
              </p>
            </div>

            <div>
              <h3 className="font-display text-base font-bold text-foreground mb-3">Our centres</h3>
              <ul className="space-y-3">
                {clinic.centres.map((c) => (
                  <li key={c.slug} className="text-muted-foreground">
                    <strong className="text-foreground">{c.name}</strong>
                    <br />
                    {c.streetAddress}, {c.city}, {c.region} {c.postalCode}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <ContactForm />
        </div>
      </div>
    </SiteLayout>
  );
}
