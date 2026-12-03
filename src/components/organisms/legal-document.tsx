import { NotebookHeading } from "@/components/atoms/notebook-heading";
import { phrases } from "@/components/atoms/phrases";
import { TextLink } from "@/components/atoms/text-link";

type LegalSection = { h: string; p: string[] };

type LegalDocumentProps = {
  title: string;
  intro: string;
  sections: LegalSection[];
  updatedLabel: string;
  updated: string;
  contactLabel: string;
  contactHref: string;
  layout?: "sections" | "table";
};

export function LegalDocument({
  title,
  intro,
  sections,
  updatedLabel,
  updated,
  contactLabel,
  contactHref,
  layout = "sections",
}: LegalDocumentProps) {
  const paragraphs = (section: LegalSection, index: number) => (
    <>
      {section.p.map((paragraph) => (
        <p
          key={paragraph}
          className="text-[13px] text-foreground-sub leading-7"
        >
          {phrases(paragraph)}
        </p>
      ))}
      {index === sections.length - 1 && (
        <TextLink href={contactHref} className="text-[13px] leading-7">
          {contactLabel}
        </TextLink>
      )}
    </>
  );

  return (
    <div className="flex flex-col">
      <header>
        <h1 className="font-bold font-display text-[22px] leading-8">
          {title}
        </h1>
        <p className="text-paper-muted text-xs leading-7">
          {updatedLabel}: {updated}
        </p>
      </header>
      <p className="mt-6 text-[13px] text-foreground-sub leading-7">
        {phrases(intro)}
      </p>
      {layout === "table" ? (
        <dl className="mt-7 border-[rgb(10_41_71/0.12)] border-t">
          {sections.map((section, index) => (
            <div
              key={section.h}
              className="grid grid-cols-1 gap-x-6 border-[rgb(10_41_71/0.12)] border-b py-2.5 md:grid-cols-[200px_minmax(0,1fr)]"
            >
              <dt className="font-semibold text-paper-label text-xs leading-7">
                {phrases(section.h)}
              </dt>
              <dd>{paragraphs(section, index)}</dd>
            </div>
          ))}
        </dl>
      ) : (
        sections.map((section, index) => (
          <section key={section.h} className="mt-9">
            <NotebookHeading className="text-base lg:text-base">
              {phrases(section.h)}
            </NotebookHeading>
            {paragraphs(section, index)}
          </section>
        ))
      )}
    </div>
  );
}
