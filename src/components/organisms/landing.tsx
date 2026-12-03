import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { buttonVariants } from "@/components/atoms/button";
import { CoverSpine } from "@/components/atoms/cover-spine";
import { CoverTexture } from "@/components/atoms/cover-texture";
import { Logo } from "@/components/atoms/logo";
import { phrases } from "@/components/atoms/phrases";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/locales";
import { cn } from "@/lib/style/cn";
import { coverSurface, onCover, paperCard, paperDots } from "@/lib/style/paper";

type LandingProps = {
  lang: Locale;
  dict: Dictionary;
};

function Eyebrow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "font-semibold text-paper-label text-xs tracking-[0.24em] dark:text-link",
        className,
      )}
    >
      {children}
    </p>
  );
}

function Shot({
  src,
  alt,
  width,
  height,
  eager,
  className,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  eager?: boolean;
  className?: string;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? "eager" : "lazy"}
      unoptimized
      className={cn(
        "block h-auto w-full rounded-[14px] drop-shadow-[0_24px_36px_rgb(10_41_71/0.18)]",
        className,
      )}
    />
  );
}

function Phone({
  src,
  alt,
  eager,
  className,
}: {
  src: string;
  alt: string;
  eager?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-[30px] bg-(--navy) p-2 shadow-[0_20px_36px_rgb(10_41_71/0.28)]",
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        width={780}
        height={1688}
        loading={eager ? "eager" : "lazy"}
        unoptimized
        className="block h-auto w-full rounded-[22px]"
      />
    </div>
  );
}

