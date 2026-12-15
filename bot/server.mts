/**
 * Bot service entrypoint:
 * - On Vercel (`process.env.VERCEL`), exports an HTTP handler for `/health` and `/api/bot/tick` (without
 *   spawning an infinite background loop or serving `web/dist`).
 * - Standalone (`npm start` on Render or locally), serves the built web app (`web/dist`), exposes `/health`,
 *   and starts the continuous house-bot polling loop (`house.mts`).
 */
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const ROOT = join(import.meta.dirname, "..", "web", "dist");
const TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".txt": "text/plain; charset=utf-8",
  ".wasm": "application/wasm",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
};
const started = Date.now();

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  const url = new URL(req.url ?? "/", "http://x");
  if (url.pathname === "/health" || url.pathname === "/api/bot/health") {
    res.writeHead(200, { "content-type": "application/json", "access-control-allow-origin": "*" });
    res.end(JSON.stringify({ ok: true, up: Math.round((Date.now() - started) / 1000) }));
    return;
  }

  if (url.pathname === "/api/bot/tick") {
    try {
      const { tick } = await import("./house.mts");
      const result = await tick();
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ ok: true, ...result }));
    } catch (e) {
      res.writeHead(500, { "content-type": "application/json" });
      res.end(JSON.stringify({ ok: false, error: (e as Error).message }));
    }
    return;
  }

  // On Vercel, `web` serves the frontend; `bot` only handles its own API/health routes.
  if (process.env.VERCEL) {
    res.writeHead(404, { "content-type": "application/json" });
    res.end(JSON.stringify({ error: "not found" }));
    return;
  }

  const path = normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, "");
  let file = join(ROOT, path);
  if (!file.startsWith(ROOT)) {
    res.writeHead(403).end();
    return;
  }
  try {
    if ((await stat(file)).isDirectory()) file = join(file, "index.html");
  } catch {
    file = join(ROOT, "index.html"); // single-page app
  }
  try {
    const body = await readFile(file);
    const ext = extname(file);
    res.writeHead(200, {
      "content-type": TYPES[ext] ?? "application/octet-stream",
      "cache-control": ext === ".html" ? "no-cache" : "public, max-age=86400",
    });
    res.end(body);
  } catch {
    res.writeHead(404).end("not found");
  }
}

if (!process.env.VERCEL) {
  const port = Number(process.env.PORT ?? 8080);
  createServer(handler).listen(port, () => console.log(`serving ${ROOT} on :${port}`));
  await import("./house.mts");
}
