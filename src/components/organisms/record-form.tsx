"use client";

import { Toast } from "@base-ui/react/toast";
import { useRouter } from "next/navigation";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { z } from "zod";
import type { ActionResult } from "@/actions/action-result";
import { NotebookHeading } from "@/components/atoms/notebook-heading";
import { NoteEditor } from "@/components/molecules/note-editor";
import { RecordBasicsFields } from "@/components/organisms/record-basics-fields";
import { RecordFormNotebook } from "@/components/organisms/record-form-notebook";
import { RecordMovieFields } from "@/components/organisms/record-movie-fields";
import { useFormSubmit } from "@/hooks/use-form-submit";
import { useMovieAssist } from "@/hooks/use-movie-assist";
import { wideQuery } from "@/hooks/use-wide-screen";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/locales";
import { noteImageUrls } from "@/lib/note/image-urls";
import { resolvePhotos } from "@/lib/note/resolve-photos";
import type { RecordFieldErrors } from "@/lib/record/field-error";
import { errorPages, fieldPage, spreadOf } from "@/lib/record/field-page";
import { readRecordForm } from "@/lib/record/read-record-form";
import { convertWatchedAt } from "@/lib/record/watched-at";
import { dictMessage } from "@/lib/text/dict-message";
import type { MovieSuggestion, MovieValues } from "@/schemas/movie/movie";
import { type Attachment, maxAttachments } from "@/schemas/record/attachment";
import type { RecordFormValues } from "@/schemas/record/record-form";
import { recordInputSchema } from "@/schemas/record/record-input";

type RecordFormProps = {
  mode: "create" | "edit";
  lang: Locale;
  action: (
    previous: ActionResult<string> | undefined,
    formData: FormData,
  ) => Promise<ActionResult<string>>;
  updateRecord: (
    recordId: string,
    previous: ActionResult<string> | undefined,
    formData: FormData,
  ) => Promise<ActionResult<string>>;
  attachments: Attachment[];
  addAttachment: (
    recordId: string,
    formData: FormData,
  ) => Promise<ActionResult<Attachment>>;
  deleteAttachment: (
    recordId: string,
    attachmentId: string,
  ) => Promise<ActionResult<null>>;
  searchMovies: (title: string) => Promise<MovieSuggestion[]>;
  getMovie: (movieId: string) => Promise<MovieValues | undefined>;
  uploadPoster: (formData: FormData) => Promise<ActionResult<string>>;
  values: RecordFormValues;
  titleNote?: ReactNode;
  maxReleaseYear: number;
  backHref: string;
  backLabel: string;
  cancelHref: string;
  closeLabel: string;
  dict: Dictionary["recordForm"];
  enums: Dictionary["enums"];
  editorDict: Dictionary["noteEditor"];
};

function focusField(form: HTMLFormElement | null, fields: string[]) {
  form
    ?.querySelector<HTMLElement>(
      fields
        .flatMap((field) => [
          `[name="${field}"]:not([type=hidden])`,
          `[name^="${field}."]:not([type=hidden])`,
          `[data-field="${field}"]`,
        ])
        .join(", "),
    )
    ?.focus();
}

function isWide() {
  return window.matchMedia(wideQuery).matches;
}

