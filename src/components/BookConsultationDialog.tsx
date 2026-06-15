"use client";

import * as React from "react";
import Image from "next/image";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import {
  ArrowRight,
  Check,
  Heart,
  Mail,
  Phone,
  ShieldCheck,
  User,
  X,
} from "lucide-react";
import { useTranslations } from "next-intl";

import heroImage from "@/assets/home-hero.png";

type BookConsultationDialogProps = Readonly<{
  open: boolean;
  onOpenChange: (open: boolean) => void;
}>;

type Tab = "phone" | "email";

export default function BookConsultationDialog({
  open,
  onOpenChange,
}: BookConsultationDialogProps) {
  const t = useTranslations("bookDialog");

  const [tab, setTab] = React.useState<Tab>("phone");
  const [name, setName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [agreed, setAgreed] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);

  React.useEffect(() => {
    if (!open) {
      const timeout = setTimeout(() => {
        setSubmitted(false);
        setSubmitting(false);
        setError(null);
        setName("");
        setPhone("");
        setEmail("");
        setTab("phone");
      }, 250);
      return () => clearTimeout(timeout);
    }
  }, [open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !agreed) {
      setError(t("errorRequired"));
      return;
    }
    if (tab === "phone") {
      const digits = phone.replace(/\D/g, "");
      if (digits.length !== 10) {
        setError(t("errorPhone"));
        return;
      }
    } else {
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
      if (!valid) {
        setError(t("errorEmail"));
        return;
      }
    }

    setSubmitting(true);
    globalThis.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 700);
  };

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay
          className="fixed inset-0 z-50 bg-foreground/55 backdrop-blur-[3px] duration-300 ease-out data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0"
        />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          className="fixed left-1/2 top-1/2 z-50 w-[calc(100vw-1.5rem)] max-w-[940px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl bg-background shadow-[0_30px_80px_-20px_rgba(15,23,42,0.45)] sm:rounded-3xl max-h-[92vh] flex duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 will-change-transform"
        >
          {submitted ? (
            <div
              key="success"
              className="w-full animate-in fade-in-0 zoom-in-95 duration-[450ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
            >
              <SuccessPanel
                t={t}
                name={name}
                onClose={() => onOpenChange(false)}
              />
            </div>
          ) : (
            <div
              key="form"
              className="grid w-full grid-cols-1 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] animate-in fade-in-0 duration-300 ease-out"
            >
              <BrandPanel t={t} />

              <div className="relative flex flex-col p-6 sm:p-8 lg:p-10 overflow-y-auto">
                <DialogPrimitive.Close
                  aria-label={t("close")}
                  className="absolute right-4 top-4 w-9 h-9 rounded-full flex items-center justify-center text-foreground/60 hover:text-foreground hover:bg-muted/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink/40"
                >
                  <X className="w-4 h-4" strokeWidth={2.25} aria-hidden="true" />
                </DialogPrimitive.Close>

                <DialogPrimitive.Title className="font-display text-[22px] sm:text-[26px] font-bold tracking-tight text-foreground leading-tight pr-10">
                  {t("title")}
                </DialogPrimitive.Title>
                <p className="font-body text-[13.5px] sm:text-[14px] text-foreground/65 leading-relaxed mt-2 max-w-[400px]">
                  {t("subtitle")}
                </p>

                <div
                  role="tablist"
                  aria-label="Contact method"
                  className="mt-6 grid grid-cols-2 border-b border-border"
                >
                  {(["phone", "email"] as const).map((key) => {
                    const isActive = tab === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => {
                          setTab(key);
                          setError(null);
                        }}
                        className={`relative font-body text-[13px] sm:text-[13.5px] font-semibold pb-2.5 transition-colors focus:outline-none focus-visible:text-brand-pink ${
                          isActive
                            ? "text-brand-pink"
                            : "text-foreground/55 hover:text-foreground"
                        }`}
                      >
                        {t(key === "phone" ? "tabPhone" : "tabEmail")}
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="absolute left-0 right-0 -bottom-px h-[2px] bg-brand-pink rounded-full"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3">
                  <div className="relative">
                    <User
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/45"
                      aria-hidden="true"
                    />
                    <input
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t("name")}
                      aria-label={t("name")}
                      className="w-full h-12 pl-10 pr-3.5 rounded-xl border border-border bg-background font-body text-[14px] text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-brand-pink/60 focus:ring-2 focus:ring-brand-pink/15 transition-all"
                    />
                  </div>

                  {tab === "phone" ? (
                    <div className="relative">
                      <Phone
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/45"
                        aria-hidden="true"
                      />
                      <span className="absolute left-10 top-1/2 -translate-y-1/2 font-body text-[14px] font-semibold text-foreground pr-2.5 border-r border-border">
                        +91
                      </span>
                      <input
                        required
                        type="tel"
                        inputMode="numeric"
                        value={phone}
                        onChange={(e) =>
                          setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                        }
                        placeholder={t("phone")}
                        aria-label={t("phone")}
                        className="w-full h-12 pl-[5rem] pr-3.5 rounded-xl border border-border bg-background font-body text-[14px] text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-brand-pink/60 focus:ring-2 focus:ring-brand-pink/15 transition-all"
                      />
                    </div>
                  ) : (
                    <div className="relative">
                      <Mail
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/45"
                        aria-hidden="true"
                      />
                      <input
                        required
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t("email")}
                        aria-label={t("email")}
                        className="w-full h-12 pl-10 pr-3.5 rounded-xl border border-border bg-background font-body text-[14px] text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-brand-pink/60 focus:ring-2 focus:ring-brand-pink/15 transition-all"
                      />
                    </div>
                  )}

                  <label className="flex items-start gap-2.5 mt-1 cursor-pointer select-none">
                    <span className="relative mt-[3px] flex-shrink-0">
                      <input
                        type="checkbox"
                        checked={agreed}
                        onChange={(e) => setAgreed(e.target.checked)}
                        className="peer sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className="block w-4 h-4 rounded border border-border peer-checked:bg-brand-pink peer-checked:border-brand-pink peer-focus-visible:ring-2 peer-focus-visible:ring-brand-pink/40 transition-colors"
                      />
                      {agreed && (
                        <Check
                          className="absolute inset-0 m-auto w-3 h-3 text-white pointer-events-none"
                          strokeWidth={3}
                          aria-hidden="true"
                        />
                      )}
                    </span>
                    <span className="font-body text-[12px] text-foreground/65 leading-snug">
                      {t("terms")}
                    </span>
                  </label>

                  {error && (
                    <p
                      role="alert"
                      className="font-body text-[12.5px] text-red-600 -mt-1"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="mt-2 group relative flex items-center justify-center gap-2 h-12 rounded-xl font-body text-[14px] font-semibold tracking-tight text-white bg-gradient-to-br from-brand-pink to-brand-pink-deep overflow-hidden transition-transform hover:scale-[1.005] active:scale-[0.99] disabled:opacity-75 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink/40 focus-visible:ring-offset-2"
                    style={{
                      boxShadow:
                        "0 10px 22px -8px rgba(224, 21, 111, 0.55)",
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 w-16 -translate-x-full group-hover:translate-x-[400%] transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-12"
                    />
                    <span className="relative">
                      {submitting ? t("ctaSending") : t("cta")}
                    </span>
                    {!submitting && (
                      <ArrowRight
                        className="relative w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                        strokeWidth={2.25}
                        aria-hidden="true"
                      />
                    )}
                  </button>

                  <p className="flex items-center justify-center gap-1.5 font-body text-[11.5px] text-foreground/55 mt-1.5">
                    <ShieldCheck
                      className="w-3.5 h-3.5 text-brand-pink"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    {t("secureNote")}
                  </p>
                </form>
              </div>
            </div>
          )}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

function BrandPanel({ t }: Readonly<{ t: ReturnType<typeof useTranslations> }>) {
  return (
    <div className="hidden lg:flex relative flex-col justify-between p-8 xl:p-10 bg-gradient-to-br from-brand-pink-pale via-background to-brand-pink-pale/60 border-r border-border overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -left-12 w-56 h-56 rounded-full bg-brand-pink/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-72 h-72 rounded-full bg-brand-pink/8 blur-3xl"
      />

      <div className="relative flex items-center gap-2.5">
        <Image
          src="/abha-logo.png"
          alt="Abha Surgy Centre"
          width={132}
          height={36}
          className="h-9 w-auto"
          priority={false}
        />
        <span
          aria-hidden="true"
          className="w-px h-7 bg-foreground/15"
        />
        <span className="font-display text-[12px] uppercase tracking-[0.18em] text-brand-pink font-bold">
          Est. 1995
        </span>
      </div>

      <div className="relative my-6 flex-1 flex items-center justify-center">
        <div className="relative w-full max-w-[280px] aspect-square">
          <div
            aria-hidden="true"
            className="absolute inset-x-4 bottom-4 h-[55%] rounded-full"
            style={{
              background:
                "radial-gradient(50% 50% at 50% 50%, rgba(224, 21, 111, 0.18) 0%, rgba(224, 21, 111, 0.05) 55%, transparent 80%)",
              filter: "blur(8px)",
            }}
          />
          <Image
            src={heroImage}
            alt=""
            sizes="280px"
            className="relative object-contain object-bottom w-full h-full"
          />
        </div>
      </div>

      <div className="relative">
        <h3 className="font-display text-[18px] xl:text-[20px] font-bold leading-tight text-foreground">
          {t("brandHeading")}
        </h3>
        <p className="font-body text-[13px] text-foreground/65 mt-2 leading-relaxed">
          {t("brandSub")}
        </p>
        <p className="font-body text-[11.5px] uppercase tracking-[0.14em] font-semibold text-brand-pink mt-4">
          {t("trustLine")}
        </p>
      </div>
    </div>
  );
}

function SuccessPanel({
  t,
  name,
  onClose,
}: Readonly<{
  t: ReturnType<typeof useTranslations>;
  name: string;
  onClose: () => void;
}>) {
  const firstName = name.trim().split(/\s+/)[0];
  return (
    <div className="relative w-full p-8 sm:p-12 text-center flex flex-col items-center justify-center min-h-[420px]">
      <DialogPrimitive.Close
        aria-label={t("close")}
        className="absolute right-4 top-4 w-9 h-9 rounded-full flex items-center justify-center text-foreground/60 hover:text-foreground hover:bg-muted/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink/40"
      >
        <X className="w-4 h-4" strokeWidth={2.25} aria-hidden="true" />
      </DialogPrimitive.Close>

      <div className="relative w-16 h-16 rounded-full flex items-center justify-center mb-5 bg-brand-pink/10">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-brand-pink/15 animate-ping"
          style={{ animationDuration: "2s" }}
        />
        <Heart
          className="relative w-7 h-7 text-brand-pink fill-brand-pink"
          strokeWidth={2}
          aria-hidden="true"
        />
      </div>

      <DialogPrimitive.Title className="font-display text-[22px] sm:text-[26px] font-bold tracking-tight text-foreground leading-tight">
        {firstName ? `${t("successTitle").replace(/\.$/, "")}, ${firstName}.` : t("successTitle")}
      </DialogPrimitive.Title>
      <p className="font-body text-[14px] text-foreground/65 mt-3 max-w-[460px] leading-relaxed">
        {t("successBody")}
      </p>

      <button
        type="button"
        onClick={onClose}
        className="mt-6 font-body text-[12.5px] uppercase tracking-[0.12em] font-semibold text-foreground/65 hover:text-foreground transition-colors"
      >
        {t("successClose")}
      </button>
    </div>
  );
}
