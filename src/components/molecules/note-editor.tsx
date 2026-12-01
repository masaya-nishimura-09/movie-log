"use client";

import Image from "@tiptap/extension-image";
import { TextSelection } from "@tiptap/pm/state";
import {
  EditorContent,
  type JSONContent,
  useEditor,
  useEditorState,
} from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import {
  Bold,
  Heading2,
  Heading3,
  ImagePlus,
  Italic,
  List,
  ListOrdered,
  type LucideIcon,
  Quote,
} from "lucide-react";
import { type ReactNode, useRef, useState } from "react";
import type { Dictionary } from "@/i18n/get-dictionary";
import { noteImageUrls } from "@/lib/note/image-urls";
import { notebookProseStyles, notePhotoStyles } from "@/lib/note/prose-styles";
import { cn } from "@/lib/style/cn";
import { interpolate } from "@/lib/text/interpolate";
import { posterContentTypes, posterMaxBytes } from "@/schemas/media/media";
import { maxAttachments } from "@/schemas/record/attachment";

type NoteEditorProps = {
  name: string;
  defaultValue?: JSONContent;
  dict: Dictionary["noteEditor"];
  heading: ReactNode;
  id?: string;
  invalid?: boolean;
  error?: string;
  canAddPhoto?: boolean;
  onPhotoAdd?: (url: string, file: File) => void;
  onPhotosChange?: (urls: string[]) => void;
};

type ToolKey =
  | "bold"
  | "italic"
  | "heading"
  | "subheading"
  | "bulletList"
  | "orderedList"
  | "blockquote";

