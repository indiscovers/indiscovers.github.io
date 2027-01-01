import assert from "node:assert/strict";
import { guard } from "./traffic-guard.mjs";

for (const [method, path, group] of [
  ["POST", "/", "action"], ["GET", "/", "page"], ["GET", "/_next/image", "image"],
]) {
  const request = new Request("https://indiscovers.com" + path, {
    method, headers: { "CF-Connecting-IP": "192.0.2.1" },
  });
  const binding = group === "action" ? "ACTION_LIMIT" : "READ_LIMIT";
  for (const success of [true, false]) {
    let key;
    const response = await guard(request, {
      [binding]: { limit: (input) => { key = input.key; return { success }; } },
    });
    assert.equal(key, group + ":192.0.2.1");
    assert.equal(response?.status, success ? undefined : 429);
    if (!success) assert.equal(response.headers.get("Retry-After"), "60");
  }
}
