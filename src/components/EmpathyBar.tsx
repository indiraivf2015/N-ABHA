"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

const EmpathyBar = () => {
  const t = useTranslations("empathy");
  return (
    <section className="bg-red-pale border-t-2 border-red-accent/30">
      <div className="container max-w-4xl py-10 text-center">
        <p className="font-body text-base text-foreground leading-relaxed mb-4">
          {t("body")}
        </p>
        <a href="#consult">
          <Button className="rounded-pill bg-red-accent text-primary-foreground hover:bg-red-accent/90 font-body font-semibold transition-all duration-300">
            {t("cta")}
          </Button>
        </a>
      </div>
    </section>
  );
};

export default EmpathyBar;
