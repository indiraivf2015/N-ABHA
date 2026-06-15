"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { clinic } from "@/config/clinic";

// Inline brand icons (lucide deprecated its brand set, see lucide#670).
// These are minimal monochrome marks tinted via currentColor.
type IconProps = { className?: string };
const FacebookIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M13.5 21v-7.5h2.55l.38-2.93H13.5V8.7c0-.85.24-1.43 1.46-1.43h1.55V4.66c-.27-.04-1.19-.12-2.27-.12-2.25 0-3.79 1.37-3.79 3.9v2.18H7.9v2.93h2.55V21h3.05Z" />
  </svg>
);
const InstagramIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);
const YoutubeIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.96-1.97C18.88 4 12 4 12 4s-6.88 0-8.58.45A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.96 1.97C5.12 20 12 20 12 20s6.88 0 8.58-.45a2.78 2.78 0 0 0 1.96-1.97A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58Z" />
    <path d="m10 15.5 5-3.5-5-3.5Z" fill="#fff" />
  </svg>
);
const LinkedinIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05a3.73 3.73 0 0 1 3.36-1.85c3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
  </svg>
);

// Footer link groups — mirror the legacy abhasurgy.com IA so the new
// site exposes the same destinations. Hrefs default to placeholders
// (`#`) for pages that haven't been built yet; swap in real routes as
// they ship.
type FooterLink = { key: string; href: string };

const ABOUT_LINKS: FooterLink[] = [
  { key: "whoWeAre",     href: "/about" },
  { key: "vision",       href: "/about/vision-mission" },
  { key: "team",         href: "/about/team" },
  { key: "awards",       href: "/about/awards" },
];

const RESOURCE_LINKS: FooterLink[] = [
  { key: "faqs",         href: "/faq" },
  { key: "symptoms",     href: "/resources/pregnancy-symptoms" },
  { key: "challenges",   href: "/resources/facing-ivf-challenges" },
  { key: "lifestyle",    href: "/resources/health-lifestyle" },
  { key: "needIvf",      href: "/resources/do-you-need-ivf" },
  { key: "gynae",        href: "/resources/gynaecology-issues" },
  { key: "menopause",    href: "/resources/embracing-menopause" },
];

const TREATMENT_LINKS: FooterLink[] = [
  { key: "gynaecology",  href: "/treatments/gynaecology" },
  { key: "fertility",    href: "/treatments" },
  { key: "testing",      href: "/treatments/fertility-testing" },
];

const SERVICE_LINKS: FooterLink[] = [
  { key: "donor",        href: "/services/donor-programmes" },
  { key: "overseas",     href: "/services/overseas-patients" },
];

const STORIES_LINKS: FooterLink[] = [
  { key: "patient",      href: "/stories/patients" },
  { key: "doctors",      href: "/stories/doctors-speak" },
  { key: "cases",        href: "/stories/case-studies" },
  { key: "rates",        href: "/success-rates" },
];

const MEDIA_LINKS: FooterLink[] = [
  { key: "press",        href: "/media/press" },
  { key: "digital",      href: "/media/digital-news" },
  { key: "gallery",      href: "/media/gallery" },
  { key: "images",       href: "/media/gallery/images" },
  { key: "videos",       href: "/media/gallery/videos" },
  { key: "events",       href: "/media/events" },
  { key: "blog",         href: "/blog" },
  { key: "social",       href: "/media/social" },
  { key: "newsletter",   href: "/media/newsletter" },
];

const CAREER_LINKS: FooterLink[] = [
  { key: "join",         href: "/careers" },
  { key: "openings",     href: "/careers/openings" },
  { key: "apply",        href: "/careers/apply" },
  { key: "employees",    href: "/careers/employees-speak" },
];

const CONTACT_LINKS: FooterLink[] = [
  { key: "clinics",      href: "/centres" },
  { key: "team",         href: "/about/team" },
  { key: "book",         href: "/contact" },
  { key: "query",        href: "/contact#query" },
];

