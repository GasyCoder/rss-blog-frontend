import { NextResponse } from "next/server";

const BACKEND_BASE_URL = process.env.BACKEND_BASE_URL ?? "http://127.0.0.1:8000";

export async function POST() {
  const r = await fetch(`${BACKEND_BASE_URL}/sync`, { method: "POST" });
  const text = await r.text();

  return new NextResponse(text, {
    status: r.status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}
