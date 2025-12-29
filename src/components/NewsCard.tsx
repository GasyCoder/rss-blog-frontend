import Link from "next/link";
import type { Article } from "@/lib/types";

function fmt(dt?: string | null) {
  if (!dt) return null;
  const d = new Date(dt);
  if (Number.isNaN(d.getTime())) return dt;
  return d.toLocaleString();
}

export default function NewsCard({ a }: { a: Article }) {
  return (
    <div className="rounded-2xl border bg-white p-4 shadow-sm hover:shadow-md transition">
      <div className="flex items-start justify-between gap-3">
        <Link
          href={`/news/${a.slug}`}
          className="text-base font-semibold leading-snug text-gray-900 hover:underline"
        >
          {a.title}
        </Link>
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-gray-600">
        {a.source ? <span className="rounded-full border px-2 py-0.5">{a.source}</span> : null}
        {a.published_at ? <span>{fmt(a.published_at)}</span> : null}
      </div>

      <div className="mt-3 flex items-center justify-between">
        <Link
          href={`/news/${a.slug}`}
          className="text-sm font-medium text-gray-900 underline"
        >
          Lire sur mon site
        </Link>

        {/* Optionnel: source */}
        {/* <a className="text-sm text-gray-600 hover:underline" href={`/api/go/${a.slug}`} target="_blank">Source</a> */}
      </div>
    </div>
  );
}