export function Landing({ lang, dict }: LandingProps) {
  const l = dict.landing;
  const loginHref = `/${lang}/login`;
  const registerHref = `/${lang}/register`;
  const sectionTitle =
    "mt-3.5 font-bold font-display text-2xl leading-[1.45] md:text-[34px]";
  const bodyText =
    "mt-4 text-[14px] text-foreground-sub leading-[1.9] md:text-base";
  const footerLinks = [
    { href: `/${lang}/about`, label: dict.about.link },
    { href: `/${lang}/terms`, label: dict.register.termsLink },
    { href: `/${lang}/privacy`, label: dict.register.privacyLink },
    { href: `/${lang}/commerce`, label: dict.legal.commerceLink },
    { href: `/${lang}/contact`, label: dict.contact.link },
  ];

  return (
    <main className="flex flex-1 flex-col bg-background text-foreground">
      <header className="border-b">
        <div
          className={cn(
            "app-container",
            "flex h-14 items-center gap-2 md:h-17",
          )}
        >
          <Logo name={dict.brand.name} className="h-8 md:h-10" />
          <div className="flex-1" />
          <Link
            href={loginHref}
            className="px-2 text-foreground text-sm hover:text-link"
          >
            {l.login}
          </Link>
          <Link
            href={registerHref}
            className={cn(
              buttonVariants({ size: "sm" }),
              "h-10 px-4 font-semibold text-sm",
            )}
          >
            <span className="md:hidden">{l.registerShort}</span>
            <span className="hidden md:inline">{l.start}</span>
          </Link>
        </div>
      </header>

      <section
        className={cn(
          "app-container",
          "grid items-center gap-14 pt-10 pb-12 md:pt-18 md:pb-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]",
        )}
      >
        <div>
          <Eyebrow>{l.eyebrow}</Eyebrow>
          <h1 className="mt-4 font-bold font-display text-[32px] leading-[1.35] md:text-[46px]">
            {l.headlineBefore}
            {l.headlineBefore && <br />}
            <span className="break-keep">
              {l.headlineLead}
              <wbr />
              <span className="bg-[linear-gradient(transparent_62%,rgb(201_164_106/0.45)_62%)]">
                {l.headlineMarked}
              </span>
              {l.headlineAfter}
            </span>
          </h1>
          <p className={cn(bodyText, "mt-6 max-w-105")}>{phrases(l.lead)}</p>
          <div className="mt-8 flex flex-col gap-3 md:flex-row">
            <Link
              href={registerHref}
              className={cn(
                buttonVariants({ size: "lg" }),
                "gap-1.5 px-5.5 font-semibold",
              )}
            >
              {l.start}
              <ArrowRight aria-hidden />
            </Link>
            <Link
              href={loginHref}
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              {l.login}
            </Link>
          </div>
          <p className="mt-4 text-center text-muted-foreground text-xs md:text-left">
            {l.badge}
          </p>
        </div>
        <div className="relative lg:pb-14">
          <Shot
            src={`/landing/detail-${lang}.webp`}
            alt={l.heroAlt}
            width={1440}
            height={900}
            eager
            className="hidden lg:block"
          />
          <Phone
            src={`/landing/detail-mobile-${lang}.webp`}
            alt={l.heroMobileAlt}
            eager
            className="mx-auto w-57.5 lg:absolute lg:-right-6 lg:bottom-0 lg:w-42"
          />
        </div>
      </section>

      <section className="border-t py-12 md:py-24">
        <div className="app-container">
          <div className="max-w-160 md:mx-auto md:text-center">
            <Eyebrow>{l.contents.eyebrow}</Eyebrow>
            <h2 className={sectionTitle}>{phrases(l.contents.title)}</h2>
            <p className={bodyText}>{phrases(l.contents.text)}</p>
          </div>
          <div className="mt-12 grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_220px]">
            <Shot
              src={`/landing/list-${lang}.webp`}
              alt={l.contents.alt}
              width={1440}
              height={900}
              className="hidden lg:block"
            />
            <Phone
              src={`/landing/list-mobile-${lang}.webp`}
              alt={l.contents.mobileAlt}
              className="mx-auto w-57.5 lg:w-55"
            />
          </div>
        </div>
      </section>

      <section className={cn("app-container", "py-12 md:py-24")}>
        <div className="max-w-160">
          <Eyebrow>{l.featuresEyebrow}</Eyebrow>
          <h2 className={sectionTitle}>{phrases(l.featuresTitle)}</h2>
        </div>
        <div className="mt-12 grid gap-7 md:grid-cols-3">
          {l.features.map((feature, index) => (
            <article
              key={feature.title}
              className={cn(
                paperCard,
                paperDots,
                "p-7 shadow-[0_8px_18px_rgb(10_41_71/0.1)]",
              )}
            >
              <div className="flex h-7 items-center">
                <span className="font-bold text-paper-label text-xs tracking-[0.1em]">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-7 font-bold font-display text-lg leading-7">
                {phrases(feature.title)}
              </h3>
              <p className="text-foreground-sub text-sm leading-7">
                {phrases(feature.text)}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        className={cn(
          "app-container",
          "grid items-center gap-14 pb-12 md:pb-24 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]",
        )}
      >
        <div className="lg:order-last">
          <Eyebrow>{l.noteEyebrow}</Eyebrow>
          <h2 className={sectionTitle}>{phrases(l.note.title)}</h2>
          <p className={bodyText}>{phrases(l.note.text)}</p>
        </div>
        <Shot
          src={`/landing/note-${lang}.webp`}
          alt={l.note.alt}
          width={1440}
          height={900}
        />
      </section>

      <section className="bg-(--navy) py-12 text-(--beige) md:py-24 dark:bg-[color-mix(in_oklab,var(--navy)_70%,black)]">
        <div
          className={cn(
            "app-container",
            "grid items-center gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]",
          )}
        >
          <div>
            <Eyebrow className="text-[#c9a46a] dark:text-[#c9a46a]">
              {l.recommendEyebrow}
            </Eyebrow>
            <h2 className={sectionTitle}>{phrases(l.recommend.title)}</h2>
            <p className={cn(bodyText, "text-[#d9cfbb]")}>
              {phrases(l.recommend.text)}
            </p>
          </div>
          <div className="aspect-1140/520 overflow-hidden rounded-[14px] shadow-[0_20px_36px_rgb(0_0_0/0.45)]">
            <Image
              src={`/landing/recommend-${lang}.webp`}
              alt={l.recommend.alt}
              width={1440}
              height={900}
              unoptimized
              className="block size-full object-cover object-top"
            />
          </div>
        </div>
      </section>

      <section className="px-4 py-13 md:px-8 md:py-28">
        <div
          className={cn(
            coverSurface,
            "relative mx-auto flex max-w-140 flex-col justify-center overflow-hidden px-6 pt-11 pb-10 pl-8 text-center text-(--paper) md:min-h-180 md:px-14 md:py-16",
          )}
        >
          <CoverSpine />
          <CoverTexture />
          <div className={cn("relative", onCover)}>
            <Logo name={dict.brand.name} className="mx-auto h-10.5 md:h-13" />
          </div>
          <h2 className="relative mt-6 font-bold font-display text-[21px] leading-normal md:text-[28px]">
            {phrases(l.closingTitle)}
          </h2>
          <p className="relative mx-auto mt-3.5 max-w-120 text-[#ecd9bc] text-sm leading-[1.9]">
            {phrases(l.closingText)}
          </p>
          <div className="relative mt-7 flex flex-col justify-center gap-3 md:flex-row">
            <Link
              href={registerHref}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-[10px] bg-(--paper) px-6 font-bold text-[#5f3f27] text-[15px] outline-none hover:bg-white focus-visible:ring-(--beige) focus-visible:ring-2"
            >
              {l.start}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link
              href={loginHref}
              className="inline-flex h-12 items-center justify-center rounded-[10px] px-5 font-medium text-(--beige) text-[15px] shadow-[inset_0_0_0_1px_rgb(243_228_201/0.4)] outline-none hover:bg-white/10 focus-visible:ring-(--beige) focus-visible:ring-2"
            >
              {l.login}
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t">
        <div
          className={cn(
            "app-container",
            "flex flex-col flex-wrap gap-x-6 gap-y-5 pt-8 pb-10 md:flex-row md:items-center",
          )}
        >
          <div className="flex h-10 items-center self-start md:self-auto">
            <Logo name={dict.brand.name} className="h-8" />
          </div>
          <nav className="flex flex-col gap-1.5 md:flex-row md:flex-wrap md:gap-x-5.5">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="py-2 text-[13px] text-foreground-sub hover:text-foreground md:py-0"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex-1" />
          <p className="text-muted-foreground text-xs">
            © {new Date().getFullYear()} {dict.brand.name}
          </p>
        </div>
      </footer>
    </main>
  );
}
