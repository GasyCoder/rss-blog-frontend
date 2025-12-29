"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type Article = {
  id?: number;
  title: string;
  slug: string;
  source?: string | null;
  published_at?: string | null;
};

type NewsResponse = {
  items?: Article[];
  inserted?: number;
  status?: string;
  error?: string;
};

function formatDate(iso?: string | null): string {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleString();
  } catch {
    return "";
  }
}

export default function NewsList({ initialLimit }: { initialLimit: number }) {
  const [limit, setLimit] = useState<number>(initialLimit);
  const [items, setItems] = useState<Article[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [syncing, setSyncing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // évite les doubles fetch en mode dev/StrictMode
  const didInit = useRef(false);

  const safeLimit = useMemo(() => {
    if (!Number.isFinite(limit) || limit < 1) return 30;
    if (limit > 200) return 200;
    return Math.floor(limit);
  }, [limit]);

  const load = useCallback(async (lim: number) => {
    setLoading(true);
    setError(null);

    try {
      const r = await fetch(`/api/news?limit=${encodeURIComponent(String(lim))}`, {
        cache: "no-store",
      });

      const data = (await r.json().catch(() => ({}))) as NewsResponse;

      if (!r.ok) {
        setItems([]);
        setError(data.error ?? `Erreur HTTP ${r.status}`);
        return;
      }

      const list = Array.isArray(data.items) ? data.items : [];
      setItems(list.filter((a) => Boolean(a?.slug && a?.title)));
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Erreur réseau";
      setItems([]);
      setError(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  const syncNow = useCallback(async () => {
    setSyncing(true);
    setError(null);

    try {
      const r = await fetch("/api/sync", { method: "POST" });
      const data = (await r.json().catch(() => ({}))) as NewsResponse;

      if (!r.ok) {
        setError(data.error ?? `Sync échoué HTTP ${r.status}`);
        return;
      }

      // recharge après sync
      await load(safeLimit);
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Erreur réseau (sync)";
      setError(msg);
    } finally {
      setSyncing(false);
    }
  }, [load, safeLimit]);

  useEffect(() => {
    if (didInit.current) return;
    didInit.current = true;
    void load(safeLimit);
  }, [load, safeLimit]);

  return (
    <div className="space-y-6">
      {/* Header + actions */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold">Actualités</h1>
          <p className="mt-1 text-sm text-gray-600">
            Lecture interne via slug, et lien source via redirection.
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <label htmlFor="limit" className="text-sm text-gray-700">
              Limit
            </label>
            <input
              id="limit"
              name="limit"
              inputMode="numeric"
              aria-label="Nombre d’articles à charger"
              placeholder="30"
              title="Nombre d’articles"
              value={String(limit)}
              onChange={(e) => setLimit(Number(e.target.value || 30))}
              className="h-10 w-24 rounded-xl border border-gray-300 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-gray-900/10"
              type="number"
              min={1}
              max={200}
            />
            <button
              type="button"
              onClick={() => void load(safeLimit)}
              className="h-10 rounded-xl border border-gray-300 bg-white px-4 text-sm font-semibold hover:bg-gray-50 disabled:opacity-60"
              disabled={loading || syncing}
            >
              Reload
            </button>
          </div>

          <button
            type="button"
            onClick={() => void syncNow()}
            className="h-10 rounded-xl bg-gray-900 px-4 text-sm font-semibold text-white hover:bg-gray-800 disabled:opacity-60"
            disabled={loading || syncing}
          >
            {syncing ? "Sync..." : "Sync"}
          </button>
        </div>
      </div>

      {/* Errors */}
      {error ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      {/* List */}
      <div className="space-y-3">
        {loading ? (
          <>
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </>
        ) : items.length === 0 ? (
          <div className="rounded-2xl border border-gray-200 bg-white p-5 text-sm text-gray-600">
            Aucun article.
          </div>
        ) : (
          items.map((a) => {
            const slug = a.slug ? encodeURIComponent(a.slug) : "";
            if (!slug) return null;

            return (
              <article key={a.slug} className="rounded-2xl border border-gray-200 bg-white p-4">
                <div className="text-sm text-gray-500">
                  {a.source ?? "Source"} {a.published_at ? `• ${formatDate(a.published_at)}` : ""}
                </div>

                <h2 className="mt-1 text-base font-semibold text-gray-900">{a.title}</h2>

                <div className="mt-3 flex flex-wrap gap-2">
                  {/* ✅ LIRE = page interne */}
                  <Link
                    href={`/news/${slug}`}
                    className="inline-flex h-10 items-center rounded-xl bg-gray-900 px-4 text-sm font-semibold text-white hover:bg-gray-800"
                  >
                    Lire
                  </Link>

                  {/* ✅ SOURCE = redirection API, cliquable */}
                  <a
                    href={`/api/go/${slug}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 items-center rounded-xl border border-gray-300 bg-white px-4 text-sm font-semibold text-gray-900 hover:bg-gray-50"
                  >
                    Source originale
                  </a>
                </div>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}

function SkeletonCard() {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-4">
      <div className="h-4 w-48 animate-pulse rounded bg-gray-200" />
      <div className="mt-2 h-5 w-full animate-pulse rounded bg-gray-200" />
      <div className="mt-4 flex gap-2">
        <div className="h-10 w-24 animate-pulse rounded-xl bg-gray-200" />
        <div className="h-10 w-40 animate-pulse rounded-xl bg-gray-200" />
      </div>
    </div>
  );
}
