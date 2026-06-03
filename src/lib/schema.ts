import { clinic } from "@/config/clinic";

export function organizationSchema() {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "MedicalOrganization",
    name: clinic.name,
    url: clinic.siteUrl,
    description: clinic.positioning,
    telephone: clinic.phones.primaryTel,
    foundingDate: String(clinic.establishedYear),
    medicalSpecialty: "Reproductive Medicine",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kolkata",
      addressRegion: "West Bengal",
      addressCountry: "IN",
    },
  };

  if (clinic.sameAs.length) schema.sameAs = clinic.sameAs;

  if (clinic.googleRating.emitAggregateRatingSchema && clinic.googleRating.reviewCount != null) {
    schema.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: clinic.googleRating.value,
      reviewCount: clinic.googleRating.reviewCount,
      bestRating: 5,
    };
  }

  return schema;
}

export function medicalClinicSchema(centreSlug: string) {
  const centre = clinic.centres.find((c) => c.slug === centreSlug);
  if (!centre) return null;

  return {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: centre.name,
    url: `${clinic.siteUrl}/centres/${centre.slug}`,
    telephone: clinic.phones.primaryTel,
    address: {
      "@type": "PostalAddress",
      streetAddress: centre.streetAddress,
      addressLocality: centre.city,
      addressRegion: centre.region,
      postalCode: centre.postalCode,
      addressCountry: centre.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: centre.latitude,
      longitude: centre.longitude,
    },
    parentOrganization: { "@type": "MedicalOrganization", name: clinic.name },
  };
}

export function physicianSchema(doctor: {
  name: string;
  credentials: string;
  role: string;
  bio: string;
  slug: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Physician",
    name: doctor.name,
    description: doctor.bio,
    medicalSpecialty: "Reproductive Medicine",
    worksFor: { "@type": "MedicalOrganization", name: clinic.name },
    url: `${clinic.siteUrl}/doctors/${doctor.slug}`,
    knowsAbout: doctor.credentials,
    jobTitle: doctor.role,
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function faqPageSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function speakableSchema(text: string, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    url,
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: [".answer-first"],
    },
    description: text.slice(0, 500),
  };
}
