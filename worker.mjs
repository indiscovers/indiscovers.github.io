import app from "./.open-next/worker.js";
import { guard } from "./scripts/traffic-guard.mjs";

export * from "./.open-next/worker.js";
export default {
  async fetch(request, env, ctx) {
    return (await guard(request, env)) ?? app.fetch(request, env, ctx);
  },
};
