import { NextRequest, NextResponse } from "next/server";

const BACKEND_BASE_URL = process.env.BACKEND_BASE_URL ?? "http://127.0.0.1:8000";

type Article = { original_url?: string | null };

async function unwrapParams(
  params: { slug: string } | Promise<{ slug: string }>
): Promise<{ slug: string }> {
  return await Promise.resolve(params);
}

function isValidHttpUrl(url: string): boolean {
  try {
    const u = new URL(url);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
}

export async function GET(
  req: NextRequest,
  ctx: { params: { slug: string } | Promise<{ slug: string }> }
) {
  const { slug } = await unwrapParams(ctx.params);

  if (!slug) {
    return NextResponse.json({ error: "Missing slug" }, { status: 400 });
  }

  const r = await fetch(`${BACKEND_BASE_URL}/news/${encodeURIComponent(slug)}`, {
    cache: "no-store",
  });

  const data = (await r.json().catch(() => ({}))) as Article;
  const originalUrl = data.original_url ?? null;

  // fallback: si pas d'URL source => retourne à la page interne
  if (!r.ok || !originalUrl || !isValidHttpUrl(originalUrl)) {
    return NextResponse.redirect(new URL(`/news/${encodeURIComponent(slug)}`, req.url), 302);
  }

  return NextResponse.redirect(originalUrl, 302);
}
