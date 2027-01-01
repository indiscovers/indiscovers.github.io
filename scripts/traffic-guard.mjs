export async function guard(request, env) {
  const { method, headers } = request;
  const ip = headers.get("CF-Connecting-IP");
  if (!ip || method === "OPTIONS") return;

  // Separate image downloads from navigation and language changes.
  const path = new URL(request.url).pathname;
  const group = method === "POST" ? "action"
    : path === "/_next/image" ? "image" : "page";
  const limiter = group === "action" ? env.ACTION_LIMIT : env.READ_LIMIT;
  try {
    const result = await limiter.limit({ key: group + ":" + ip });
    if (!result.success) {
      return new Response("Too many requests", {
        status: 429,
        headers: { "Retry-After": "60", "Cache-Control": "no-store" },
      });
    }
  } catch {
    // Keep the site available if Cloudflare's counter is unavailable.
    console.warn("Rate limiter unavailable", group);
  }
}
