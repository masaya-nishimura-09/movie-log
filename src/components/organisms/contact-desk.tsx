import type { ComponentProps, ReactNode } from "react";
import { ContactForm } from "@/components/organisms/contact-form";

type ContactDeskProps = ComponentProps<typeof ContactForm> & {
  back: ReactNode;
};

export function ContactDesk({ back, ...form }: ContactDeskProps) {
  return (
    <div className="flex flex-col">
      <div className="mb-5 flex">{back}</div>
      <ContactForm {...form} />
    </div>
  );
}
