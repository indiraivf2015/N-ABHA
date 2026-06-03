import type { Metadata } from "next";
import { clinic } from "@/config/clinic";

const siteName = clinic.name;

export function buildMetadata({
  title,
  description,
  path = "",
}: {
  title: string;
  description: string;
  path?: string;
}): Metadata {
  const url = `${clinic.siteUrl}${path}`;
  const fullTitle = title.includes(siteName) ? title : `${title} · ${siteName}, Kolkata`;

  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName,
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
