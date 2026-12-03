import type { ReactNode } from "react";

type NotebookFieldsProps = {
  rows: { key: string; label: string; value: ReactNode }[];
  className?: string;
};

export function NotebookFields({ rows, className }: NotebookFieldsProps) {
  return (
    <dl className={className}>
      {rows.map((row) => (
        <div key={row.key} className="flex items-baseline gap-2">
          <dt className="w-20 shrink-0 font-semibold text-paper-label text-xs leading-7">
            {row.label}
          </dt>
          <dd className="min-w-0 break-words">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
