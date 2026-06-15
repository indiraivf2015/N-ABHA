"use client";

import Image from "next/image";
import { useState, useEffect, useTransition, useRef } from "react";
import { Menu, X, Phone, Moon, Sun, Globe, ChevronDown } from "lucide-react";
import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { useNightMode } from "@/contexts/NightModeContext";
import { usePrivacyMode } from "@/contexts/PrivacyModeContext";

type LocaleCode = "en" | "bn";

const Navbar = () => {
  const t = useTranslations("nav");
  const locale = useLocale() as LocaleCode;
  const router = useRouter();
  const pathname = usePathname();
  const [, startTransition] = useTransition();

  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);
  const { isDark, toggleNightMode } = useNightMode();
  const { isPrivate, togglePrivacy } = usePrivacyMode();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the "More" dropdown on outside click or Escape so it behaves like a
  // proper menu and doesn't get stuck open during keyboard navigation.
  useEffect(() => {
    if (!moreOpen) return;
    const onClick = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMoreOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [moreOpen]);

  const otherLocale: LocaleCode = locale === "en" ? "bn" : "en";

  const switchLanguage = () => {
    startTransition(() => {
      router.replace(pathname, { locale: otherLocale });
    });
  };

  // Primary links stay inline in the navbar — these are the highest-intent
  // entry points (treatments, who treats you, proof, social proof, conversion).
  const primaryLinks = [
    { labelKey: "treatments", href: "/treatments" as const },
    { labelKey: "doctors", href: "/doctors" as const },
    { labelKey: "successRates", href: "/success-rates" as const },
    { labelKey: "stories", href: "/stories" as const },
    { labelKey: "contact", href: "/contact" as const },
  ];

  // Secondary links live inside the "More" dropdown to keep the bar uncluttered
  // while still keeping every destination crawlable and reachable.
  const moreLinks = [
    { labelKey: "process", href: "/#journey" as const },
    { labelKey: "costCalculator", href: "/cost-calculator" as const },
    { labelKey: "faq", href: "/faq" as const },
    { labelKey: "blog", href: "/blog" as const },
    { labelKey: "about", href: "/about" as const },
  ];

  // Combined list used by the mobile sheet so nothing gets hidden on small screens.
  const allLinks = [...primaryLinks, ...moreLinks];

  return (
    <>
      <a href="#main-content" className="skip-link">{t("skipToMain")}</a>

      {/* Main nav */}
      <nav
        className={`sticky top-0 z-50 bg-card/95 backdrop-blur-xl border-b transition-all duration-300 ${
          scrolled ? "border-border shadow-soft" : "border-transparent"
        }`}
        role="navigation"
        aria-label={t("mainNavAria")}
      >
        <div className="container flex items-center justify-between h-[72px] sm:h-20">
          <Link href="/" className="flex-shrink-0 flex items-center" aria-label={t("brandAriaHome")}>
            <Image
              src="/abha-logo.png"
              alt="Abha Surgy Centre"
              width={177}
              height={69}
              priority
              className="h-14 sm:h-16 w-auto object-contain"
            />
          </Link>

          <div className="hidden xl:flex items-center gap-0">
            {primaryLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[13px] 2xl:text-sm font-medium font-body text-muted-foreground hover:text-foreground px-2 2xl:px-3 py-2 rounded-lg hover:bg-primary-pale transition-all duration-300 whitespace-nowrap"
              >
                {t(`links.${link.labelKey}`)}
              </Link>
            ))}

            <div className="relative" ref={moreRef}>
              <button
                type="button"
                onClick={() => setMoreOpen((v) => !v)}
                aria-haspopup="menu"
                aria-expanded={moreOpen}
                aria-label={t("moreAria")}
                className="text-[13px] 2xl:text-sm font-medium font-body text-muted-foreground hover:text-foreground px-2 2xl:px-3 py-2 rounded-lg hover:bg-primary-pale transition-all duration-300 whitespace-nowrap inline-flex items-center gap-1"
              >
                {t("more")}
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${moreOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>

              {moreOpen && (
                <div
                  role="menu"
                  aria-label={t("moreAria")}
                  className="absolute right-0 top-full mt-2 min-w-[200px] bg-card border border-border rounded-xl shadow-card py-2 animate-float-up z-50"
                >
                  {moreLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      role="menuitem"
                      onClick={() => setMoreOpen(false)}
                      className="block px-4 py-2 text-sm font-medium font-body text-muted-foreground hover:text-foreground hover:bg-primary-pale transition-colors whitespace-nowrap"
                    >
                      {t(`links.${link.labelKey}`)}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="hidden xl:flex items-center gap-1.5 2xl:gap-2">
            <button
              onClick={togglePrivacy}
              className="p-2 text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted transition-colors whitespace-nowrap"
              title={t("quickExitTitle")}
              aria-label={t("togglePrivacyAria")}
            >
              {isPrivate ? (
                <span className="text-xs font-body whitespace-nowrap">{t("exitPrivacy")}</span>
              ) : (
                <span className="text-xs font-body whitespace-nowrap">{t("quickExit")}</span>
              )}
            </button>
            <button
              onClick={toggleNightMode}
              className="p-2 text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted transition-colors"
              aria-label={t("toggleNightAria")}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <a href="tel:+919831095626" aria-label={t("phone")}>
              <Button variant="outline" size="sm" className="rounded-pill font-body font-medium text-sm px-2.5 2xl:px-4">
                <Phone className="w-3.5 h-3.5 2xl:mr-1" />
                <span className="hidden 2xl:inline">{t("phone")}</span>
              </Button>
            </a>
            <Link href="/contact">
              <Button size="sm" className="rounded-pill bg-primary text-primary-foreground hover:bg-primary-light font-body font-semibold shadow-soft transition-all duration-300 hover:shadow-soft-lg active:scale-[0.98]">
                {t("bookConsultation")}
              </Button>
            </Link>
          </div>

          <div className="flex xl:hidden items-center gap-1.5">
            <Link href="/contact" className="hidden sm:inline-flex">
              <Button size="sm" className="rounded-pill bg-primary text-primary-foreground hover:bg-primary-light font-body font-semibold shadow-soft">
                {t("bookConsultation")}
              </Button>
            </Link>
            <a href="tel:+919831095626" className="hidden md:inline-flex">
              <Button variant="outline" size="sm" className="rounded-pill font-body font-medium text-sm">
                <Phone className="w-3.5 h-3.5 mr-1" /> {t("phone")}
              </Button>
            </a>
            <button
              onClick={switchLanguage}
              className="p-2 text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted transition-colors"
              aria-label={t("switchLanguageAria")}
              type="button"
            >
              <Globe className="w-4 h-4" />
            </button>
            <button onClick={toggleNightMode} className="p-2 text-muted-foreground" aria-label={t("toggleNightAria")}>
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-foreground" aria-label={t("toggleMenuAria")}>
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="xl:hidden bg-card border-t border-border animate-float-up">
            <div className="container py-4 space-y-1">
              {allLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block py-3 px-4 text-sm font-medium font-body text-muted-foreground hover:text-foreground hover:bg-primary-pale rounded-lg transition-colors"
                >
                  {t(`links.${link.labelKey}`)}
                </Link>
              ))}
              <div className="pt-3 space-y-2 border-t border-border">
                <Button onClick={togglePrivacy} variant="outline" className="w-full rounded-pill font-body">
                  {t("quickExit")}
                </Button>
                <Link href="/contact" onClick={() => setIsOpen(false)} className="block">
                  <Button className="w-full rounded-pill bg-primary text-primary-foreground font-body">
                    {t("bookConsultation")}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
