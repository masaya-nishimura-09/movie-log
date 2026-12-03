import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/atoms/logo";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";

export default async function LegalLayout({
  children,
}: LayoutProps<"/[lang]">) {
  const [lang, dict] = await Promise.all([getLocale(), getDictionary()]);
  return (
    <main className="flex-1 bg-background">
      <div className="mx-auto w-full max-w-208 px-3 pt-3 pb-10 md:px-8 md:pt-6 md:pb-16">
        <Link
          href={`/${lang}/about`}
          className="mb-3 inline-flex h-10 items-center gap-1.5 rounded-sm text-foreground text-sm outline-none hover:text-link focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ArrowLeft className="size-4" aria-hidden />
          {dict.legal.back}
        </Link>
        <article className="paper-theme rounded-[3px] bg-paper px-5 pt-8 pb-10 text-paper-ink shadow-[0_1px_2px_rgb(10_41_71/0.08),0_12px_32px_rgb(10_41_71/0.12)] md:px-16 md:pt-14 md:pb-16">
          <Link
            href={`/${lang}`}
            className="mb-7 inline-flex rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Logo name={dict.brand.name} className="h-8 md:h-9" />
          </Link>
          {children}
        </article>
      </div>
    </main>
  );
}
