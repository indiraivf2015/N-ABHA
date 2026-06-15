"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Search, ChevronDown, ArrowRight, MapPin, Award } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ScrollDots } from "@/components/home/ScrollDots";

const DOCTORS = [
  {
    slug: "bani-kumar-mitra",
    name: "Dr Bani Kumar Mitra",
    title: "Founder · Chief Consultant",
    qualifications: "FRCOG · DNBE · DGO · MBBS",
    experience: "35+ years",
    photo: "/doctors/DrBani.jpg",
    centre: "Gariahat",
  },
  {
    slug: "konkan-das-mitra",
    name: "Dr Konkon Das Mitra",
    title: "Co-Founder · IVF Programme",
    qualifications: "M. Embryology · MBBS",
    experience: "30+ years",
    photo: "/doctors/Konkana.jpg",
    centre: "Gariahat",
  },
  {
    slug: "sourav-bhuin",
    name: "Dr Sourav Bhuin",
    title: "Consultant",
    qualifications: "MS (Obs & Gyn) · MBBS",
    experience: "12+ years",
    photo: "/doctors/Sourav.jpg",
    centre: "Gariahat & Behala",
  },
  {
    slug: "nilotpal-roy",
    name: "Dr Nilotpal Roy",
    title: "Consultant",
    qualifications: "MS (Obs & Gyn) · MBBS",
    experience: "20 years",
    photo: "/doctors/Nilotpal.jpg",
    centre: "Behala",
  },
] as const;

