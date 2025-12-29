import { NextRequest, NextResponse } from "next/server";

const BACKEND_BASE_URL = process.env.BACKEND_BASE_URL ?? "http://127.0.0.1:8000";

async function unwrapParams(
  params: { slug: string } | Promise<{ slug: string }>
): Promise<{ slug: string }> {
  return await Promise.resolve(params);
}

export async function GET(
  _req: NextRequest,
  ctx: { params: { slug: string } | Promise<{ slug: string }> }
) {
  const { slug } = await unwrapParams(ctx.params);

  if (!slug) {
    return NextResponse.json({ error: "Missing slug" }, { status: 400 });
  }

  const r = await fetch(`${BACKEND_BASE_URL}/news/${encodeURIComponent(slug)}`, {
    cache: "no-store",
  });

  const text = await r.text();
  return new NextResponse(text, {
    status: r.status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}