export function NoteEditor({
  name,
  defaultValue,
  dict,
  heading,
  id,
  invalid = false,
  error,
  canAddPhoto = true,
  onPhotoAdd,
  onPhotosChange,
}: NoteEditorProps) {
  const [json, setJson] = useState<JSONContent | undefined>(defaultValue);
  const [count, setCount] = useState(0);
  const [photoError, setPhotoError] = useState<string>();
  const fileRef = useRef<HTMLInputElement>(null);
  const changePhotos = useRef(onPhotosChange);
  changePhotos.current = onPhotosChange;
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        code: false,
        codeBlock: false,
        horizontalRule: false,
        strike: false,
        underline: false,
        link: false,
      }),
      Image.extend({ parseHTML: () => [] }),
    ],
    content: defaultValue,
    immediatelyRender: false,
    editorProps: {
      attributes: {
        ...(id ? { id } : {}),
        "data-field": name,
        class: cn(
          "min-h-[calc(100%-1.75rem)] px-0.5 outline-none",
          notebookProseStyles,
          notePhotoStyles,
          "[&_img.ProseMirror-selectednode]:outline-2 [&_img.ProseMirror-selectednode]:outline-ring",
        ),
        role: "textbox",
        "aria-label": dict.body,
        "aria-multiline": "true",
      },
    },
    onCreate: ({ editor: current }) => {
      const next = current.getJSON();
      setJson(next);
      setCount(current.getText().replace(/\s/g, "").length);
      changePhotos.current?.(noteImageUrls(next));
    },
    onUpdate: ({ editor: current }) => {
      const next = current.getJSON();
      setJson(next);
      setCount(current.getText().replace(/\s/g, "").length);
      changePhotos.current?.(noteImageUrls(next));
    },
  });
  const active = useEditorState({
    editor,
    selector: ({ editor: current }): Record<ToolKey, boolean> => ({
      bold: current?.isActive("bold") ?? false,
      italic: current?.isActive("italic") ?? false,
      heading: current?.isActive("heading", { level: 2 }) ?? false,
      subheading: current?.isActive("heading", { level: 3 }) ?? false,
      bulletList: current?.isActive("bulletList") ?? false,
      orderedList: current?.isActive("orderedList") ?? false,
      blockquote: current?.isActive("blockquote") ?? false,
    }),
  });

  const tools: {
    key: ToolKey;
    label: string;
    Icon: LucideIcon;
    run: () => void;
  }[] = [
    {
      key: "heading",
      label: dict.heading,
      Icon: Heading2,
      run: () => editor?.chain().focus().toggleHeading({ level: 2 }).run(),
    },
    {
      key: "subheading",
      label: dict.subheading,
      Icon: Heading3,
      run: () => editor?.chain().focus().toggleHeading({ level: 3 }).run(),
    },
    {
      key: "bold",
      label: dict.bold,
      Icon: Bold,
      run: () => editor?.chain().focus().toggleBold().run(),
    },
    {
      key: "italic",
      label: dict.italic,
      Icon: Italic,
      run: () => editor?.chain().focus().toggleItalic().run(),
    },
    {
      key: "bulletList",
      label: dict.bulletList,
      Icon: List,
      run: () => editor?.chain().focus().toggleBulletList().run(),
    },
    {
      key: "orderedList",
      label: dict.orderedList,
      Icon: ListOrdered,
      run: () => editor?.chain().focus().toggleOrderedList().run(),
    },
    {
      key: "blockquote",
      label: dict.blockquote,
      Icon: Quote,
      run: () => editor?.chain().focus().toggleBlockquote().run(),
    },
  ];

  const insertPhoto = (file: File | undefined) => {
    if (!file || !editor) return;
    if (
      file.size === 0 ||
      file.size > posterMaxBytes ||
      !posterContentTypes.includes(file.type)
    ) {
      setPhotoError(dict.photoInvalid);
      return;
    }
    if (!canAddPhoto) {
      setPhotoError(interpolate(dict.photoLimit, { max: maxAttachments }));
      return;
    }
    setPhotoError(undefined);
    const url = URL.createObjectURL(file);
    onPhotoAdd?.(url, file);
    editor
      .chain()
      .focus()
      .setImage({ src: url })
      .command(({ tr }) => {
        const after = tr.selection.to;
        const paragraph = tr.doc.type.schema.nodes.paragraph;
        if (paragraph && !tr.doc.nodeAt(after)?.isTextblock) {
          tr.insert(after, paragraph.create());
        }
        tr.setSelection(TextSelection.create(tr.doc, after + 1));
        return true;
      })
      .run();
  };

  return (
    <div className="flex h-full min-h-56 flex-col">
      <div className="flex flex-col items-start gap-x-2 lg:h-7 lg:flex-row lg:items-center lg:justify-between">
        {heading}
        <div
          role="toolbar"
          aria-label={dict.toolbar}
          className="flex h-7 items-center rounded-lg bg-[rgb(10_41_71/0.05)] px-0.5"
        >
          {tools.map(({ key, label, Icon, run }) => (
            <button
              key={key}
              type="button"
              aria-label={label}
              title={label}
              aria-pressed={active?.[key] ?? false}
              className={cn(
                "grid h-6 w-7 place-items-center rounded-md text-paper-ink outline-none hover:bg-[rgb(10_41_71/0.08)] focus-visible:ring-2 focus-visible:ring-ring lg:w-7.5",
                active?.[key] && "bg-[rgb(139_94_60/0.18)]",
              )}
              onClick={run}
            >
              <Icon className="size-3.5" aria-hidden />
            </button>
          ))}
          {onPhotoAdd && (
            <>
              <button
                type="button"
                aria-label={dict.photo}
                title={dict.photo}
                className="grid h-6 w-7 place-items-center rounded-md text-paper-ink outline-none hover:bg-[rgb(10_41_71/0.08)] focus-visible:ring-2 focus-visible:ring-ring lg:w-7.5"
                onClick={() => fileRef.current?.click()}
              >
                <ImagePlus className="size-3.5" aria-hidden />
              </button>
              <input
                ref={fileRef}
                type="file"
                accept={posterContentTypes.join(",")}
                hidden
                onChange={(event) => {
                  insertPhoto(event.target.files?.[0]);
                  event.target.value = "";
                }}
              />
            </>
          )}
        </div>
      </div>
      <div
        className={cn(
          "mt-7 flex-1 bg-[linear-gradient(to_bottom,transparent_21px,var(--paper-line)_21px,var(--paper-line)_22px,transparent_22px)] bg-size-[100%_28px] bg-local",
          invalid && "rounded-sm ring-1 ring-destructive",
        )}
      >
        <EditorContent editor={editor} className="h-full" />
      </div>
      <p className="flex h-7 shrink-0 items-center justify-between gap-3 text-paper-muted text-xs">
        <span role="alert" className="text-destructive-foreground">
          {error ?? photoError}
        </span>
        {interpolate(dict.charCount, { count: count.toLocaleString() })}
      </p>
      <input type="hidden" name={name} value={JSON.stringify(json ?? null)} />
    </div>
  );
}
