import type { ReactNode } from "react";

type CVEntryProps = {
  title: string;
  employer: string;
  date: string;
  children?: ReactNode;
};

export default function CVEntry({
  title,
  employer,
  date,
  children,
}: CVEntryProps) {
  return (
    <article
      className="relative bg-slate-900
      border border-slate-800 rounded-2xl
      p-6 hover:border-blue-500/50"
    >
      <div
        className="absolute -left-[41px]
        top-8 w-4 h-4 rounded-full
        bg-blue-500 ring-4 ring-slate-950"
      />

      <span
        className="inline-block
        bg-blue-500/10 text-blue-400
        px-3 py-1 rounded-full text-sm"
      >
        {date}
      </span>

      <h3 className="text-2xl font-bold mt-4">{title}</h3>

      <p className="text-blue-300 mt-2">{employer}</p>

      <div
        className="text-slate-400 mt-4
        leading-relaxed whitespace-pre-wrap
        break-words"
      >
        {children}
      </div>
    </article>
  );
}
