"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";

const TREATMENT_KEYS = ["ivf", "iui", "icsi", "eggFreezing", "pgta", "fet", "maleInfertility", "donorEggs"] as const;
const COMPANY_KEYS = ["about", "doctors", "centers", "stories", "blog", "careers", "press"] as const;
const SUPPORT_KEYS = ["faq", "contact", "privacy", "portal", "teleconsult", "anyatama", "blossom"] as const;
const SOCIAL = ["Instagram", "Facebook", "YouTube", "LinkedIn"];

const Footer = () => {
  const t = useTranslations("footer");
  return (
    <footer className="bg-secondary text-secondary-foreground pt-16 pb-8">
      <div className="container">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="inline-flex bg-white rounded-2xl px-4 py-3 mb-3 shadow-soft">
              <Image
                src="/abha-logo.png"
                alt="Abha Surgy Centre"
                width={177}
                height={69}
                className="h-12 w-auto object-contain"
              />
            </div>
            <p className="font-body text-xs text-secondary-foreground/60 mb-1">{t("location")}</p>
            <p className="font-body text-sm text-secondary-foreground/70 mb-3 leading-relaxed italic">{t("italicTagline")}</p>
            <p className="font-body text-sm text-secondary-foreground/70 mb-5 leading-relaxed">{t("about")}</p>
            <p className="font-body text-xs text-secondary-foreground/60 mb-2">
              <a href="tel:+919831095626" className="hover:text-secondary-foreground">+91 98310 95626</a> · <a href="tel:+919831471220" className="hover:text-secondary-foreground">+91 98314 71220</a><br />
              {t("bangladeshLabel")} <a href="tel:+917980331296" className="hover:text-secondary-foreground">+91 79803 31296</a><br />
              <a href="mailto:care@abhasurgy.com" className="hover:text-secondary-foreground">care@abhasurgy.com</a><br />
              {t("contactSuffix")}
            </p>
            <p className="font-body text-xs text-secondary-foreground/50 mb-4">{t("asFeatured")}</p>
            <div className="flex gap-2">
              <a href="#consult" className="font-body text-sm font-semibold bg-primary text-primary-foreground px-5 py-2 rounded-pill hover:bg-primary-light transition-all duration-300">{t("bookConsultation")}</a>
              <a href="https://wa.me/919831095626" target="_blank" rel="noopener noreferrer" className="font-body text-sm font-semibold bg-green-wa/20 text-green-wa px-4 py-2 rounded-pill hover:bg-green-wa/30 transition-all duration-300">{t("whatsapp")}</a>
            </div>
          </div>
          <div>
            <h4 className="font-body text-sm font-bold text-secondary-foreground mb-4 uppercase tracking-wider">{t("treatments")}</h4>
            <ul className="space-y-2">{TREATMENT_KEYS.map((k) => (<li key={k}><a href="#treatments" className="font-body text-sm text-secondary-foreground/60 hover:text-secondary-foreground transition-colors">{t(`treatmentsList.${k}`)}</a></li>))}</ul>
          </div>
          <div>
            <h4 className="font-body text-sm font-bold text-secondary-foreground mb-4 uppercase tracking-wider">{t("company")}</h4>
            <ul className="space-y-2">{COMPANY_KEYS.map((k) => (<li key={k}><a href="#" className="font-body text-sm text-secondary-foreground/60 hover:text-secondary-foreground transition-colors">{t(`companyList.${k}`)}</a></li>))}</ul>
          </div>
          <div>
            <h4 className="font-body text-sm font-bold text-secondary-foreground mb-4 uppercase tracking-wider">{t("support")}</h4>
            <ul className="space-y-2">{SUPPORT_KEYS.map((k) => (<li key={k}><a href="#faq" className="font-body text-sm text-secondary-foreground/60 hover:text-secondary-foreground transition-colors">{t(`supportList.${k}`)}</a></li>))}</ul>
          </div>
        </div>
        <div className="border-t border-secondary-foreground/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-secondary-foreground/50">{t("copyright")}</p>
          <div className="flex items-center gap-4">
            {SOCIAL.map((s) => (<a key={s} href="#" className="font-body text-xs text-secondary-foreground/40 hover:text-secondary-foreground transition-colors">{s}</a>))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
