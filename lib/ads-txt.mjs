const VALID_PUBLISHER_ID = /^pub-\d{16}$/;
const ZERO_PUBLISHER_ID = /^pub-0+$/;

/**
 * Formats a standard Google AdSense ads.txt record when given a valid
 * publisher ID (pub-XXXXXXXXXXXXXXXX). Returns null when unset or invalid.
 */
export function formatAdsTxt(rawPublisherId) {
  const id = typeof rawPublisherId === "string" ? rawPublisherId.trim() : "";
  if (!VALID_PUBLISHER_ID.test(id) || ZERO_PUBLISHER_ID.test(id)) return null;
  return `google.com, ${id}, DIRECT, f08c47fec0942fa0\n`;
}

/**
 * Handles GET/HEAD /ads.txt on the Cloudflare Worker.
 * Disabled by default: returns a 404 response until env.ADSENSE_PUBLISHER_ID
 * is configured with a real Google AdSense publisher ID.
 */
export function handleAdsTxt(request, env) {
  const url = new URL(request.url);
  if (url.pathname !== "/ads.txt" && url.pathname !== "/ads.txt/") return null;
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response("Method Not Allowed", { status: 405, headers: { Allow: "GET, HEAD" } });
  }
  const body = formatAdsTxt(env?.ADSENSE_PUBLISHER_ID);
  if (!body) {
    return new Response("Not Found", {
      status: 404,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  }
  return new Response(request.method === "HEAD" ? null : body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
