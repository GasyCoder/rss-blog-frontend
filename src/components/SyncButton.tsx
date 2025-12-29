"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SyncButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const run = async () => {
    setLoading(true);
    setMsg(null);
    try {
      const r = await fetch("/api/sync", { method: "POST" });
      const data = await r.json().catch(() => ({}));
      if (!r.ok) {
        setMsg(data?.detail || data?.error || "Sync failed");
      } else {
        setMsg(`OK: inserted=${data?.inserted ?? "?"}, fetched=${data?.total_fetched ?? "?"}`);
        router.refresh();
      }
    } catch (e: any) {
      setMsg(String(e?.message ?? e));
    } finally {
      setLoading(false);
      setTimeout(() => setMsg(null), 6000);
    }
  };

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={run}
        disabled={loading}
        className="inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold
                   bg-gray-900 text-white hover:bg-gray-800
                   disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? "Sync..." : "Sync"}
      </button>

      {msg ? (
        <div className="text-xs text-gray-600 border rounded-xl px-3 py-2 bg-white">
          {msg}
        </div>
      ) : null}
    </div>
  );
}
