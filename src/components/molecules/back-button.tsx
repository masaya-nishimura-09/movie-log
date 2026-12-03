"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { MouseEvent } from "react";
import { hasInAppHistory } from "@/lib/navigation/in-app-history";
import { cn } from "@/lib/style/cn";

type BackButtonProps = {
  fallbackHref: string;
  label: string;
  className?: string;
};

export function BackButton({
  fallbackHref,
  label,
  className,
}: BackButtonProps) {
  const router = useRouter();

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (!hasInAppHistory()) return;
    event.preventDefault();
    router.back();
  }

  return (
    <Link
      href={fallbackHref}
      onClick={handleClick}
      className={cn(
        "inline-flex h-7 items-center gap-1.5 self-start rounded-sm font-medium text-[13px] text-foreground-sub outline-none hover:text-link focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
    >
      <ArrowLeft className="size-3.5" aria-hidden />
      {label}
    </Link>
  );
}
