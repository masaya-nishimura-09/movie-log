import type { ComponentProps } from "react";
import { cn } from "@/lib/style/cn";
import { paperPlaceholder } from "@/lib/style/paper";

export const notebookLine =
  "border-[rgb(10_41_71/0.18)] border-b aria-invalid:border-destructive";

export function NotebookInput({
  className,
  ...props
}: ComponentProps<"input">) {
  return (
    <input
      className={cn(
        "h-9 w-full min-w-0 bg-transparent px-0.5 text-paper-ink text-sm outline-none focus:border-primary",
        notebookLine,
        paperPlaceholder,
        className,
      )}
      {...props}
    />
  );
}
