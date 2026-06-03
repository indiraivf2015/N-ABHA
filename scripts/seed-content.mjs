import fs from "fs";
import path from "path";

const root = "content";
const meta = {
  datePublished: "1995-01-01",
  dateModified: "2026-05-01",
  lastReviewedBy: "Dr. Bani Kumar Mitra, FRCOG",
  author: "Abha Surgy Centre Medical Team",
};

const treatments = [
  { slug: "ivf", title: "IVF in Kolkata", priceFrom: "₹1.4L", summary: "In vitro fertilisation with transparent, itemised pricing.", answerFirst: "IVF at Abha Surgy Centre starts from ₹1.4L per cycle. As a family-led Kolkata practice since 1995, we offer in-house embryology, diagnostics, and counselling with no bundled packages or upsells — only what your tests and history call for." },
  { slug: "iui-icsi", title: "IUI & ICSI in Kolkata", priceFrom: "₹18K", summary: "Intrauterine insemination and intracytoplasmic sperm injection.", answerFirst: "IUI and ICSI at Abha Surgy Centre start from ₹18K. Our consultants recommend the approach that fits your diagnosis, with transparent pricing and reports often available within 48 hours from our on-site lab." },
  { slug: "icsi", title: "ICSI in Kolkata", priceFrom: "₹18K", summary: "Intracytoplasmic sperm injection for male factor and complex cases.", answerFirst: "ICSI at Abha Surgy Centre is offered from ₹18K as part of a tailored plan. Our embryology team, led by Dr. Konkon Das Mitra, among India's earliest clinical embryologists, performs ICSI in our Kolkata lab." },
  { slug: "egg-freezing", title: "Egg Freezing in Kolkata", priceFrom: "₹85K", summary: "Preserve fertility for future family planning.", answerFirst: "Egg freezing at Abha Surgy Centre starts from ₹85K, including stimulation, retrieval, and first-year storage guidance. We explain every step before you proceed — no packages, no upsells." },
  { slug: "embryo-freezing", title: "Embryo Freezing in Kolkata", priceFrom: "₹85K", summary: "Cryopreserve embryos for future transfer.", answerFirst: "Embryo freezing at Abha Surgy Centre starts from ₹85K. Frozen embryo transfer (FET) can be planned when you are ready, with the same consultant team who knows your history." },
  { slug: "pcod-pcos", title: "PCOD / PCOS Care in Kolkata", priceFrom: "Consult ₹900", summary: "Specialist-led PCOS and ovulatory disorder care.", answerFirst: "PCOD and PCOS consultations at Abha Surgy Centre are ₹900. We focus on folliculometry, lifestyle, and fertility planning with the same doctor from first visit through treatment." },
  { slug: "fertility-testing", title: "Fertility Testing in Kolkata", priceFrom: "Reports in 48 hrs", summary: "Comprehensive diagnostics under one roof.", answerFirst: "Fertility testing at Abha Surgy Centre delivers reports within 48 hours from our on-site diagnostics. Couples receive a clear, itemised plan — not a pre-bundled package." },
  { slug: "menopause", title: "Menopause Care in Kolkata", summary: "Menopausal support and gynaecological care.", answerFirst: "Menopause care at Abha Surgy Centre is provided by senior consultants including Dr. Rekha Maity, with experience in menopausal support and adolescent-to-adult gynaecology across three decades in Kolkata." },
  { slug: "donor-programmes", title: "Donor Programmes", summary: "Donor egg and related programmes with transparent counselling.", answerFirst: "Donor programmes at Abha Surgy Centre are discussed only after full counselling and medical review. We do not upsell — your consultant recommends donor options only when clinically appropriate." },
];

const doctors = [
  { slug: "bani-kumar-mitra", name: "Dr. Bani Kumar Mitra", credentials: "FRCOG · DNBE · DGO · MBBS", role: "Founder & Chief Consultant", yearsExperience: "35+ years", bio: "Pioneered IVF in Eastern India in 2005.", answerFirst: "Dr. Bani Kumar Mitra, FRCOG, is Founder and Chief Consultant at Abha Surgy Centre, Kolkata. He pioneered IVF in Eastern India in 2005 and has led the practice for over 35 years." },
  { slug: "konkon-das-mitra", name: "Dr. Konkon Das Mitra", credentials: "M. Embryology · MBBS", role: "Director, IVF Programme", yearsExperience: "30+ years", bio: "Among India's earliest clinical embryologists — trained under Arif Bongso, Singapore.", answerFirst: "Dr. Konkon Das Mitra directs the IVF programme at Abha Surgy Centre. A clinical embryologist with 30+ years of experience, she trained under Arif Bongso in Singapore." },
  { slug: "rekha-maity", name: "Dr. Rekha Maity", credentials: "MBBS", role: "Senior Consultant", yearsExperience: "20+ years", bio: "Adolescent care, folliculometry, menopausal support.", answerFirst: "Dr. Rekha Maity is Senior Consultant at Abha Surgy Centre, with 20+ years in adolescent care, folliculometry, and menopausal support in Kolkata." },
  { slug: "sourav-bhuin", name: "Dr. Sourav Bhuin", credentials: "MS (Obs & Gyn) · MBBS", role: "Consultant Gynaecology", yearsExperience: "12+ years", bio: "OPU, FET, hydrotubation.", answerFirst: "Dr. Sourav Bhuin is Consultant Gynaecologist at Abha Surgy Centre, specialising in OPU, FET, and hydrotubation with 12+ years of experience." },
  { slug: "nilotpal-roy", name: "Dr. Nilotpal Roy", credentials: "MS (Obs & Gyn) · MBBS", role: "Consultant Obstetrician", yearsExperience: "20 years", bio: "High-risk pregnancies, TLH.", answerFirst: "Dr. Nilotpal Roy is Consultant Obstetrician at Abha Surgy Centre, with 20 years in high-risk pregnancies and advanced gynaecological surgery." },
];

