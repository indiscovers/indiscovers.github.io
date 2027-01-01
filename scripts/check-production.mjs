import assert from "node:assert/strict";

const response = await fetch("https://indiscovers.com/", {
  redirect: "error", signal: AbortSignal.timeout(15000),
});
assert.equal(response.status, 200);
assert.equal(response.headers.get("x-frame-options"), "DENY");
assert.match(response.headers.get("content-security-policy") ?? "", /frame-ancestors 'none'/);
const html = await response.text();
for (const marker of ["<h1", 'id="konten"', 'name="message"', "Indiscovers-Media-Kit.pdf"]) {
  assert.ok(html.includes(marker), "Missing homepage marker " + marker);
}
