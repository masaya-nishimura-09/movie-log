import type { ReactNode } from "react";

type TocChapterHeadingProps = {
  children: ReactNode;
  note?: string;
};

export function TocChapterHeading({ children, note }: TocChapterHeadingProps) {
  return (
    <div className="flex h-12 items-end gap-2 pb-1 lg:h-14 lg:gap-2.5 lg:pb-1.5">
      <h2 className="flex items-center gap-1 font-bold font-display text-base leading-5.5 lg:text-lg lg:leading-6">
        {children}
        {note && (
          <span className="font-normal text-paper-muted text-xs">{note}</span>
        )}
      </h2>
      <span
        aria-hidden="true"
        className="mb-1.25 ml-3 h-[1.5px] shrink-0 grow basis-8 bg-paper-ink"
      />
    </div>
  );
}
