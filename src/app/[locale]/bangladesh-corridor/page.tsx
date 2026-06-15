import { Globe } from "lucide-react";
import { clinic } from "@/config/clinic";
import { buildMetadata } from "@/lib/metadata";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { AnswerFirstBlock } from "@/components/content/AnswerFirstBlock";
import BookConsultationLink from "@/components/BookConsultationLink";

const answerFirst =
  "Abha Surgy Centre offers a dedicated Bangladesh Care Corridor for patients travelling from Bangladesh: visa support letters, station pick-up in Kolkata, and consultations in Bangla. Call our Bangladesh line at +91 79803 31296 or WhatsApp to begin with a teleconsultation before you travel.";

export const metadata = buildMetadata({
  title: "Bangladesh Care Corridor",
  description:
    "Cross-border fertility care for patients from Bangladesh — visa letters, station pick-up, and Bangla-speaking support at Abha Surgy Centre, Kolkata.",
  path: "/bangladesh-corridor",
});

export default function BangladeshCorridorPage() {
  return (
    <SiteLayout>
      <div className="container py-12 lg:py-16 max-w-4xl">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Bangladesh Care Corridor" }]} />
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-primary-pale text-primary flex items-center justify-center">
            <Globe className="w-6 h-6" />
          </div>
          <h1 className="font-display text-3xl lg:text-4xl font-bold text-foreground">Bangladesh Care Corridor</h1>
        </div>
        <div className="answer-first mb-8">
          <AnswerFirstBlock>{answerFirst}</AnswerFirstBlock>
        </div>

        <div className="space-y-6 font-body text-muted-foreground">
          <p>
            Travelling from Dhaka, Chittagong, or elsewhere in Bangladesh for IVF or ICSI can feel overwhelming. Our
            Bangladesh Care Corridor is designed so logistics never stand between you and care.
          </p>
          <h2 className="font-display text-xl font-bold text-foreground">What we provide</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Visa invitation letters for medical travel</li>
            <li>Station pick-up in Kolkata on arrival</li>
            <li>Consultations and counselling in Bangla</li>
            <li>Coordinated scheduling across Gariahat and Behala centres</li>
            <li>Teleconsultation before your first visit</li>
          </ul>
          <p>
            Dedicated Bangladesh line:{" "}
            <a href={`tel:${clinic.phones.bangladeshTel}`} className="text-primary font-semibold hover:underline">
              {clinic.phones.bangladesh}
            </a>
          </p>
        </div>

        <p className="mt-10">
          <BookConsultationLink className="font-body text-sm font-semibold text-primary hover:underline">
            Book a teleconsultation →
          </BookConsultationLink>
        </p>
      </div>
    </SiteLayout>
  );
}