const FooterColumn = ({
  heading,
  links,
  scope,
}: {
  heading: string;
  links: FooterLink[];
  scope: string;
}) => {
  const t = useTranslations(`footer.${scope}List`);
  return (
    <div>
      <h4 className="font-display text-[15px] lg:text-[16px] font-semibold text-secondary-foreground mb-4 tracking-tight">
        {heading}
      </h4>
      <ul className="space-y-2.5">
        {links.map((l) => (
          <li key={l.key}>
            <Link
              href={l.href as never}
              className="font-body text-[13.5px] text-secondary-foreground/70 hover:text-secondary-foreground transition-colors"
            >
              {t(l.key)}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

const SOCIAL_ICONS = [
  { key: "facebook",  href: clinic.socials.facebook,  Icon: FacebookIcon,  label: "Facebook" },
  { key: "instagram", href: clinic.socials.instagram, Icon: InstagramIcon, label: "Instagram" },
  { key: "youtube",   href: clinic.socials.youtube,   Icon: YoutubeIcon,   label: "YouTube" },
  { key: "linkedin",  href: clinic.socials.linkedin,  Icon: LinkedinIcon,  label: "LinkedIn" },
] as const;

const Footer = () => {
  const t = useTranslations("footer");
  const tHead = useTranslations("footer.headings");

  return (
    <footer className="bg-secondary text-secondary-foreground border-t border-foreground/15">
      <div className="container py-14 lg:py-20">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-12 gap-y-10 lg:gap-x-8">
          {/* Brand + Follow us */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-2">
            <Link href="/" className="inline-flex items-center bg-background px-3 py-2 mb-6 rounded-lg">
              <Image
                src="/abha-logo.png"
                alt="Abha Surgy Centre"
                width={177}
                height={69}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <h4 className="font-display text-[15px] lg:text-[16px] font-semibold text-secondary-foreground mb-4 tracking-tight">
              {t("followUs")}
            </h4>
            <div className="flex items-center gap-3">
              {SOCIAL_ICONS.map(({ key, href, Icon, label }) => (
                <a
                  key={key}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-secondary-foreground/10 text-secondary-foreground/85 hover:bg-secondary-foreground/20 hover:text-secondary-foreground transition-colors"
                >
                  <Icon className="w-[18px] h-[18px]" />
                </a>
              ))}
            </div>
          </div>

          {/* About + Resources */}
          <div className="lg:col-span-2 space-y-8">
            <FooterColumn heading={tHead("about")}     links={ABOUT_LINKS}    scope="about" />
            <FooterColumn heading={tHead("resources")} links={RESOURCE_LINKS} scope="resources" />
          </div>

          {/* Treatments + Services */}
          <div className="lg:col-span-2 space-y-8">
            <FooterColumn heading={tHead("treatments")} links={TREATMENT_LINKS} scope="treatments" />
            <FooterColumn heading={tHead("services")}   links={SERVICE_LINKS}   scope="services" />
          </div>

          {/* Success Stories + Media */}
          <div className="lg:col-span-2 space-y-8">
            <FooterColumn heading={tHead("stories")} links={STORIES_LINKS} scope="stories" />
            <FooterColumn heading={tHead("media")}   links={MEDIA_LINKS}   scope="media" />
          </div>

          {/* Careers + Contact */}
          <div className="lg:col-span-2 space-y-8">
            <FooterColumn heading={tHead("careers")} links={CAREER_LINKS}  scope="careers" />
            <FooterColumn heading={tHead("contact")} links={CONTACT_LINKS} scope="contact" />
          </div>

          {/* Our Address */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-2">
            <h4 className="font-display text-[15px] lg:text-[16px] font-semibold text-secondary-foreground mb-4 tracking-tight">
              {tHead("address")}
            </h4>
            <p className="font-body text-[13.5px] text-secondary-foreground/85 font-semibold mb-4">
              {clinic.legalName}
            </p>
            <ul className="space-y-4">
              {clinic.centres.map((centre) => (
                <li key={centre.slug}>
                  <p className="font-display text-[14px] text-secondary-foreground font-semibold mb-1">
                    {centre.name}
                  </p>
                  <p className="font-body text-[13px] text-secondary-foreground/70 leading-relaxed">
                    {centre.streetAddress}, {centre.city} -{centre.postalCode}, {centre.region}
                  </p>
                </li>
              ))}
            </ul>

            <p className="font-body text-[13px] text-secondary-foreground/70 mt-5 leading-relaxed">
              {t("bangladeshNote")}{" "}
              <a
                href={`tel:${clinic.phones.bangladeshTel}`}
                className="font-mono font-semibold text-secondary-foreground/90 hover:text-secondary-foreground transition-colors tabular-nums whitespace-nowrap"
              >
                {clinic.phones.bangladesh}
              </a>
            </p>

            <div className="mt-4">
              <p className="font-body text-[13px] text-secondary-foreground/55 mb-1">
                {t("phone")}
              </p>
              <p className="font-mono text-[13px] text-secondary-foreground/90 tabular-nums">
                <a href={`tel:${clinic.phones.primaryTel}`} className="hover:text-secondary-foreground transition-colors">
                  {clinic.phones.primary}
                </a>
                <span className="text-secondary-foreground/35 mx-2">/</span>
                <a href={`tel:${clinic.phones.secondaryTel}`} className="hover:text-secondary-foreground transition-colors">
                  {clinic.phones.secondary}
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-secondary-foreground/15 mt-14 pt-7 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {clinic.credentials.map((cred, idx) => (
              <span key={cred} className="flex items-center gap-x-5">
                {idx > 0 && <span aria-hidden="true" className="text-secondary-foreground/25">|</span>}
                <span className="font-body text-[10.5px] uppercase tracking-[0.18em] text-secondary-foreground/55 font-semibold">
                  {cred}
                </span>
              </span>
            ))}
          </div>
          <p className="font-body text-[11px] text-secondary-foreground/45">
            {t("copyright")}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
