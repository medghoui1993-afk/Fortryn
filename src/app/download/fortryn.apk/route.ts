import { NextResponse, type NextRequest } from "next/server";

// Share this link: https://fortryn.com/download/fortryn.apk
// It adds 1 to today's download count (no IP, nothing about the person), then sends the file.
// The migration supabase/migrations/20261211_app_downloads.sql must be applied for counting;
// without it the download still works.

const VERSION = "1.0.0";
const FILE = `/apk/fortryn-${VERSION}.apk`;

// Link previews in chat apps fetch the URL without anyone downloading.
const PREVIEW_BOTS = /whatsapp|facebookexternalhit|telegrambot|twitterbot|slackbot|discordbot|linkedinbot|skypeuripreview|bot|crawler|spider/i;

async function countDownload() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return;
  try {
    const res = await fetch(`${url}/rest/v1/rpc/count_download`, {
      method: "POST",
      headers: { apikey: key, "Content-Type": "application/json" },
      body: JSON.stringify({ p_version: VERSION }),
      cache: "no-store",
      signal: AbortSignal.timeout(2000),
    });
    if (!res.ok) console.error("[download] Supabase responded", res.status, await res.text());
  } catch (err) {
    console.error("[download] count failed", err);
  }
}

export async function GET(request: NextRequest) {
  const ua = request.headers.get("user-agent") ?? "";
  if (!PREVIEW_BOTS.test(ua)) await countDownload();

  const res = NextResponse.redirect(new URL(FILE, request.url), 302);
  res.headers.set("Cache-Control", "no-store");
  return res;
}
