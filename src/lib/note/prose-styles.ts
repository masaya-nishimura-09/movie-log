export const noteProseStyles =
  "text-base text-foreground leading-loose [&>:first-child]:mt-0 [&>:last-child]:mb-0 [&_blockquote]:mb-6 [&_blockquote]:border-input [&_blockquote]:border-l-4 [&_blockquote]:pl-4 [&_blockquote]:text-foreground-sub [&_blockquote>p:last-child]:mb-0 [&_h2]:mt-10 [&_h2]:mb-4 [&_h2]:scroll-mt-28 xl:[&_h2]:scroll-mt-20 [&_h2]:font-bold [&_h2]:text-xl [&_h3]:mt-8 [&_h3]:mb-3 [&_h3]:scroll-mt-28 xl:[&_h3]:scroll-mt-20 [&_h3]:font-bold [&_h3]:text-lg [&_li>p]:mb-1 [&_li_ol]:mb-0 [&_li_ul]:mb-0 [&_ol]:mb-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:mb-6 [&_ul]:mb-6 [&_ul]:list-disc [&_ul]:pl-6";

export const notebookProseStyles = [
  "break-words text-sm leading-7 lg:text-[15px] [&_strong]:font-bold",
  "[&>*]:m-0 [&>:is(h2,h3):not(:first-child)]:mt-10.5 [&>:is(ul,ol,blockquote):not(:first-child)]:mt-7 [&>:is(ul,ol,blockquote)]:mb-7 [&>:is(h2,h3)+:not(blockquote)]:mt-0!",
  "[&>:is(h2,h3)]:clear-both [&>:is(h2,h3)]:font-bold [&>:is(h2,h3)]:font-display [&>:is(h2,h3)]:leading-7",
  "[&>h2]:flex [&>h2]:min-h-7 [&>h2]:items-center [&>h2]:gap-2.5 [&>h2]:text-[19px] lg:[&>h2]:text-[21px] [&>h2]:after:mb-1.75 [&>h2]:after:ml-3 [&>h2]:after:h-[1.5px] [&>h2]:after:shrink-0 [&>h2]:after:grow [&>h2]:after:basis-8 [&>h2]:after:self-end [&>h2]:after:bg-current [&>h2]:after:content-['']",
  "[&>h3]:text-base lg:[&>h3]:text-[17px]",
  "[&_ol]:list-decimal [&_ol]:pl-6 [&_ul]:list-disc [&_ul]:pl-6",
  "[&>blockquote]:relative [&>blockquote]:pt-1 [&>blockquote]:pl-9 [&>blockquote]:text-[15px] [&>blockquote]:text-paper-ink [&>blockquote]:leading-7 lg:[&>blockquote]:text-base",
  "[&>blockquote]:before:absolute [&>blockquote]:before:-top-1.5 [&>blockquote]:before:left-0 [&>blockquote]:before:font-[Georgia,serif] [&>blockquote]:before:text-(--brown) [&>blockquote]:before:text-5xl [&>blockquote]:before:leading-none [&>blockquote]:before:content-['“']",
].join(" ");

export const notePhotoStyles =
  "[&>:is(img,button)]:my-7 [&>:is(img,button):first-child]:mt-0 [&_img]:block [&_img]:max-h-49 [&>img]:max-w-1/2 [&_img]:bg-white [&_img]:p-1.5 [&_img]:shadow-[0_5px_12px_rgb(10_41_71/0.15)] lg:[&_img]:p-1.75";

export const notebookPhotoStyles =
  "[&>button]:float-right [&>button]:mt-1.5! [&>button]:mb-2! [&>button]:ml-3.5! [&>button]:w-35 [&>button]:max-w-none lg:[&>button]:ml-5! lg:[&>button]:w-50 [&_img]:block [&_img]:aspect-4/3 [&_img]:w-full [&_img]:object-cover [&_img]:shadow-[0_0_0_0.5px_rgb(10_41_71/0.14)]";
