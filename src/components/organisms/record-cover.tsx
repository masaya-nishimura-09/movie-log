import { LocalDate } from "@/components/atoms/local-date";
import { NotebookHeading } from "@/components/atoms/notebook-heading";
import { phrases } from "@/components/atoms/phrases";
import { StarRating } from "@/components/atoms/star-rating";
import { NotebookFields } from "@/components/molecules/notebook-fields";
import { RecordPoster } from "@/components/molecules/record-poster";
import { PosterViewer } from "@/components/organisms/poster-viewer";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/locales";
import type { MovieInfoRow } from "@/lib/record/movie-info-rows";
import { interpolate } from "@/lib/text/interpolate";
import type { RecordDetail } from "@/schemas/record/record";

type RecordCoverProps = {
  lang: Locale;
  record: RecordDetail;
  dict: Dictionary;
};

export function RecordCoverHeader({ lang, record, dict }: RecordCoverProps) {
  const d = dict.recordDetail;
  const poster = (
    <RecordPoster
      posterUrl={record.posterUrl}
      noPosterLabel={dict.recordCard.noPoster}
      sizes="(min-width: 1024px) 152px, 104px"
      className="aspect-auto h-39 shadow-[0_0_0_0.5px_rgb(10_41_71/0.14)] lg:h-56"
    />
  );

  return (
    <div className="flex flex-wrap items-start gap-3.5 lg:gap-7">
      <figure className="relative w-26 shrink-0 lg:w-38">
        {record.posterUrl === "" ? (
          poster
        ) : (
          <PosterViewer
            posterUrl={record.posterUrl}
            title={record.title}
            openLabel={d.posterOpen}
            closeLabel={d.attachmentClose}
          >
            {poster}
          </PosterViewer>
        )}
      </figure>
      <div className="min-w-0 flex-1 basis-40 text-xs leading-7 lg:text-sm">
        <h1 className="break-words font-bold font-display text-[22px] leading-[29px] lg:text-[30px] lg:leading-[39px]">
          {phrases(record.title)}
        </h1>
        {record.originalTitle !== "" &&
          record.originalTitle !== record.title && (
            <p className="text-paper-muted text-xs italic leading-7">
              {record.originalTitle}
            </p>
          )}
        <p>
          <LocalDate
            date={record.watchedAt}
            locale={lang}
            dateStyle="mediumWeekday"
          />
          <span aria-hidden className="mx-2 text-paper-muted">
            ・
          </span>
          {dict.enums.platform[record.platform]}
        </p>
        <p className="flex h-7 items-center">
          <StarRating
            score={record.score}
            label={interpolate(d.scoreValue, { score: record.score })}
            className="gap-0.5 text-xs lg:text-[13px]"
          />
        </p>
        {record.moodTags.length > 0 && (
          <p>
            {record.moodTags
              .map((mood) => dict.enums.moodTag[mood])
              .join(d.moodSeparator)}
          </p>
        )}
      </div>
    </div>
  );
}

export function RecordMovieInfo({
  label,
  rows,
}: {
  label: string;
  rows: MovieInfoRow[];
}) {
  return (
    <section>
      <NotebookHeading size="lg">{label}</NotebookHeading>
      <NotebookFields rows={rows} />
    </section>
  );
}

export function RecordOverview({
  label,
  overview,
}: {
  label: string;
  overview: string;
}) {
  return (
    <section>
      <NotebookHeading size="lg">{label}</NotebookHeading>
      <p className="whitespace-pre-wrap">{overview}</p>
    </section>
  );
}
