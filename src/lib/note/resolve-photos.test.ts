import { describe, expect, it } from "vitest";
import { resolvePhotos } from "@/lib/note/resolve-photos";

const image = (src: string) => ({ type: "image", attrs: { src } });
const paragraph = {
  type: "paragraph",
  content: [{ type: "text", text: "本文" }],
};

describe("resolvePhotos", () => {
  it("replaces the preview URL of an uploaded photo with its image URL", () => {
    expect(
      resolvePhotos(
        { type: "doc", content: [paragraph, image("blob:1"), paragraph] },
        new Map([["blob:1", "https://example.com/1.jpg"]]),
        new Set(["https://example.com/1.jpg"]),
      ),
    ).toEqual({
      type: "doc",
      content: [paragraph, image("https://example.com/1.jpg"), paragraph],
    });
  });

  it("keeps photos that are still attached", () => {
    const doc = { type: "doc", content: [image("https://example.com/2.jpg")] };
    expect(
      resolvePhotos(doc, new Map(), new Set(["https://example.com/2.jpg"])),
    ).toEqual(doc);
  });

  it("removes photos that failed to upload or are no longer attached, including nested ones", () => {
    expect(
      resolvePhotos(
        {
          type: "doc",
          content: [
            image("blob:1"),
            image("https://example.com/3.jpg"),
            {
              type: "blockquote",
              content: [paragraph, image("https://example.com/3.jpg")],
            },
          ],
        },
        new Map(),
        new Set(),
      ),
    ).toEqual({
      type: "doc",
      content: [{ type: "blockquote", content: [paragraph] }],
    });
  });
});
