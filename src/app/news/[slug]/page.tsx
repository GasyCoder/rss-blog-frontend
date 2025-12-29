import Link from "next/link";
import { notFound } from "next/navigation";

const BACKEND_BASE_URL = process.env.BACKEND_BASE_URL ?? "http://127.0.0.1:8000";

type Article = {
  title: string;
  slug: string;
  source?: string | null;
  published_at?: string | null;
  excerpt?: string | null;
  summary?: string | null;
  original_url?: string | null;
};

async function unwrapParams(
  params: { slug: string } | Promise<{ slug: string }>
): Promise<{ slug: string }> {
  return await Promise.resolve(params);
}

function formatDate(iso?: string | null): string {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleString();
  } catch {
    return "";
  }
}

export default async function NewsDetailPage({
  params,
}: {
  params: { slug: string } | Promise<{ slug: string }>;
}) {
  const { slug } = await unwrapParams(params);
  if (!slug) notFound();

  const r = await fetch(`${BACKEND_BASE_URL}/news/${encodeURIComponent(slug)}`, {
    cache: "no-store",
  });

  if (!r.ok) notFound();

  const item = (await r.json().catch(() => null)) as Article | null;
  if (!item?.slug) notFound();

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8">
      <div className="flex items-center justify-between gap-3">
        <Link href="/" className="text-sm font-semibold text-gray-700 hover:underline">
          ← Retour
        </Link>

        <a
          href={`/api/go/${encodeURIComponent(item.slug)}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-10 items-center rounded-xl border border-gray-300 bg-white px-4 text-sm font-semibold hover:bg-gray-50"
        >
          Source originale
        </a>
      </div>

      <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-5">
        <div className="text-sm text-gray-500">
          {item.source ?? "Source"} {item.published_at ? `• ${formatDate(item.published_at)}` : ""}
        </div>

        <h1 className="mt-2 text-xl font-bold text-gray-900">{item.title}</h1>

        {item.summary ? (
          <p className="mt-4 whitespace-pre-wrap text-gray-800">{item.summary}</p>
        ) : item.excerpt ? (
          <div
            className="prose mt-4 max-w-none"
            dangerouslySetInnerHTML={{ __html: item.excerpt }}
          />
        ) : (
          <p className="mt-4 text-gray-700">Aucun contenu disponible.</p>
        )}
      </div>
    </main>
  );
}
