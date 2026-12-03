import { ArrowLeft, ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { changeLocaleAction } from "@/actions/locale/change-locale";
import { exportNotesAction } from "@/actions/record/export-notes";
import { exportRecordsAction } from "@/actions/record/export-records";
import { updateEmailAction } from "@/actions/user/update-email";
import { updatePasswordAction } from "@/actions/user/update-password";
import { updateUsernameAction } from "@/actions/user/update-username";
import { withdrawAction } from "@/actions/user/withdraw";
import { getCurrentUser } from "@/api/user/get-current-user";
import { phrases } from "@/components/atoms/phrases";
import { NotebookPage } from "@/components/molecules/notebook-page";
import { AccountEmailForm } from "@/components/organisms/account-email-form";
import { AccountPasswordForm } from "@/components/organisms/account-password-form";
import { AccountUsernameForm } from "@/components/organisms/account-username-form";
import { ExportSection } from "@/components/organisms/export-section";
import { LanguageSection } from "@/components/organisms/language-section";
import { NotebookScreen } from "@/components/organisms/notebook-screen";
import { RingNotebook } from "@/components/organisms/ring-notebook";
import { WithdrawSection } from "@/components/organisms/withdraw-section";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { localeNames } from "@/i18n/locales";
import { cn } from "@/lib/style/cn";

const sections = [
  "username",
  "email",
  "password",
  "language",
  "export",
] as const;

type Section = (typeof sections)[number];

function isSection(value: unknown): value is Section {
  return sections.some((section) => section === value);
}

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: dict.account.title };
}

const backLink =
  "-ml-1 inline-flex min-h-11 items-center gap-2 rounded-sm px-1 text-foreground text-sm outline-none hover:text-link focus-visible:ring-2 focus-visible:ring-ring";

export default async function AccountPage({
  searchParams,
}: PageProps<"/[lang]/account">) {
  const [lang, dict, user, query] = await Promise.all([
    getLocale(),
    getDictionary(),
    getCurrentUser(),
    searchParams,
  ]);
  const d = dict.account;
  const current = isSection(query.section) ? query.section : undefined;
  const shown = current ?? "username";

  const items: { key: Section; label: string; value: string }[] = [
    { key: "username", label: d.usernameTitle, value: user.username },
    { key: "email", label: d.emailTitle, value: user.email },
    { key: "password", label: d.passwordTitle, value: "••••••••" },
    { key: "language", label: d.languageTitle, value: localeNames[lang] },
    { key: "export", label: d.exportTitle, value: d.exportFormats },
  ];

  const panels: Record<Section, ReactNode> = {
    username: (
      <AccountUsernameForm
        action={updateUsernameAction}
        user={user}
        dict={d}
        counterTemplate={dict.characterCount}
      />
    ),
    email: (
      <AccountEmailForm
        action={updateEmailAction.bind(null, lang)}
        user={user}
        dict={d}
        passwordDict={dict.passwordInput}
      />
    ),
    password: (
      <AccountPasswordForm
        action={updatePasswordAction.bind(null, lang)}
        dict={d}
        passwordDict={dict.passwordInput}
      />
    ),
    language: (
      <LanguageSection lang={lang} action={changeLocaleAction} dict={d} />
    ),
    export: (
      <ExportSection
        lang={lang}
        exportRecords={exportRecordsAction}
        exportNotes={exportNotesAction}
        dict={d}
        csvDict={{ recordForm: dict.recordForm, enums: dict.enums }}
        releaseYearTemplate={dict.recordDetail.releaseYear}
      />
    ),
  };

  return (
    <NotebookScreen
      grow
      footer={<div aria-hidden className="h-15 shrink-0 lg:hidden" />}
      toolbar={
        <>
          <Link
            href={`/${lang}/records`}
            className={cn(backLink, current && "max-lg:hidden")}
          >
            <ArrowLeft className="size-4.5" aria-hidden />
            {dict.common.toContents}
          </Link>
          {current && (
            <Link
              href={`/${lang}/account`}
              className={cn(backLink, "lg:hidden")}
            >
              <ArrowLeft className="size-4.5" aria-hidden />
              {d.title}
            </Link>
          )}
        </>
      }
    >
      <RingNotebook variant="responsive" className="max-lg:h-auto">
        <NotebookPage
          side="auto-left"
          footer={<span className="tabular-nums">1</span>}
          className={cn("max-lg:h-auto", current && "max-lg:hidden")}
        >
          <h1 className="font-bold font-display text-2xl leading-10 lg:text-[28px]">
            {d.title}
          </h1>
          <p className="mb-8 text-foreground-sub text-xs leading-5">
            {phrases(d.notice)}
          </p>
          <nav aria-label={d.title} className="flex flex-col">
            {items.map((item) => (
              <Link
                key={item.key}
                href={`/${lang}/account?section=${item.key}`}
                scroll={false}
                aria-current={item.key === current ? "page" : undefined}
                className={cn(
                  "-mx-2.5 flex min-h-16 items-center gap-3 rounded-md border-[rgb(10_41_71/0.12)] border-b px-2.5 py-2 outline-none hover:bg-[rgb(139_94_60/0.06)] focus-visible:ring-2 focus-visible:ring-ring",
                  item.key === shown &&
                    "lg:bg-[rgb(139_94_60/0.1)] lg:hover:bg-[rgb(139_94_60/0.1)]",
                )}
              >
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="font-semibold text-paper-label text-xs leading-5">
                    {item.label}
                  </span>
                  <span className="truncate text-[15px] text-paper-ink leading-6">
                    {item.value}
                  </span>
                </span>
                <ChevronRight
                  className="size-4 shrink-0 text-muted-foreground"
                  aria-hidden
                />
              </Link>
            ))}
          </nav>
          <div className="mt-5">
            <WithdrawSection
              action={withdrawAction.bind(null, lang)}
              dict={d}
            />
          </div>
        </NotebookPage>
        <NotebookPage
          side="auto-right"
          footer={
            <span className="tabular-nums">
              <span className="lg:hidden">1</span>
              <span className="max-lg:hidden">2</span>
            </span>
          }
          className={cn("max-lg:h-auto", !current && "max-lg:hidden")}
        >
          {panels[shown]}
        </NotebookPage>
      </RingNotebook>
    </NotebookScreen>
  );
}
