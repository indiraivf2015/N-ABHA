"use client";

import Image from "next/image";
import { useState, useEffect, useRef, useCallback } from "react";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { useBookConsultation } from "@/components/BookConsultationProvider";

type MegaItem = { label: string; href: string };
type MegaColumn = { heading?: string; items: MegaItem[] };
type MegaMenuDef = {
  key: string;
  label: string;
  href?: string;
  columns: MegaColumn[];
  panelWidth?: string;
  align?: "left" | "right" | "center";
};

const BRAND_ACCENT = "#E0156F";
const BRAND_INK = "#0E2958";

const TOP_LINKS: { label: string; href: string }[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Media", href: "/blog" },
  { label: "Careers", href: "/about#careers" },
  { label: "Contact", href: "/contact" },
];

const MAIN_MENUS: MegaMenuDef[] = [
  {
    key: "treatments",
    label: "Treatments",
    href: "/treatments",
    panelWidth: "w-[820px]",
    align: "left",
    columns: [
      {
        heading: "Gynaecology",
        items: [
          { label: "Menstrual Care", href: "/treatments#menstrual-care" },
          { label: "PCOD & PCOS", href: "/treatments/pcod-pcos" },
          { label: "Cysts", href: "/treatments#cysts" },
          { label: "Menopause", href: "/treatments/menopause" },
          { label: "Fibroids", href: "/treatments#fibroids" },
          { label: "Other Related Treatments", href: "/treatments" },
        ],
      },
      {
        heading: "Fertility Treatments",
        items: [
          { label: "In Vitro Fertilisation (IVF)", href: "/treatments/ivf" },
          { label: "Intracytoplasmic Sperm Injection (ICSI)", href: "/treatments/icsi" },
          { label: "Intrauterine Insemination (IUI)", href: "/treatments/iui-icsi" },
          { label: "Egg Freezing", href: "/treatments/egg-freezing" },
          { label: "Embryo Freezing", href: "/treatments/embryo-freezing" },
          { label: "Donor Programmes", href: "/treatments/donor-programmes" },
        ],
      },
      {
        heading: "Fertility Testing",
        items: [
          { label: "Fertility Testing", href: "/treatments/fertility-testing" },
          { label: "Hysterosalpingogram (HSG)", href: "/treatments/fertility-testing#hsg" },
          { label: "Ultrasound Scans", href: "/treatments/fertility-testing#ultrasound" },
          { label: "Hormonal Blood Tests", href: "/treatments/fertility-testing#hormonal" },
          { label: "Semen Analysis", href: "/treatments/fertility-testing#semen" },
          { label: "Genetic Testing", href: "/treatments/fertility-testing#genetic" },
        ],
      },
    ],
  },
  {
    key: "doctors-centres",
    label: "Doctors & Centres",
    href: "/doctors",
    panelWidth: "w-[440px]",
    align: "center",
    columns: [
      {
        heading: "Our Doctors",
        items: [
          { label: "Find a Doctor", href: "/doctors" },
          { label: "Meet the Team", href: "/about#team" },
        ],
      },
      {
        heading: "Our Centres",
        items: [
          { label: "Find a Centre", href: "/centres" },
          { label: "Salt Lake (Sector V)", href: "/centres/salt-lake" },
          { label: "Park Street", href: "/centres/park-street" },
        ],
      },
    ],
  },
  {
    key: "resources",
    label: "Resources",
    href: "/faq",
    panelWidth: "w-[560px]",
    align: "center",
    columns: [
      {
        heading: "Patient Resources",
        items: [
          { label: "FAQs", href: "/faq" },
          { label: "Cost Calculator", href: "/cost-calculator" },
          { label: "Do You Need IVF?", href: "/faq#need-ivf" },
          { label: "Pregnancy Symptoms", href: "/blog?topic=pregnancy" },
        ],
      },
      {
        heading: "Learn",
        items: [
          { label: "Blog & Articles", href: "/blog" },
          { label: "Facing IVF Challenges?", href: "/blog?topic=ivf-challenges" },
          { label: "Gynaecology Issues", href: "/blog?topic=gynaecology" },
          { label: "Embracing Menopause", href: "/blog?topic=menopause" },
        ],
      },
    ],
  },
  {
    key: "success",
    label: "Success Stories",
    href: "/stories",
    panelWidth: "w-[460px]",
    align: "center",
    columns: [
      {
        items: [
          { label: "Patient Stories", href: "/stories" },
          { label: "Success Rates", href: "/success-rates" },
          { label: "Doctors Speak", href: "/blog?topic=doctors-speak" },
          { label: "Community", href: "/community" },
        ],
      },
    ],
  },
];

