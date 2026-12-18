import { connection, NextResponse, type NextRequest } from "next/server";

// Called once a day by Vercel Cron (vercel.json) so the free Supabase project isn't paused
// for inactivity while the site has few visitors. It calls public.ping(), which returns 1:
// no table is read or written and no counter changes. Remove it once real traffic keeps the project busy.

export async function GET(request: NextRequest) {
  await connection(); // run on each request, never at build time
  // Vercel sends "Authorization: Bearer <CRON_SECRET>" when that variable is set.
  const secret = process.env.CRON_SECRET;
  if (secret && request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return NextResponse.json({ ok: false, reason: "not configured" }, { status: 500 });

  try {
    // public.ping() returns 1 and reads no table (supabase/migrations/20261218_ping.sql).
    const res = await fetch(`${url}/rest/v1/rpc/ping`, {
      method: "POST",
      headers: { apikey: key, "Content-Type": "application/json" },
      body: "{}",
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) console.error("[keepalive] Supabase responded", res.status, await res.text());
    return NextResponse.json({ ok: res.ok }, { status: res.ok ? 200 : 502, headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("[keepalive] failed", err);
    return NextResponse.json({ ok: false }, { status: 502 });
  }
}
