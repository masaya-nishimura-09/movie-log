import type { ReactNode } from "react";
import { cn } from "@/lib/style/cn";

type NotebookHeadingProps = {
  children: ReactNode;
  size?: "md" | "lg";
  className?: string;
};

export function NotebookHeading({
  children,
  size = "md",
  className,
}: NotebookHeadingProps) {
  return (
    <h2
      className={cn(
        "flex min-h-7 items-center gap-2.5 font-bold font-display leading-7",
        size === "md"
          ? "text-[15px] lg:text-[17px]"
          : "text-[19px] lg:text-[21px]",
        className,
      )}
    >
      <span>{children}</span>
      <span
        aria-hidden
        className="mb-1.75 ml-3 h-[1.5px] shrink-0 grow basis-8 self-end bg-current"
      />
    </h2>
  );
}
