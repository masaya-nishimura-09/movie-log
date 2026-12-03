import type { ReactNode } from "react";
import { NotebookHeading } from "@/components/atoms/notebook-heading";
import { phrases } from "@/components/atoms/phrases";

type AccountSectionProps = {
  title: string;
  description: string;
  children: ReactNode;
};

export function AccountSection({
  title,
  description,
  children,
}: AccountSectionProps) {
  return (
    <section className="flex flex-col [&_[data-slot=form-field-label]]:pb-0 [&_[data-slot=input]]:h-9 [&_[data-slot=input]]:border-[rgb(10_41_71/0.18)] [&_[data-slot=input]]:border-b [&_form>div+div]:mt-3">
      <NotebookHeading>{title}</NotebookHeading>
      <p className="mb-3 text-foreground-sub text-xs leading-5">
        {phrases(description)}
      </p>
      {children}
    </section>
  );
}
