"use client";

import { usePathname } from "next/navigation";
import { useEffect, useTransition } from "react";
import { createPortal } from "react-dom";
import { ChoiceChip } from "@/components/atoms/choice-chip";
import { AccountSection } from "@/components/molecules/account-section";
import { NotebookLoading } from "@/components/organisms/notebook-loading";
import type { Dictionary } from "@/i18n/get-dictionary";
import { type Locale, localeNames, locales } from "@/i18n/locales";

type LanguageSectionProps = {
  lang: Locale;
  action: (locale: string, path: string) => Promise<void>;
  dict: Dictionary["account"];
};

export function LanguageSection({ lang, action, dict }: LanguageSectionProps) {
  const pathname = usePathname();
  const [pending, startTransition] = useTransition();

  useEffect(() => {
    if (!pending) return;
    const root = document.documentElement;
    const overflow = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = overflow;
    };
  }, [pending]);

  const change = (next: Locale) => {
    window.scrollTo(0, 0);
    startTransition(() =>
      action(next, pathname.slice(`/${lang}`.length) + window.location.search),
    );
  };

  return (
    <AccountSection
      title={dict.languageTitle}
      description={dict.languageDescription}
    >
      <fieldset className="flex gap-2.5" disabled={pending}>
        <legend className="sr-only">{dict.languageTitle}</legend>
        {locales.map((locale) => (
          <ChoiceChip
            key={locale}
            type="radio"
            name="language"
            value={locale}
            lang={locale}
            shape="block"
            size="lg"
            className="max-w-40"
            checked={locale === lang}
            onChange={() => change(locale)}
          >
            {localeNames[locale]}
          </ChoiceChip>
        ))}
      </fieldset>
      {pending &&
        createPortal(
          <div className="fixed inset-x-0 top-(--app-header-height) bottom-0 z-40 overflow-hidden bg-background">
            <NotebookLoading />
          </div>,
          document.querySelector("main") ?? document.body,
        )}
    </AccountSection>
  );
}
