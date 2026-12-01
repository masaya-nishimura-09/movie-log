import type { JSONContent } from "@tiptap/react";

export function noteImageUrls(node: JSONContent): string[] {
  const own =
    node.type === "image" && typeof node.attrs?.src === "string"
      ? [node.attrs.src]
      : [];
  return [...own, ...(node.content ?? []).flatMap(noteImageUrls)];
}