export function RecordForm({
  mode,
  lang,
  action,
  updateRecord,
  attachments,
  addAttachment,
  deleteAttachment,
  searchMovies,
  getMovie,
  uploadPoster,
  values,
  titleNote,
  maxReleaseYear,
  backHref,
  backLabel,
  cancelHref,
  closeLabel,
  dict,
  enums,
  editorDict,
}: RecordFormProps) {
  const { state, failure, pending, submit } = useFormSubmit(
    action,
    convertWatchedAt,
  );
  const movie = useMovieAssist(values, getMovie);
  const [picked, setPicked] = useState(false);
  const [page, setPage] = useState(0);
  const notePhotos = useRef(new Map<string, File>());
  const [noteUrls, setNoteUrls] = useState<string[]>([]);
  const [stepErrors, setStepErrors] = useState<RecordFieldErrors>();
  const errors = stepErrors ?? failure?.errors;
  const formRef = useRef<HTMLFormElement>(null);
  const router = useRouter();
  const toastManager = Toast.useToastManager();
  const savedId = state?.success ? state.data : undefined;
  const newNoteUrls = [...new Set(noteUrls)].filter((url) =>
    notePhotos.current.has(url),
  );
  const [initialNoteUrls] = useState(() =>
    values.note ? noteImageUrls(values.note) : [],
  );
  const removed = attachments.filter(
    (attachment) =>
      initialNoteUrls.includes(attachment.imageUrl) &&
      !noteUrls.includes(attachment.imageUrl),
  );
  const changes = useRef({ attachments, removed, newNoteUrls });
  changes.current = { attachments, removed, newNoteUrls };
  const afterSave = useRef({
    router,
    toastManager,
    addAttachment,
    deleteAttachment,
    updateRecord,
  });
  afterSave.current = {
    router,
    toastManager,
    addAttachment,
    deleteAttachment,
    updateRecord,
  };

  useEffect(() => {
    const photos = notePhotos.current;
    return () => {
      for (const url of photos.keys()) URL.revokeObjectURL(url);
    };
  }, []);

  useEffect(() => {
    if (savedId === undefined) return;
    const {
      router,
      toastManager,
      addAttachment,
      deleteAttachment,
      updateRecord,
    } = afterSave.current;
    const { attachments, removed, newNoteUrls } = changes.current;
    const form = formRef.current;
    (async () => {
      let ok = true;
      for (const attachment of removed) {
        const result = await deleteAttachment(savedId, attachment.attachmentId);
        if (!result.success) ok = false;
      }
      const uploaded = new Map<string, string>();
      for (const url of newNoteUrls) {
        const file = notePhotos.current.get(url);
        if (!file) continue;
        const formData = new FormData();
        formData.set("file", file);
        const result = await addAttachment(savedId, formData);
        if (result.success) uploaded.set(url, result.data.imageUrl);
        else ok = false;
      }
      if (form) {
        const formData = new FormData(form);
        const saved = String(formData.get("note") ?? "null");
        const note = JSON.parse(saved);
        if (note) {
          const resolved = JSON.stringify(
            resolvePhotos(
              note,
              uploaded,
              new Set([
                ...attachments
                  .filter((attachment) => !removed.includes(attachment))
                  .map((attachment) => attachment.imageUrl),
                ...uploaded.values(),
              ]),
            ),
          );
          if (resolved !== saved) {
            formData.set("note", resolved);
            convertWatchedAt(formData);
            const result = await updateRecord(savedId, undefined, formData);
            if (!result.success) ok = false;
          }
        }
      }
      if (!ok) toastManager.add({ title: dict.attachmentsUploadFailed });
      router.push(`/${lang}/records/${savedId}`);
    })();
  }, [savedId, lang, dict.attachmentsUploadFailed]);

  useEffect(() => {
    setStepErrors(undefined);
    const [first] = errorPages(failure?.errors);
    if (first === undefined) return;
    setPage(first);
    const fields = Object.keys(failure?.errors ?? {}).filter(
      (field) => fieldPage(field) === first,
    );
    requestAnimationFrame(() => focusField(formRef.current, fields));
  }, [failure]);

  const visiblePages = (current: number) =>
    isWide() ? [spreadOf(current) * 2, spreadOf(current) * 2 + 1] : [current];

  const goNext = () => {
    const form = formRef.current;
    if (!form) return;
    const formData = new FormData(form);
    convertWatchedAt(formData);
    const result = recordInputSchema.safeParse(readRecordForm(formData));
    const pages = visiblePages(page);
    const invalid: RecordFieldErrors = Object.fromEntries(
      Object.entries(
        result.success ? {} : z.flattenError(result.error).fieldErrors,
      ).filter(([field]) => pages.includes(fieldPage(field))),
    );
    const invalidFields = Object.keys(invalid);
    if (invalidFields.length > 0) {
      setStepErrors(invalid);
      focusField(form, invalidFields);
      return;
    }
    setStepErrors({});
    setPage(isWide() ? (spreadOf(page) + 1) * 2 : page + 1);
  };

  const goBack = () => {
    setStepErrors({});
    setPage(isWide() ? (spreadOf(page) - 1) * 2 : page - 1);
  };

  const alert =
    failure && !failure.errors
      ? (dictMessage(dict, failure.messageKey) ?? dict.unexpectedError)
      : undefined;
  const missingCount = Object.keys(errors ?? {}).length;
  const photoTotal = attachments.length - removed.length + newNoteUrls.length;

  return (
    <form
      ref={formRef}
      data-record-form=""
      onSubmit={(event) => {
        setStepErrors(undefined);
        submit(event);
      }}
      noValidate
      className="flex flex-1 flex-col"
    >
      <RecordFormNotebook
        mode={mode}
        page={page}
        onBack={goBack}
        onNext={goNext}
        missingCount={missingCount}
        alert={alert}
        backHref={backHref}
        backLabel={backLabel}
        cancelHref={cancelHref}
        saving={pending || savedId !== undefined}
        dict={dict}
        panels={[
          <RecordBasicsFields
            key="basics"
            lang={lang}
            values={values}
            posterUrl={movie.values.posterUrl}
            posterVersion={movie.version}
            title={movie.title}
            titleNote={
              picked ? dict.titleSelected : (titleNote ?? dict.titleHint)
            }
            onTitleChange={movie.setTitle}
            searchMovies={searchMovies}
            onMovieSelect={(movieId) => {
              setPicked(true);
              movie.select(movieId);
            }}
            uploadPoster={uploadPoster}
            errors={errors}
            dict={dict}
            enums={enums}
            closeLabel={closeLabel}
          />,
          <RecordMovieFields
            key={`movie-${movie.version}`}
            lang={lang}
            values={movie.values}
            errors={errors}
            maxReleaseYear={maxReleaseYear}
            dict={dict}
            enums={enums}
            closeLabel={closeLabel}
          />,
          <NoteEditor
            key="note"
            id="note"
            name="note"
            defaultValue={values.note}
            dict={editorDict}
            invalid={Boolean(errors?.note)}
            heading={<NotebookHeading>{dict.note}</NotebookHeading>}
            error={errors?.note ? dict.errors.note : undefined}
            canAddPhoto={photoTotal < maxAttachments}
            onPhotoAdd={(url, file) => notePhotos.current.set(url, file)}
            onPhotosChange={setNoteUrls}
          />,
        ]}
      />
    </form>
  );
}