const Navbar = () => {
  const pathname = usePathname();
  const { open: openBookDialog } = useBookConsultation();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpandedKey, setMobileExpandedKey] = useState<string | null>(null);
  const [openKey, setOpenKey] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navRef = useRef<HTMLElement>(null);

  const cancelClose = useCallback(() => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const scheduleClose = useCallback(() => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpenKey(null), 140);
  }, [cancelClose]);

  const openMenu = useCallback(
    (key: string) => {
      cancelClose();
      setOpenKey(key);
    },
    [cancelClose]
  );

  useEffect(() => {
    setOpenKey(null);
    setMobileOpen(false);
    setMobileExpandedKey(null);
  }, [pathname]);

  useEffect(() => {
    if (!openKey) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenKey(null);
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenKey(null);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [openKey]);

  const isPathActive = (href?: string) => {
    if (!href) return false;
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`) || pathname.startsWith(`${href}#`);
  };

  const isMenuActive = (menu: MegaMenuDef) => {
    if (isPathActive(menu.href)) return true;
    return menu.columns.some((col) => col.items.some((it) => isPathActive(it.href.split("#")[0])));
  };

  const panelAlignClass = (align?: "left" | "right" | "center") => {
    if (align === "right") return "right-0 left-auto";
    if (align === "center") return "left-1/2 -translate-x-1/2";
    return "left-0";
  };

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>

      <header
        ref={navRef}
        className="sticky top-0 z-40 bg-background border-b border-border"
        role="banner"
      >
        <nav role="navigation" aria-label="Main navigation">
          <div className="container flex items-stretch justify-between h-[72px] lg:h-[84px] gap-3 xl:gap-6">
            <Link
              href="/"
              className="flex-shrink-0 flex items-center gap-3 self-center"
              aria-label="Abha Surgy Centre Home"
            >
              <Image
                src="/abha-logo.png"
                alt="Abha Surgy Centre"
                width={177}
                height={69}
                priority
                className="h-11 lg:h-12 w-auto object-contain"
              />
              <span
                className="hidden xl:flex flex-col leading-tight font-body uppercase whitespace-nowrap border-l border-border pl-3"
                style={{ color: BRAND_INK }}
              >
                <span className="text-[11px] font-semibold tracking-[0.18em]">Kolkata</span>
                <span
                  className="text-[10px] font-semibold tracking-[0.18em] mt-0.5"
                  style={{ color: BRAND_ACCENT }}
                >
                  Est. 1995
                </span>
              </span>
            </Link>

            <ul className="hidden lg:flex items-stretch gap-0 flex-1 justify-center min-w-0">
              {MAIN_MENUS.map((menu) => {
                const active = isMenuActive(menu);
                const isOpen = openKey === menu.key;
                const showAccent = active || isOpen;
                return (
                  <li
                    key={menu.key}
                    className="relative flex items-stretch"
                    onMouseEnter={() => openMenu(menu.key)}
                    onMouseLeave={scheduleClose}
                  >
                    <button
                      type="button"
                      aria-haspopup="true"
                      aria-expanded={isOpen}
                      onClick={() => (isOpen ? setOpenKey(null) : openMenu(menu.key))}
                      className="relative px-3 xl:px-5 flex items-center gap-1.5 font-body text-[12.5px] xl:text-[13.5px] font-semibold uppercase tracking-[0.05em] xl:tracking-[0.06em] whitespace-nowrap transition-colors"
                      style={{ color: showAccent ? BRAND_ACCENT : undefined }}
                    >
                      <span className={`whitespace-nowrap ${showAccent ? "" : "text-foreground/80 hover:text-brand-pink"}`}>
                        {menu.label}
                      </span>
                      <ChevronDown
                        className={`w-3 h-3 transition-transform duration-150 ${isOpen ? "rotate-180" : ""}`}
                        style={{ color: showAccent ? BRAND_ACCENT : undefined }}
                        aria-hidden="true"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute left-3 right-3 bottom-0 h-[3px] transition-opacity duration-150"
                        style={{
                          backgroundColor: BRAND_ACCENT,
                          opacity: showAccent ? 1 : 0,
                        }}
                      />
                    </button>

                    {isOpen && (
                      <div
                        role="menu"
                        aria-label={menu.label}
                        className={`absolute top-full ${panelAlignClass(menu.align)} z-50 ${menu.panelWidth ?? "w-[480px]"} max-w-[92vw] bg-background border border-border/60 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150 rounded-xl`}
                        style={{
                          marginTop: "10px",
                          boxShadow:
                            "0 24px 48px -16px rgba(15, 23, 42, 0.18), 0 8px 16px -8px rgba(15, 23, 42, 0.08)",
                        }}
                        onMouseEnter={cancelClose}
                        onMouseLeave={scheduleClose}
                      >
                        <div className={`p-5 lg:p-6 grid gap-x-6 gap-y-2 ${menu.columns.length === 1 ? "grid-cols-1" : menu.columns.length === 2 ? "grid-cols-2" : "grid-cols-3"}`}>
                          {menu.columns.map((col, ci) => (
                            <div key={col.heading ?? `col-${ci}`} className="min-w-0">
                              {col.heading && (
                                <h3 className="flex items-center gap-2 font-display text-[11px] font-bold uppercase tracking-[0.14em] mb-3 pb-2 border-b border-border/60" style={{ color: BRAND_INK }}>
                                  <span
                                    aria-hidden="true"
                                    className="inline-block w-1.5 h-1.5 rounded-full"
                                    style={{ backgroundColor: BRAND_ACCENT }}
                                  />
                                  <span>{col.heading}</span>
                                </h3>
                              )}
                              <ul className="flex flex-col gap-0.5">
                                {col.items.map((item) => (
                                  <li key={item.href + item.label}>
                                    <Link
                                      href={item.href as never}
                                      role="menuitem"
                                      onClick={() => setOpenKey(null)}
                                      className="group flex items-center justify-between gap-3 px-2.5 py-2 rounded-md font-body text-[13px] font-medium text-foreground/75 hover:text-brand-pink hover:bg-brand-pink/10 transition-all"
                                    >
                                      <span className="truncate">{item.label}</span>
                                      <ArrowRight
                                        className="w-3.5 h-3.5 flex-shrink-0 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
                                        style={{ color: BRAND_ACCENT }}
                                        aria-hidden="true"
                                      />
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                        {menu.href && (
                          <Link
                            href={menu.href}
                            onClick={() => setOpenKey(null)}
                            className="group flex items-center justify-between gap-3 px-6 py-3 border-t border-border/60 bg-[#0E2958]/[0.03] font-body text-[12px] font-semibold uppercase tracking-[0.08em] text-[#0E2958] hover:bg-[#E0156F]/[0.08] transition-colors"
                          >
                            <span>View all {menu.label}</span>
                            <ArrowRight
                              className="w-4 h-4 flex-shrink-0 group-hover:translate-x-0.5 transition-transform"
                              style={{ color: BRAND_ACCENT }}
                              aria-hidden="true"
                            />
                          </Link>
                        )}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="hidden lg:flex items-center gap-2 self-center">
              <button
                type="button"
                onClick={openBookDialog}
                className="font-body text-[12px] xl:text-[12.5px] font-semibold uppercase tracking-[0.05em] xl:tracking-[0.06em] whitespace-nowrap text-white px-4 xl:px-5 py-2.5 transition-opacity hover:opacity-90 rounded-full bg-brand-pink"
              >
                Book an Appointment
              </button>
            </div>

            <div className="flex lg:hidden items-center gap-2 self-center">
              <button
                type="button"
                onClick={openBookDialog}
                className="hidden sm:inline-flex font-body text-[11.5px] font-semibold uppercase tracking-[0.05em] text-white px-3.5 py-2 rounded-full bg-brand-pink"
              >
                Book
              </button>
              <button
                onClick={() => setMobileOpen((v) => !v)}
                className="p-2 text-foreground"
                aria-label="Toggle menu"
                aria-expanded={mobileOpen}
                type="button"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </nav>

        {mobileOpen && (
          <div className="lg:hidden bg-background border-t border-border max-h-[calc(100vh-72px)] overflow-y-auto">
            <div className="container py-4">
              {MAIN_MENUS.map((menu) => {
                const expanded = mobileExpandedKey === menu.key;
                return (
                  <div key={menu.key} className="border-b border-border/60">
                    <button
                      type="button"
                      onClick={() => setMobileExpandedKey(expanded ? null : menu.key)}
                      aria-expanded={expanded}
                      className="w-full flex items-center justify-between py-3.5 font-body text-[14px] font-semibold uppercase tracking-[0.06em] text-foreground"
                    >
                      <span>{menu.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${expanded ? "rotate-180" : ""}`}
                        style={{ color: BRAND_ACCENT }}
                        aria-hidden="true"
                      />
                    </button>
                    {expanded && (
                      <div className="pb-3 pl-1 pt-1 space-y-3">
                        {menu.columns.map((col, ci) => (
                          <div key={col.heading ?? `mcol-${ci}`}>
                            {col.heading && (
                              <p className="font-display text-[11.5px] font-bold text-foreground/70 uppercase tracking-[0.10em] mb-1.5">
                                {col.heading}
                              </p>
                            )}
                            <ul>
                              {col.items.map((item) => (
                                <li key={item.href + item.label}>
                                  <Link
                                    href={item.href as never}
                                    onClick={() => setMobileOpen(false)}
                                    className="flex items-center justify-between py-2 font-body text-[13.5px] text-foreground/82"
                                  >
                                    <span>{item.label}</span>
                                    <ArrowRight
                                      className="w-3.5 h-3.5 opacity-70"
                                      style={{ color: BRAND_ACCENT }}
                                      aria-hidden="true"
                                    />
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="pt-4 mb-2">
                <p className="font-body text-[11px] uppercase tracking-[0.12em] text-foreground/55 mb-2">
                  More
                </p>
                <ul>
                  {TOP_LINKS.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href as never}
                        onClick={() => setMobileOpen(false)}
                        className="block py-2.5 font-body text-[14px] text-foreground/80 border-b border-border/40"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openBookDialog();
                }}
                className="block w-full text-center font-body text-[13px] font-semibold uppercase tracking-[0.06em] text-white py-3.5 mt-5 rounded-full bg-brand-pink"
              >
                Book an Appointment
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default Navbar;
