import type { ReactNode } from "react";
import { phrases } from "@/components/atoms/phrases";
import { SupportForm } from "@/components/organisms/support-form";
import type { Dictionary } from "@/i18n/get-dictionary";

type SupportDeskProps = {
  action: Parameters<typeof SupportForm>[0]["action"];
  dict: Dictionary["support"];
  notes: ReactNode;
  back: ReactNode;
};

export function SupportDesk({ action, dict, notes, back }: SupportDeskProps) {
  return (
    <div className="flex flex-col">
      <div className="mb-5 flex">{back}</div>
      <h1 className="font-bold font-display text-lg leading-7">{dict.title}</h1>
      <div className="mt-1.5 text-muted-foreground text-xs [&_p]:leading-5.5!">
        <p>{phrases(dict.intro)}</p>
        <p>{phrases(dict.introRequest)}</p>
      </div>
      <SupportForm action={action} dict={dict} />
      <div className="mt-3 flex justify-center">{notes}</div>
    </div>
  );
}
