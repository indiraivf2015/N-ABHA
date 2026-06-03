"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Clock, Calendar, BookOpen, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const tableOfContents = [
  { label: "Introduction", id: "introduction" },
  { label: "Primary Infertility", id: "primary-infertility" },
  { label: "Secondary Infertility", id: "secondary-infertility" },
  { label: "Unexplained Infertility", id: "unexplained-infertility" },
  { label: "Diagnosis and Testing", id: "diagnosis-and-testing" },
  { label: "Conclusion", id: "conclusion" },
];

const BlogArticle = () => {
  const [activeSection, setActiveSection] = useState("introduction");
  const [tocOpen, setTocOpen] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-100px 0px -60% 0px" }
    );
    tableOfContents.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        {/* Hero / Overview Banner */}
        <section className="bg-gradient-to-b from-primary-pale via-primary-pale/50 to-background border-b border-border">
          <div className="container py-10 lg:py-16">
            <Link href="/" className="inline-flex items-center gap-1.5 text-sm font-body text-muted-foreground hover:text-primary transition-colors mb-6 group">
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
              Back to Home
            </Link>

            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
              <div className="flex items-center gap-2 mb-4">
                <span className="font-body text-xs px-3 py-1 rounded-pill bg-primary text-primary-foreground font-medium">Patient Education</span>
                <span className="font-body text-xs px-3 py-1 rounded-pill bg-muted text-muted-foreground font-medium">Fertility Guide</span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-foreground leading-tight max-w-3xl text-balance">
                Types of Infertility: Causes, Diagnosis & Treatment
              </h1>

              <div className="flex flex-wrap items-center gap-4 mt-4 font-body text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5"><BookOpen className="w-4 h-4" /> Abha Surgy Centre Medical Team</span>
                <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> 12 min read</span>
                <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> March 2026</span>
              </div>
            </motion.div>

            {/* Overview box */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="mt-8 grid lg:grid-cols-[200px_1fr] gap-0 bg-card rounded-2xl border border-border shadow-soft overflow-hidden"
            >
              <div className="bg-muted/60 flex items-center justify-center p-6 lg:border-r border-border">
                <h2 className="font-display text-xl font-bold text-foreground">Overview</h2>
              </div>
              <div className="p-6 lg:p-8 space-y-3">
                <p className="font-body text-sm text-foreground leading-[1.85]">
                  This article is designed to help you understand the three main types of infertility — <strong>primary, secondary, and unexplained</strong> — so that you can take the right steps toward starting or growing your family.
                </p>
                <p className="font-body text-sm text-foreground leading-[1.85]">
                  You'll learn what each type means, the possible causes behind them, and the early signs that indicate it's time to seek medical help. Whether you're trying to conceive for the first time or facing challenges after a previous pregnancy, this guide walks you through what could be affecting your fertility.
                </p>
                <p className="font-body text-sm text-foreground leading-[1.85]">
                  It also explains the diagnostic tests used by specialists and the treatment options available to support your journey. From lifestyle changes to <span className="text-primary font-medium">advanced treatments</span> like IUI and IVF, you'll gain insights on how to move forward with confidence.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Content + Sidebar */}
        <section className="py-12 lg:py-16">
          <div className="container">
            <div className="grid lg:grid-cols-[1fr_300px] gap-10 items-start">

              {/* Article Body */}
              <motion.article
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.15 }}
                className="max-w-none order-2 lg:order-1"
              >
                {/* Introduction */}
                <div id="introduction" className="mb-12">
                  <h2 className="font-display text-2xl lg:text-3xl font-bold text-foreground mb-5">Introduction</h2>
                  <div className="space-y-4 font-body text-[15px] text-foreground leading-[1.9]">
                    <p>Infertility is a medical condition, and it is diagnosed when a couple has been trying to conceive but is facing failure, without a known medical intervention (for either partner), for over a year or longer.</p>
                    <p><span className="text-primary font-medium">Infertility</span> can affect men or women, or both, and is the result of some type of health concern or lifestyle issue. Early diagnosis is crucial for effective treatment.</p>
                    <p>Identifying the cause of infertility allows healthcare providers to customise treatment plans to the specific needs of the individual or couple.</p>
                    <p>Understanding the different <strong>types of infertility</strong> is essential because each type may require a unique diagnostic approach and treatment.</p>
                  </div>
                </div>

                {/* Primary Infertility */}
                <ContentSection
                  id="primary-infertility"
                  title="Primary Infertility"
                  description="Primary infertility refers to couples who have never been able to conceive despite having regular unprotected intercourse for at least one year."
                  items={[
                    { title: "Ovulation Disorders", text: "Conditions like PCOS or hypothalamic dysfunction can prevent the regular release of eggs." },
                    { title: "Tubal Blockage", text: "Blocked or damaged fallopian tubes prevent the egg from meeting sperm." },
                    { title: "Endometriosis", text: "Tissue similar to the uterine lining grows outside the uterus, affecting fertility." },
                    { title: "Male Factor", text: "Low sperm count, poor motility, or abnormal morphology contribute to difficulty conceiving." },
                    { title: "Uterine Abnormalities", text: "Fibroids, polyps, or structural anomalies can interfere with implantation." },
                  ]}
                />

                {/* Secondary Infertility */}
                <ContentSection
                  id="secondary-infertility"
                  title="Secondary Infertility"
                  description="Secondary infertility occurs when a couple who has previously conceived naturally is unable to conceive again. It can be just as emotionally challenging as primary infertility."
                  items={[
                    { title: "Age-Related Decline", text: "As women age, egg quality and quantity naturally decrease, especially after 35." },
                    { title: "Hormonal Changes", text: "Post-pregnancy hormonal shifts or new conditions like thyroid disorders can affect fertility." },
                    { title: "Weight Changes", text: "Significant weight gain or loss after a previous pregnancy can disrupt ovulation." },
                    { title: "New Medical Conditions", text: "Conditions developed after the first pregnancy, such as PCOS or endometriosis, can impact fertility." },
                    { title: "Partner-Related Factors", text: "Changes in the male partner's sperm quality due to age, lifestyle, or health conditions." },
                  ]}
                />

                {/* Unexplained Infertility */}
                <div id="unexplained-infertility" className="mb-14">
                  <h2 className="font-display text-2xl lg:text-3xl font-bold text-foreground mb-5">Unexplained Infertility</h2>
                  <p className="font-body text-[15px] text-foreground leading-[1.9] mb-6">
                    There are many reasons for unexplained infertility, although standard fertility tests may not identify any obvious problems.
                  </p>

                  <h3 className="font-display text-lg font-bold text-foreground mb-4">Possible Factors</h3>
                  <div className="grid sm:grid-cols-2 gap-3 mb-10">
                    {[
                      { title: "Mild Hormonal Imbalances", text: "Minor disruptions in hormone levels can cause disruption in ovulation or implantation that won't show up on a standard fertility test." },
                      { title: "Reduced Egg or Sperm Quality", text: "Sperm or eggs may appear normal but may not reach the stage of a healthy embryo, travel to the egg, or fertilise the egg." },
                      { title: "Stress & Mental Health", text: "Both mild and severe forms of stress and anxiety can affect stress hormones, which in turn may affect ovulation and impact fertility." },
                      { title: "Endometrial Receptivity Issues", text: "The uterine lining may not be sufficiently ready for embryo implantation, despite ovulation and fertilisation proceeding normally." },
                      { title: "Subtle Tubal Dysfunction", text: "The fallopian tubes may be clearly shown as open on imaging, but their ineffective operation may affect egg or embryo development." },
                      { title: "Lifestyle Influences", text: "Factors like excessive caffeine or alcohol intake, lack of exercise, smoking, or being underweight or overweight may contribute to fertility challenges." },
                    ].map((item) => (
                      <div key={item.title} className="bg-card rounded-xl border border-border p-4 hover:shadow-soft transition-shadow duration-300">
                        <p className="font-body text-sm font-semibold text-foreground mb-1">{item.title}</p>
                        <p className="font-body text-sm text-muted-foreground leading-relaxed">{item.text}</p>
                      </div>
                    ))}
                  </div>

                  <h3 className="font-display text-lg font-bold text-foreground mb-4">What Can Be Done</h3>
                  <div className="space-y-3">
                    {[
                      { title: "Lifestyle Modifications", text: "Lifestyle changes include achieving a healthy weight, quitting smoking, and reducing alcohol and/or caffeine consumption." },
                      { title: "Ovulation Tracking", text: "Monitoring ovulation via ovulation kits, apps, or basal body temperature." },
                      { title: "Timed Intercourse", text: "Synchronised sexual activity according to anticipated ovulation windows." },
                      { title: "Fertility Treatments", text: "After a year of trying, fertility therapies like IUI (Intrauterine Insemination) and IVF (In Vitro Fertilisation) are frequently recommended." },
                    ].map((item, i) => (
                      <div key={item.title} className="flex gap-4 items-start bg-primary-pale/50 rounded-xl p-4">
                        <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground font-display font-bold text-sm flex items-center justify-center">{i + 1}</span>
                        <div>
                          <p className="font-body text-sm font-semibold text-foreground">{item.title}</p>
                          <p className="font-body text-sm text-muted-foreground leading-relaxed">{item.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Diagnosis and Testing */}
                <div id="diagnosis-and-testing" className="mb-14">
                  <h2 className="font-display text-2xl lg:text-3xl font-bold text-foreground mb-5">Diagnosis and Testing</h2>
                  <p className="font-body text-[15px] text-foreground leading-[1.9] mb-4">
                    The process of determining the type of infertility and the best route of therapy begins with a proper diagnosis.
                  </p>
                  <p className="font-body text-[15px] text-foreground leading-[1.9] mb-6">
                    The reason for infertility may also be discovered by a medical history, physical examination, and specialised testing. Here are some common diagnostic tools used by fertility specialists:
                  </p>

                  <div className="space-y-3">
                    {[
                      { icon: "🩸", title: "Hormonal Blood Tests", text: "These tests measure important reproductive hormones — FSH, LH, AMH and thyroid hormones — crucial to ovulation in a regular menstrual cycle." },
                      { icon: "🔬", title: "Semen Analysis", text: "Tests sperm, including count, shape (morphology), and movement (motility), to see if there is a male factor fertility issue." },
                      { icon: "📷", title: "Transvaginal Ultrasound", text: "This procedure provides detailed images of the ovaries and uterus, allowing for the identification of cysts, fibroids, or abnormalities of the uterine lining." },
                      { icon: "📐", title: "Hysterosalpingography (HSG)", text: "An X-ray procedure helps confirm that the fallopian tubes are patent and the uterine cavity is normal." },
                      { icon: "🧪", title: "Advanced Fertility Testing", text: "A fertility doctor may recommend more testing, such as an endometrial biopsy or laparoscopy, if the infertility cannot be explained." },
                    ].map((item) => (
                      <div key={item.title} className="flex gap-4 items-start bg-card rounded-xl border border-border p-5 hover:shadow-soft transition-shadow duration-300">
                        <span className="text-2xl flex-shrink-0 mt-0.5">{item.icon}</span>
                        <div>
                          <p className="font-display text-base font-bold text-foreground mb-1">{item.title}</p>
                          <p className="font-body text-sm text-muted-foreground leading-relaxed">{item.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="font-body text-[15px] text-foreground leading-[1.9] mt-5">
                    Consulting a fertility specialist after testing allows for prompt decision-making regarding additional treatment and the precise interpretation of the results.
                  </p>
                </div>

                {/* Conclusion */}
                <div id="conclusion" className="mb-10">
                  <h2 className="font-display text-2xl lg:text-3xl font-bold text-foreground mb-5">Conclusion</h2>
                  <div className="bg-gradient-to-br from-primary-pale to-muted/50 rounded-2xl p-6 lg:p-8 border border-border">
                    <p className="font-body text-[15px] text-foreground leading-[1.9] mb-4">
                      The first step to finding a solution is determining the type of infertility you are dealing with. All types of infertility, including primary, secondary, and unexplained infertility, have their own set of challenges as well as treatments.
                    </p>
                    <p className="font-body text-[15px] text-foreground leading-[1.9]">
                      Many couples are now able to conceive and raise a family because of advancements in fertility research. If you start early with personalised guidance and intervention from fertility specialists, then you can achieve parenthood early.
                    </p>
                  </div>
                </div>

                {/* Bottom CTA */}
                <div className="bg-gradient-to-r from-primary to-primary-light rounded-2xl p-6 lg:p-8 text-primary-foreground text-center">
                  <p className="font-display text-xl lg:text-2xl font-bold mb-2">Ready to Take the First Step?</p>
                  <p className="font-body text-sm opacity-90 mb-5 max-w-lg mx-auto">
                    Book a free consultation with our fertility experts. Every journey starts with a conversation.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <a href="tel:+919831095626" className="inline-flex items-center justify-center gap-2 bg-card text-primary font-body font-semibold text-sm py-3 px-6 rounded-pill hover:shadow-lg transition-shadow">
                      📞 Call +91 98310 95626
                    </a>
                    <a href="/#consult" className="inline-flex items-center justify-center gap-2 bg-primary-foreground/20 text-primary-foreground font-body font-semibold text-sm py-3 px-6 rounded-pill border border-primary-foreground/30 hover:bg-primary-foreground/30 transition-colors">
                      Book Free Consultation →
                    </a>
                  </div>
                </div>
              </motion.article>

              {/* Sticky Table of Contents Sidebar */}
              <motion.aside
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="order-1 lg:order-2 lg:sticky lg:top-24"
              >
                <div className="bg-primary-pale rounded-2xl border border-border overflow-hidden shadow-soft">
                  <button
                    onClick={() => setTocOpen(!tocOpen)}
                    className="w-full flex items-center justify-between px-5 py-4 bg-primary/10"
                  >
                    <h3 className="font-display text-sm font-bold text-foreground uppercase tracking-wide">Table of Contents</h3>
                    <ChevronRight className={`w-4 h-4 text-muted-foreground transition-transform duration-200 ${tocOpen ? "rotate-90" : ""}`} />
                  </button>
                  {tocOpen && (
                    <nav className="px-4 py-3 space-y-0.5">
                      {tableOfContents.map(({ label, id }) => (
                        <a
                          key={id}
                          href={`#${id}`}
                          className={`flex items-center gap-2 text-sm font-body px-3 py-2.5 rounded-lg transition-all duration-200 ${
                            activeSection === id
                              ? "bg-primary text-primary-foreground font-semibold"
                              : "text-muted-foreground hover:text-foreground hover:bg-card"
                          }`}
                        >
                          <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 bg-current opacity-60" />
                          {label}
                        </a>
                      ))}
                    </nav>
                  )}
                </div>

                {/* CTA card */}
                <div className="mt-5 bg-gradient-to-br from-primary to-primary-light rounded-2xl p-5 text-primary-foreground hidden lg:block">
                  <p className="font-display text-base font-bold mb-2">Need Expert Help?</p>
                  <p className="font-body text-sm opacity-90 mb-4">Talk to our fertility specialist today — free consultation.</p>
                  <a href="tel:+919831095626" className="inline-block w-full text-center bg-card text-primary font-body font-semibold text-sm py-2.5 rounded-pill hover:shadow-lg transition-shadow">
                    Call +91 98310 95626
                  </a>
                </div>
              </motion.aside>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

const ContentSection = ({ id, title, description, items }: {
  id: string;
  title: string;
  description: string;
  items: { title: string; text: string }[];
}) => (
  <div id={id} className="mb-14">
    <h2 className="font-display text-2xl lg:text-3xl font-bold text-foreground mb-5">{title}</h2>
    <p className="font-body text-[15px] text-foreground leading-[1.9] mb-6">{description}</p>
    <div className="space-y-3">
      {items.map((item) => (
        <div key={item.title} className="flex gap-4 items-start bg-card rounded-xl border border-border p-4 hover:shadow-soft transition-shadow duration-300">
          <span className="flex-shrink-0 w-2 h-2 rounded-full bg-primary mt-2" />
          <div>
            <p className="font-body text-sm font-semibold text-foreground mb-0.5">{item.title}</p>
            <p className="font-body text-sm text-muted-foreground leading-relaxed">{item.text}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default BlogArticle;