const centres = [
  { slug: "gariahat", name: "Abha Surgy — Gariahat", answerFirst: "Abha Surgy Centre, Gariahat, Kolkata offers family-led IVF and gynaecology with the same clinical standards as our Behala centre. Call +91 98310 95626 for appointments." },
  { slug: "behala", name: "Abha Surgy — Behala", answerFirst: "Abha Surgy Centre, Behala, Kolkata provides IVF, ICSI, diagnostics, and counselling under one roof. Walk-ins welcome Mon–Sat; call +91 98310 95626." },
];

const stories = [
  { slug: "saswati-pradip-majhi", couple: "Saswati & Pradip Majhi", location: "Kolkata", treatment: "IVF · 2024", year: "2024", quote: "Two failed cycles elsewhere. The third try, here, was different — they explained every protocol before we signed anything. Our son turned one last month." },
  { slug: "koyel-utsav-basu", couple: "Koyel Bose & Utsav Basu", location: "Kolkata", treatment: "Twin pregnancy · 2023", year: "2023", quote: "We'd made peace with never being parents. Dr. Konkon asked us to give it one more try — carefully this time. We have two daughters now." },
  { slug: "suparna-debayan-dhaka", couple: "Suparna & Debayan Mitra", location: "Dhaka", treatment: "ICSI · 2023", year: "2023", quote: "Flew in from Dhaka, nervous about everything. They handled the visa letter, picked us up from the station, and spoke to my mother in Bangla." },
];

function write(dir, slug, fm, body) {
  const dirPath = path.join(root, dir);
  fs.mkdirSync(dirPath, { recursive: true });
  const yaml = Object.entries(fm).map(([k, v]) => `${k}: "${String(v).replace(/"/g, '\\"')}"`).join("\n");
  fs.writeFileSync(path.join(dirPath, `${slug}.mdx`), `---\n${yaml}\n---\n\n${body}\n`);
}

for (const t of treatments) {
  write("treatments", t.slug, {
    slug: t.slug,
    title: `${t.title} · Abha Surgy Centre`,
    description: t.summary,
    summary: t.summary,
    answerFirst: t.answerFirst,
    ...(t.priceFrom ? { priceFrom: t.priceFrom } : {}),
    ...meta,
  }, `## Overview\n\n${t.summary}\n\n## What to expect\n\nYour consultant explains each step before you proceed. Diagnostics and embryology are on-site at our Kolkata centres.\n`);
}

for (const d of doctors) {
  write("doctors", d.slug, {
    slug: d.slug,
    title: `${d.name} · Abha Surgy Centre`,
    description: d.bio,
    name: d.name,
    credentials: d.credentials,
    role: d.role,
    bio: d.bio,
    answerFirst: d.answerFirst,
    yearsExperience: d.yearsExperience,
    datePublished: meta.datePublished,
    dateModified: meta.dateModified,
    lastReviewedBy: meta.lastReviewedBy,
  }, `## About ${d.name}\n\n${d.bio}\n`);
}

for (const c of centres) {
  write("centres", c.slug, {
    slug: c.slug,
    title: `${c.name} · Abha Surgy Centre`,
    description: `IVF and gynaecology centre in ${c.name}, Kolkata.`,
    name: c.name,
    answerFirst: c.answerFirst,
    datePublished: meta.datePublished,
    dateModified: meta.dateModified,
    lastReviewedBy: meta.lastReviewedBy,
  }, `## Visiting ${c.name}\n\nMon–Sat appointments. Gariahat and Behala share the same family-led standard of care.\n`);
}

for (const s of stories) {
  write("stories", s.slug, {
    slug: s.slug,
    title: `${s.couple} — Patient Story`,
    description: s.quote.slice(0, 160),
    couple: s.couple,
    location: s.location,
    treatment: s.treatment,
    year: s.year,
    quote: s.quote,
    datePublished: meta.datePublished,
    dateModified: meta.dateModified,
  }, `> "${s.quote}"\n\n— ${s.couple}, ${s.location}\n`);
}

write("blog", "types-of-infertility", {
  slug: "types-of-infertility",
  title: "Types of Infertility: Causes, Diagnosis & Treatment",
  description: "Primary, secondary, and unexplained infertility — causes, diagnosis, and treatment options.",
  summary: "Understand the three main types of infertility and your next steps.",
  answerFirst: "Infertility is classified as primary (no prior pregnancy), secondary (difficulty after a prior pregnancy), or unexplained (no clear cause after testing). At Abha Surgy Centre, Kolkata, diagnosis starts with history, blood tests, and imaging — often with reports within 48 hours on-site.",
  category: "Patient Education",
  readTime: "12 min read",
  ...meta,
}, `## Introduction\n\nThis guide explains primary, secondary, and unexplained infertility.\n\n## Primary infertility\n\nWhen a couple has never achieved pregnancy after 12+ months of trying.\n\n## Secondary infertility\n\nWhen pregnancy was achieved before but not again.\n\n## Unexplained infertility\n\nWhen tests do not show an obvious cause — treatment is still possible.\n`);

console.log("Content seeded.");
