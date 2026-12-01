import type { JSONContent } from "@tiptap/react";
import { Fragment, type ReactNode } from "react";
import { NotePhotoButton } from "@/components/molecules/note-photo-button";
import { noteProseStyles } from "@/lib/note/prose-styles";
import { cn } from "@/lib/style/cn";

export type NotePhoto = { url: string; label: string };

type NoteBodyProps = {
  content: JSONContent;
  photos?: NotePhoto[];
  className?: string;
};

function renderText(node: JSONContent): ReactNode {
  return (node.marks ?? []).reduce<ReactNode>((children, mark) => {
    if (mark.type === "bold") return <strong>{children}</strong>;
    if (mark.type === "italic") return <em>{children}</em>;
    return children;
  }, node.text ?? "");
}

function renderChildren(node: JSONContent, photos: NotePhoto[]): ReactNode {
  return (node.content ?? []).map((child, index) => (
    // biome-ignore lint/suspicious/noArrayIndexKey: the nodes have no IDs and never reorder
    <Fragment key={index}>{renderNode(child, photos)}</Fragment>
  ));
}

function renderPhoto(node: JSONContent, photos: NotePhoto[]): ReactNode {
  const index = photos.findIndex((photo) => photo.url === node.attrs?.src);
  const photo = photos[index];
  if (!photo) return null;
  return <NotePhotoButton index={index} url={photo.url} label={photo.label} />;
}

export function isShownNode(node: JSONContent, photos: NotePhoto[]): boolean {
  return (
    node.type !== "image" ||
    photos.some((photo) => photo.url === node.attrs?.src)
  );
}

function renderNode(node: JSONContent, photos: NotePhoto[]): ReactNode {
  switch (node.type) {
    case "image":
      return renderPhoto(node, photos);
    case "text":
      return renderText(node);
    case "hardBreak":
      return <br />;
    case "paragraph":
      return (
        <p>{node.content?.length ? renderChildren(node, photos) : <br />}</p>
      );
    case "heading":
      return node.attrs?.level === 3 ? (
        <h3>{renderChildren(node, photos)}</h3>
      ) : (
        <h2>{renderChildren(node, photos)}</h2>
      );
    case "bulletList":
      return <ul>{renderChildren(node, photos)}</ul>;
    case "orderedList":
      return <ol>{renderChildren(node, photos)}</ol>;
    case "listItem":
      return <li>{renderChildren(node, photos)}</li>;
    case "blockquote":
      return <blockquote>{renderChildren(node, photos)}</blockquote>;
    default:
      return renderChildren(node, photos);
  }
}

export function NoteNode({
  node,
  photos = [],
}: {
  node: JSONContent;
  photos?: NotePhoto[];
}) {
  return renderNode(node, photos);
}

export function NoteBody({ content, photos = [], className }: NoteBodyProps) {
  return (
    <div className={cn("break-words", noteProseStyles, className)}>
      {renderChildren(content, photos)}
    </div>
  );
}
