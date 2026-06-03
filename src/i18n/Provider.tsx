"use client";

import { NextIntlClientProvider } from "next-intl";
import type { AbstractIntlMessages } from "next-intl";
import type { ReactNode } from "react";

type Props = {
  locale: string;
  messages: AbstractIntlMessages;
  children: ReactNode;
};

// Client-side wrapper so we can attach function props (onError, getMessageFallback)
// to NextIntlClientProvider. Server Components can't pass functions across the boundary.
export function IntlProvider({ locale, messages, children }: Props) {
  return (
    <NextIntlClientProvider
      locale={locale}
      messages={messages}
      onError={(error) => {
        if (process.env.NODE_ENV !== "production") {
          // eslint-disable-next-line no-console
          console.warn("[i18n]", error.message);
        }
      }}
      getMessageFallback={({ key, namespace }) =>
        namespace ? `${namespace}.${key}` : key
      }
    >
      {children}
    </NextIntlClientProvider>
  );
}
