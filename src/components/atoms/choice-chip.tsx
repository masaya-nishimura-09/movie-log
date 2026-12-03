import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/style/cn";

export const choiceChipVariants = cva(
  "inline-flex cursor-pointer select-none items-center justify-center gap-1.5 whitespace-nowrap font-medium shadow-[inset_0_0_0_1px_var(--edge)] transition-colors hover:not-has-checked:not-data-[active=true]:bg-secondary has-checked:bg-chip-on has-checked:text-chip-on-foreground has-checked:shadow-none has-disabled:cursor-not-allowed has-disabled:opacity-50 has-focus-visible:ring-2 has-focus-visible:ring-ring/60 data-[active=true]:bg-chip-on data-[active=true]:text-chip-on-foreground data-[active=true]:shadow-none",
  {
    variants: {
      shape: {
        pill: "rounded-full",
        square: "rounded-md",
        block: "flex-1 rounded-[10px] font-bold tabular-nums",
      },
      size: {
        sm: "h-8 px-2.5 text-xs",
        md: "h-9.5 px-3.5 text-[13px]",
        lg: "h-11 rounded-lg px-3 text-base",
      },
      tone: {
        plain: "text-foreground",
        field: "text-foreground-sub",
        mood: "bg-mood-tag text-foreground",
        genre:
          "bg-genre-chip text-(--genre-chip-foreground) [--edge:var(--genre-chip-edge)]",
      },
    },
    defaultVariants: { shape: "pill", size: "md", tone: "plain" },
  },
);

type ChoiceChipProps = Omit<ComponentProps<"input">, "className" | "size"> &
  VariantProps<typeof choiceChipVariants> & { className?: string };

export function ChoiceChip({
  shape,
  size,
  tone,
  className,
  children,
  ...props
}: ChoiceChipProps) {
  return (
    <label className={cn(choiceChipVariants({ shape, size, tone }), className)}>
      <input className="sr-only" {...props} />
      {children}
    </label>
  );
}