const FindADoctorLite = () => {
  const t = useTranslations("findDoctor");
  const [specialty, setSpecialty] = useState("");
  const [centre, setCentre] = useState("");
  const scrollerRef = useRef<HTMLUListElement>(null);

  return (
    <section id="doctors" className="bg-muted/40 border-y border-border">
      <div className="container py-16 lg:py-24">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 lg:mb-12">
          <p className="font-body text-[11px] uppercase tracking-[0.22em] text-brand-pink font-semibold mb-3">
            {t("eyebrow")}
          </p>
          <h2 className="font-display text-[30px] sm:text-[36px] lg:text-[42px] leading-[1.1] tracking-[-0.02em] font-bold text-foreground">
            {t("title")}
          </h2>
          <p className="font-body text-[15px] lg:text-[16px] text-muted-foreground mt-3 leading-relaxed">
            {t("subtitle")}
          </p>
        </div>

        {/* Search bar — premium card */}
        <form
          className="bg-white rounded-2xl p-3 lg:p-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2.5 mb-10 lg:mb-12 max-w-4xl mx-auto"
          onSubmit={(e) => e.preventDefault()}
          style={{
            boxShadow:
              "0 16px 36px -18px rgba(15, 23, 42, 0.18), 0 4px 12px -6px rgba(15, 23, 42, 0.06)",
            border: "1px solid rgba(15, 23, 42, 0.06)",
          }}
        >
          <div className="sm:col-span-5 relative">
            <Search
              className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="search"
              placeholder={t("filters.searchPlaceholder")}
              aria-label={t("filters.searchPlaceholder")}
              className="w-full h-12 bg-muted/40 border border-transparent rounded-xl pl-11 pr-4 font-body text-[14px] focus:outline-none focus:bg-white focus:border-brand-pink/40 focus:ring-2 focus:ring-brand-pink/15 transition-all"
            />
          </div>
          <div className="sm:col-span-3 relative">
            <select
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
              aria-label={t("filters.specialty")}
              className="w-full h-12 appearance-none bg-muted/40 border border-transparent rounded-xl px-4 pr-10 font-body text-[14px] text-foreground focus:outline-none focus:bg-white focus:border-brand-pink/40 focus:ring-2 focus:ring-brand-pink/15 transition-all cursor-pointer"
            >
              <option value="">{t("filters.specialty")}</option>
              <option value="reproductive-medicine">{t("filters.specialties.reproductiveMedicine")}</option>
              <option value="gynaecology">{t("filters.specialties.gynaecology")}</option>
              <option value="embryology">{t("filters.specialties.embryology")}</option>
              <option value="andrology">{t("filters.specialties.andrology")}</option>
            </select>
            <ChevronDown
              className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
              aria-hidden="true"
            />
          </div>
          <div className="sm:col-span-2 relative">
            <select
              value={centre}
              onChange={(e) => setCentre(e.target.value)}
              aria-label={t("filters.centre")}
              className="w-full h-12 appearance-none bg-muted/40 border border-transparent rounded-xl px-4 pr-10 font-body text-[14px] text-foreground focus:outline-none focus:bg-white focus:border-brand-pink/40 focus:ring-2 focus:ring-brand-pink/15 transition-all cursor-pointer"
            >
              <option value="">{t("filters.centre")}</option>
              <option value="gariahat">Gariahat</option>
              <option value="behala">Behala</option>
            </select>
            <ChevronDown
              className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
              aria-hidden="true"
            />
          </div>
          <button
            type="submit"
            className="sm:col-span-2 h-12 rounded-xl text-white font-display text-[14px] font-semibold tracking-tight transition-all hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 bg-gradient-to-br from-brand-pink to-brand-pink-deep"
            style={{
              boxShadow:
                "0 8px 20px -8px rgba(224, 21, 111, 0.55), 0 2px 6px -2px rgba(224, 21, 111, 0.35)",
            }}
          >
            <Search className="w-4 h-4" strokeWidth={2.25} aria-hidden="true" />
            <span>{t("filters.search")}</span>
          </button>
        </form>

        {/* Doctor cards — horizontal snap-scroll on mobile/tablet so the
            four photos can breathe at full size; grid kicks in at lg. */}
        <ul
          ref={scrollerRef}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 no-scrollbar lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:mx-0 lg:px-0 lg:pb-0 lg:snap-none"
        >
          {DOCTORS.map((d) => (
            <li
              key={d.slug}
              className="group snap-start shrink-0 w-[82%] sm:w-[55%] md:w-[40%] lg:w-auto"
            >
              <Link
                href={`/doctors/${d.slug}` as never}
                className="block bg-white rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 h-full flex flex-col"
                style={{
                  boxShadow:
                    "0 10px 24px -14px rgba(15, 23, 42, 0.14), 0 2px 6px -2px rgba(15, 23, 42, 0.05)",
                  border: "1px solid rgba(15, 23, 42, 0.05)",
                }}
              >
                {/* Photo — wrapped in soft pink frame to harmonize with brand */}
                <div
                  className="relative aspect-[4/5] overflow-hidden"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(252, 228, 238, 0.55) 0%, rgba(252, 228, 238, 0.20) 100%)",
                  }}
                >
                  <Image
                    src={d.photo}
                    alt={d.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  {/* Soft top gradient to mute the harsh red photo backgrounds */}
                  <div
                    className="absolute inset-0 pointer-events-none mix-blend-soft-light"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(252, 228, 238, 0.45) 0%, transparent 30%, transparent 70%, rgba(252, 228, 238, 0.35) 100%)",
                    }}
                    aria-hidden="true"
                  />
                  {/* Centre pill — sits on photo */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-white/95 backdrop-blur-sm rounded-full pl-2 pr-3 py-1">
                    <MapPin
                      className="w-3 h-3 text-brand-pink"
                      strokeWidth={2.25}
                      aria-hidden="true"
                    />
                    <span className="font-body text-[10.5px] font-semibold uppercase tracking-[0.10em] text-foreground">
                      {d.centre}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-5 flex flex-col flex-1">
                  <p className="font-body text-[10.5px] uppercase tracking-[0.18em] mb-2 font-semibold text-brand-pink">
                    {d.title}
                  </p>
                  <h3 className="font-display text-[17px] lg:text-[18px] font-bold tracking-tight leading-snug text-foreground">
                    {d.name}
                  </h3>
                  <p className="font-body text-[12px] text-muted-foreground mt-2 leading-snug">
                    {d.qualifications}
                  </p>

                  {/* Footer row */}
                  <div className="mt-auto pt-4 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-body text-[11.5px] font-medium text-foreground/70">
                      <Award
                        className="w-3.5 h-3.5 text-brand-pink"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span className="tabular-nums">{d.experience}</span>
                    </span>
                    <ArrowRight
                      className="w-4 h-4 transition-all duration-300 group-hover:translate-x-1 text-brand-pink"
                      strokeWidth={2.25}
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <ScrollDots
          containerRef={scrollerRef}
          count={DOCTORS.length}
          label="Doctor cards"
        />

        {/* Footer */}
        <div className="mt-10 lg:mt-12 flex flex-wrap items-center justify-between gap-4">
          <p className="font-body text-[13.5px] text-muted-foreground">
            {t("countNote")}
          </p>
          <Link
            href="/doctors"
            className="group inline-flex items-center gap-2 font-body text-[12px] uppercase tracking-[0.14em] font-semibold transition-colors text-brand-pink hover:text-brand-pink-deep"
          >
            <span className="underline underline-offset-4 decoration-2">
              {t("viewAll")}
            </span>
            <ArrowRight
              className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FindADoctorLite;
