import assert from "node:assert/strict";
import { formatAdsTxt, handleAdsTxt } from "../lib/ads-txt.mjs";

// Disabled / invalid cases
assert.equal(formatAdsTxt(undefined), null);
assert.equal(formatAdsTxt(""), null);
assert.equal(formatAdsTxt("pub-123"), null);
assert.equal(formatAdsTxt("pub-0000000000000000"), null);
assert.equal(formatAdsTxt("ca-pub-1234567890123456"), null);

const resUnset = handleAdsTxt(new Request("https://appjumpachat.com/ads.txt"), {});
assert.equal(resUnset.status, 404);

const resPlaceholder = handleAdsTxt(
  new Request("https://appjumpachat.com/ads.txt"),
  { ADSENSE_PUBLISHER_ID: "pub-0000000000000000" }
);
assert.equal(resPlaceholder.status, 404);

// Non-ads.txt path passes through
assert.equal(handleAdsTxt(new Request("https://appjumpachat.com/about/"), {}), null);

// Valid publisher ID
const validId = "pub-1234567890123456";
const resValid = handleAdsTxt(
  new Request("https://appjumpachat.com/ads.txt"),
  { ADSENSE_PUBLISHER_ID: validId }
);
assert.equal(resValid.status, 200);
assert.equal(resValid.headers.get("content-type"), "text/plain; charset=utf-8");
assert.equal(await resValid.text(), `google.com, ${validId}, DIRECT, f08c47fec0942fa0\n`);

// HEAD request returns 200 with empty body
const resHead = handleAdsTxt(
  new Request("https://appjumpachat.com/ads.txt", { method: "HEAD" }),
  { ADSENSE_PUBLISHER_ID: validId }
);
assert.equal(resHead.status, 200);
assert.equal(await resHead.text(), "");

console.log("ads-txt tests passed");
