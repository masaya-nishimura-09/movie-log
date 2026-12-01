import type { JSONContent } from "@tiptap/react";

export function hasContent(node: JSONContent): boolean {
  return (
    node.type === "image" ||
    (node.text ?? "").trim() !== "" ||
    (node.content ?? []).some(hasContent)
  );
}
