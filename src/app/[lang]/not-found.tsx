import Link from "next/link";
import { buttonVariants } from "@/components/atoms/button";
import { phrases } from "@/components/atoms/phrases";
import { CoverScreen } from "@/components/organisms/cover-screen";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { cn } from "@/lib/style/cn";

export default async function NotFound() {
  const [lang, dict] = await Promise.all([getLocale(), getDictionary()]);

  return (
    <CoverScreen homeHref={`/${lang}`} brandName={dict.brand.name}>
      <div className="flex flex-col items-center text-center">
        <div
          aria-hidden="true"
          className="font-bold font-display text-[44px] text-primary leading-14!"
        >
          404
        </div>
        <h1 className="mt-2 font-bold font-display text-lg leading-7">
          {dict.notFound.title}
        </h1>
        <p className="mt-1.5 text-[13px] text-foreground-sub leading-6!">
          {phrases(dict.notFound.description)}
        </p>
      </div>
      <Link
        href={`/${lang}/records`}
        className={cn(buttonVariants({ size: "lg" }), "mt-6 w-full")}
      >
        {dict.notFound.action}
      </Link>
    </CoverScreen>
  );
}
