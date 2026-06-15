/**
 * Single source of truth for NAP, medical claims, and schema toggles.
 * Do not hardcode these values in components or JSON-LD.
 */

export const clinic = {
  name: "Abha Surgy Centre",
  legalName: "Abha Surgy Healthcare Private Limited (ASHPL)",
  tagline: "From hope to happiness — written in tiny footsteps",
  positioning:
    "A family-led IVF and gynaecology practice in Kolkata, quietly helping couples become parents since 1995.",
  affiliation: "Part of the Indira IVF family",
  establishedYear: 1995,
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.abhasurgy.com",

  phones: {
    primary: "+91 98310 95626",
    primaryTel: "+919831095626",
    secondary: "+91 98314 71220",
    secondaryTel: "+919831471220",
    bangladesh: "+91 79803 31296",
    bangladeshTel: "+917980331296",
    whatsapp: "+919831095626",
    whatsappUrl: "https://wa.me/919831095626",
  },

  email: "care@abhasurgy.com",

  socials: {
    facebook: "#",
    instagram: "#",
    youtube: "#",
    linkedin: "#",
  },

  centres: [
    {
      slug: "behala",
      name: "Behala",
      city: "Kolkata",
      region: "West Bengal",
      country: "IN",
      streetAddress: "149/4, Biren Roy Road West, Sarsuna, Near Diamond City West",
      postalCode: "700061",
      latitude: 22.502,
      longitude: 88.3016,
    },
    {
      slug: "gariahat",
      name: "Rash Behari",
      city: "Kolkata",
      region: "West Bengal",
      country: "IN",
      streetAddress: "131A, Rash Behari Avenue, Dover Terrace, 1st Floor, Gariahat",
      postalCode: "700029",
      latitude: 22.518,
      longitude: 88.3636,
    },
  ] as const,

  stats: {
    successfulPregnancies: 3200,
    yearsOfCare: 30,
    centresCount: 2,
    clinicalPregnancyRatePercent: 68,
    clinicalPregnancyRateNote: "Ages 30–34, 12,400+ cycles",
    cyclesAnalyzed: 12400,
  },

  /** Google rating — review count intentionally omitted until verified */
  googleRating: {
    value: 4.9,
    reviewCount: null as number | null,
    /** When true AND reviewCount is set, emit AggregateRating JSON-LD */
    emitAggregateRatingSchema: false,
  },

  credentials: ["NABH Accredited", "FRCOG, UK", "Est. 1995"],
  press: [
    "Times of India",
    "ABP Live (Doc Talks)",
    "Aajkaal",
    "ABP Ananda",
    "Hindustan Times",
  ],

  sameAs: [
    // Add verified profile URLs when available
  ] as string[],

  hours: [
    { dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "09:00", closes: "19:00" },
  ],

  community: {
    anyatama: {
      name: "Anyatama",
      title: "Anyatama — Anya Naarir Golpo",
      description:
        "A community recognition programme celebrating women's stories of strength, motherhood, and resilience beyond the clinic.",
      url: "https://www.indiraivf.com/anyatama",
    },
    blossom: {
      name: "Blossom",
      title: "Blossom",
      description:
        "A patient community and support network for couples on their fertility journey — peer connection and shared experiences.",
      url: "https://www.indiraivf.com/blossom",
    },
  },
} as const;

export type CentreSlug = (typeof clinic.centres)[number]["slug"];
