"use client";

import { createContext, useContext } from "react";

export const OpenNotePhotoContext = createContext<(index: number) => void>(
  () => {},
);

type NotePhotoButtonProps = {
  index: number;
  url: string;
  label: string;
};

export function NotePhotoButton({ index, url, label }: NotePhotoButtonProps) {
  const open = useContext(OpenNotePhotoContext);
  return (
    <button
      type="button"
      onClick={() => open(index)}
      aria-label={label}
      className="block w-fit max-w-1/2 cursor-zoom-in outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {/* biome-ignore lint/performance/noImgElement: the size comes from the image itself */}
      <img src={url} alt="" />
    </button>
  );
}
