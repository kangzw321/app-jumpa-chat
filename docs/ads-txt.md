# /ads.txt Configuration (Gated)

`/ads.txt` is routed in `worker.mjs` via `lib/ads-txt.mjs` (`handleAdsTxt`), and is **disabled by default** until a real Google AdSense publisher ID is provided.

## Current Behavior
- When `ADSENSE_PUBLISHER_ID` is unset, empty, malformed, or all-zeros, `GET /ads.txt` returns **404 Not Found** (`Cache-Control: no-store`).
- No empty `public/ads.txt` file and no placeholder publisher ID are committed to the repository.
- No Google AdSense script tag is included in the site.

## How to Enable After AdSense Account Creation
1. Get the real publisher ID from Google AdSense (format: `pub-XXXXXXXXXXXXXXXX`, 16 digits).
2. Configure `ADSENSE_PUBLISHER_ID` on the **production** Worker (`app-jumpa-chat`) using either:
   - **Option A (wrangler.toml)**: uncomment `ADSENSE_PUBLISHER_ID` under `[env.production.vars]` in `wrangler.toml` and set the real `pub-XXXXXXXXXXXXXXXX` value before deploying.
   - **Option B (Cloudflare Dashboard / Wrangler secret)**: run `npx wrangler secret put ADSENSE_PUBLISHER_ID --env production` or add the variable in Cloudflare Dashboard → Workers & Pages → `app-jumpa-chat` → Settings → Variables and Secrets.
3. Once deployed, `https://appjumpachat.com/ads.txt` responds with HTTP 200 (`text/plain; charset=utf-8`):

```text
google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0
```
