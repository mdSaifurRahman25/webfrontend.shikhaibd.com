import { NextResponse } from "next/server";

/**
 * IndexNow instant search-engine ping endpoint (ready for post-launch SEO).
 * Protected by INDEXNOW_ADMIN_SECRET and INDEXNOW_KEY environment variables.
 */
export async function POST(request: Request) {
  const adminSecret = process.env.INDEXNOW_ADMIN_SECRET;
  const indexNowKey = process.env.INDEXNOW_KEY;

  if (!adminSecret || !indexNowKey) {
    return NextResponse.json(
      { success: false, message: "IndexNow is not enabled yet (pre-launch mode)." },
      { status: 503 }
    );
  }

  const providedSecret = request.headers.get("x-indexnow-secret");
  if (providedSecret !== adminSecret) {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 }
    );
  }

  const body = (await request.json().catch(() => ({}))) as { urlList?: string[] };
  const urlList = Array.isArray(body.urlList) ? body.urlList.slice(0, 100) : [];

  if (urlList.length === 0) {
    return NextResponse.json(
      { success: false, message: "urlList must contain at least one URL" },
      { status: 400 }
    );
  }

  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      host: "shikhaibd.com",
      key: indexNowKey,
      keyLocation: `https://shikhaibd.com/${indexNowKey}.txt`,
      urlList,
    }),
  });

  return NextResponse.json(
    { success: res.ok, status: res.status, submitted: urlList.length },
    { status: res.ok ? 200 : 502 }
  );
}
