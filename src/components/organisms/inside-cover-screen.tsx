import Link from "next/link";
import type { ReactNode } from "react";
import { BrandShape } from "@/components/atoms/brand-shape";
import { wordmarkShapes } from "@/components/atoms/logo-shapes";
import { RingNotebook } from "@/components/organisms/ring-notebook";
import { cn } from "@/lib/style/cn";
import { paperDots } from "@/lib/style/paper";

type InsideCoverScreenProps = {
  homeHref: string;
  brandName: string;
  title: string;
  description: ReactNode;
  pocket: ReactNode;
  credits: (onPaper: boolean) => ReactNode;
  back: ReactNode;
};

function Wordmark({
  homeHref,
  brandName,
  foil,
}: {
  homeHref: string;
  brandName: string;
  foil: boolean;
}) {
  return (
    <Link
      href={homeHref}
      className="rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <BrandShape
        shapes={wordmarkShapes}
        label={brandName}
        ringClassName={foil ? "fill-[#d8b679]" : "fill-(--logo-ring)"}
        glyphClassName={foil ? "fill-[#f1e3c8]" : "fill-foreground"}
        className="h-12 w-auto"
      />
    </Link>
  );
}

function LeatherGrain() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full rounded-[inherit] opacity-18 mix-blend-multiply"
    >
      <filter id="inside-cover-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.9"
          numOctaves="2"
          stitchTiles="stitch"
        />
        <feColorMatrix values="0 0 0 0 0.2 0 0 0 0 0.12 0 0 0 0 0.06 0 0 0 0.9 0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#inside-cover-grain)" />
    </svg>
  );
}

export function InsideCoverScreen({
  homeHref,
  brandName,
  title,
  description,
  pocket,
  credits,
  back,
}: InsideCoverScreenProps) {
  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-background px-4 py-8 md:px-8 md:py-12">
      <h1 className="sr-only">{title}</h1>
      <div className="flex w-full max-w-110 flex-col lg:max-w-220">
        <div className="mb-5 flex">{back}</div>
        <RingNotebook
          variant="responsive"
          mirrored
          className="h-auto lg:w-full"
        >
          <div className="relative isolate flex min-h-84 flex-col items-center overflow-hidden rounded-[3px] bg-cover pt-11 pr-9 pb-6 pl-7 text-[#f1e3c8] lg:min-h-140 lg:min-w-0 lg:flex-1 lg:basis-0 lg:justify-center lg:rounded-[2px]">
            <LeatherGrain />
            <span
              aria-hidden
              className="paper-theme absolute inset-y-0 right-0 w-2 bg-paper shadow-[inset_4px_0_5px_-2px_rgb(0_0_0/0.35)]"
            />
            <span
              aria-hidden
              className="absolute inset-y-2 right-4 border-[rgb(241_227_200/0.32)] border-r-[1.5px] border-dashed"
            />
            <div className="relative flex flex-col items-center lg:hidden">
              <Wordmark homeHref={homeHref} brandName={brandName} foil />
              <p className="mt-4.5 text-center text-[13px] text-[rgb(241_227_200/0.85)] leading-6">
                {description}
              </p>
            </div>
            <div className="relative w-full">{pocket}</div>
            <div className="relative mt-4.5 w-full text-center lg:hidden">
              {credits(false)}
            </div>
          </div>
          <div
            className={cn(
              "paper-theme relative z-2 hidden min-w-0 flex-1 basis-0 flex-col items-center justify-center rounded-[2px] bg-paper px-12 text-paper-ink lg:flex",
              paperDots,
            )}
          >
            <Wordmark homeHref={homeHref} brandName={brandName} foil={false} />
            <p className="mt-4.5 max-w-80 text-balance text-center text-[13px] text-foreground-sub leading-6.5">
              {description}
            </p>
            <div className="mt-10 w-full max-w-90 border-[rgb(10_41_71/0.12)] border-t pt-5 text-center">
              {credits(true)}
            </div>
          </div>
        </RingNotebook>
      </div>
    </main>
  );
}
