import { CircleAlert } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/style/cn";

type NotebookFieldProps = {
  label: string;
  htmlFor?: string;
  required?: boolean;
  requiredLabel?: string;
  error?: string;
  labelWidth?: "sm" | "md" | "lg";
  className?: string;
  children: ReactNode;
};

export function NotebookField({
  label,
  htmlFor,
  required,
  requiredLabel,
  error,
  labelWidth = "lg",
  className,
  children,
}: NotebookFieldProps) {
  const LabelTag = htmlFor ? "label" : "span";
  return (
    <div className={cn("flex min-h-9 items-start gap-2", className)}>
      <LabelTag
        htmlFor={htmlFor}
        className={cn(
          "shrink-0 whitespace-nowrap font-semibold text-xs leading-9",
          {
            sm: "w-18",
            md: "w-18 lg:w-21.5",
            lg: "w-21.5",
          }[labelWidth],
          error ? "text-destructive-foreground" : "text-paper-label",
        )}
      >
        {label}
        {required && (
          <>
            <span aria-hidden className="text-destructive">
              {" "}
              *
            </span>
            {requiredLabel && <span className="sr-only">{requiredLabel}</span>}
          </>
        )}
      </LabelTag>
      <div className="min-w-0 flex-1">
        {children}
        {error && (
          <p
            role="alert"
            className="flex items-start gap-1.5 pt-1.5 pb-1 text-destructive-foreground text-xs leading-4.5"
          >
            <span className="flex h-4.5 shrink-0 items-center">
              <CircleAlert className="size-3.25" aria-hidden />
            </span>
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
