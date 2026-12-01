import type { JSONContent } from "@tiptap/react";

export function resolvePhotos(
  node: JSONContent,
  uploaded: Map<string, string>,
  attached: Set<string>,
): JSONContent | null {
  if (node.type === "image") {
    const src = String(node.attrs?.src ?? "");
    const url = uploaded.get(src) ?? src;
    return attached.has(url)
      ? { ...node, attrs: { ...node.attrs, src: url } }
      : null;
  }
  if (!node.content) return node;
  return {
    ...node,
    content: node.content.flatMap((child) => {
      const next = resolvePhotos(child, uploaded, attached);
      return next ? [next] : [];
    }),
  };
}
