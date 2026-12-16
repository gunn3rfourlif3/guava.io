import type { ReactNode } from "react";

export default function PolicyPage({ eyebrow, title, updated, children }: { eyebrow: string; title: string; updated?: string; children: ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl px-6 py-14">
      <p className="label text-guava-deep">{eyebrow}</p>
      <h1 className="mt-2 text-5xl font-bold tracking-tight">{title}</h1>
      {updated && <p className="label mt-3 text-steel">Last updated {updated}</p>}
      <div className="mt-10 space-y-10 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_p]:mt-3 [&_p]:leading-relaxed [&_p]:text-steel [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_ul]:text-steel [&_a]:text-guava-deep [&_a]:underline">
        {children}
      </div>
    </div>
  );
}
